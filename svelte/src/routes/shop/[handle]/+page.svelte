<script lang="ts">
	import type { PageData } from './$types';
	import { goto } from '$app/navigation';
	import type { ShopifyVariant } from '$lib/types/shopify';
	import { page } from '$app/state';
	import { getContext } from 'svelte';
	import Swiper from 'swiper';
	import 'swiper/css';

	let { data }: { data: PageData } = $props();

	let price = $derived(data.product.priceRange.minVariantPrice);

	let formattedPrice = $derived(
		new Intl.NumberFormat('en-US', {
			style: 'currency',
			currency: price.currencyCode,
			trailingZeroDisplay: 'stripIfInteger'
		}).format(Number(price.amount))
	);

	const sizeLabels: Partial<Record<string, string>> = {
		small: 's',
		medium: 'm',
		large: 'l'
	};

	let visibleOptions = $derived(
		data.product.options.filter(
			(option) =>
				!(
					option.name === 'Title' &&
					option.values.length === 1 &&
					option.values[0] === 'Default Title'
				)
		)
	);

	const addToCart = getContext<(variantId: string) => Promise<void>>('addToCart');

	function getVariantUrlId(id: string) {
		return id.split('/').at(-1);
	}

	let variants = $derived(data.variants);

	let variantUrlId = $derived(page.url.searchParams.get('variant'));

	let fallbackVariant = $derived(
		variants.find((variant) => variant.availableForSale) ?? variants[0]
	);

	let selectedVariant = $derived(
		variants.find((variant) => getVariantUrlId(variant.id) === variantUrlId) ?? fallbackVariant
	);

	function selectOption(optionName: string, optionValue: string) {
		if (!selectedVariant) return;

		const nextOptions = Object.fromEntries(
			selectedVariant.selectedOptions.map(({ name, value }) => [name, value] as const)
		);

		nextOptions[optionName] = optionValue;

		const matchingVariant = variants.find((variant) =>
			variant.selectedOptions.every(({ name, value }) => nextOptions[name] === value)
		);

		if (!matchingVariant) return;

		updateVariantUrl(matchingVariant);
	}

	function isOptionSelected(optionName: string, optionValue: string) {
		return (
			selectedVariant?.selectedOptions.some(
				({ name, value }) => name === optionName && value === optionValue
			) ?? false
		);
	}

	function updateVariantUrl(variant: ShopifyVariant) {
		const variantId = getVariantUrlId(variant.id);

		if (!variantId) return;

		const url = new URL(page.url);
		url.searchParams.set('variant', variantId);

		void goto(url, {
			replaceState: true,
			keepFocus: true,
			noScroll: true
		});
	}

	let addToCartPending = $state(false);
	let addToCartError = $state('');

	async function handleAddToCart() {
		const variant = selectedVariant;
		if (!variant?.availableForSale || addToCartPending) return;

		addToCartPending = true;
		addToCartError = '';

		try {
			await addToCart(variant.id);
		} catch {
			addToCartError = 'Couldn’t add this item. Please try again.';
		} finally {
			addToCartPending = false;
		}
	}

	let allVariantsSoldOut = $derived(
		variants.length > 0 && variants.every((variant) => !variant.availableForSale)
	);

	function getVariantForOption(optionName: string, optionValue: string) {
		if (!selectedVariant) return undefined;

		const nextOptions = Object.fromEntries(
			selectedVariant.selectedOptions.map(({ name, value }) => [name, value] as const)
		);

		nextOptions[optionName] = optionValue;

		return variants.find((variant) =>
			variant.selectedOptions.every(({ name, value }) => nextOptions[name] === value)
		);
	}

	let images = $derived(data.product.images.edges.map(({ node }) => node));
	let currentImageIndex = $state(0);
	let productSwiper: Swiper | undefined;

	function setupProductSwiper(element: HTMLElement) {
		const instance = new Swiper(element, {
			slidesPerView: 1,
			rewind: true,
			speed: 0,
			resistance: true,
			resistanceRatio: 0,
			on: {
				slideChange(swiper) {
					currentImageIndex = swiper.activeIndex;
				}
			}
		});

		productSwiper = instance;
		currentImageIndex = 0;

		return {
			destroy() {
				productSwiper = undefined;
				instance.destroy(true, true);
			}
		};
	}

	function nextImage() {
		if (productSwiper?.allowClick && images.length > 1) {
			productSwiper.slideNext();
		}
	}
</script>

<section class="page-x pt-[135px]">
	<div class="flex flex-col pb-[75px] w-full sm:w-[886px] xxl:w-[1086px] mx-auto">
		<div class="trim-cap nav-serif">
			<a
				href="/shop"
				class="pb-md-3 nav-serif small-caps transition-colors duration-200 ease-out hover:text-ash"
				>&lt; BACK TO STORE</a
			>
		</div>
	</div>
	<div class="w-100dvw">
		<div class="flex flex-col justify-center items-center pb-[120px] gap-[120px]">
			<div class="grid grid-cols-1 gap-md-4 sm:grid-cols-[400px_450px] xxl:grid-cols-[600px_450px]">
				{#key data.product.id}
					<div
						class="relative aspect-[3/4] w-full self-start overflow-hidden sm:w-[400px] xxl:w-[600px]"
					>
						<div class="swiper h-full w-full" use:setupProductSwiper>
							<div class="swiper-wrapper">
								{#each images as image, index (image.url)}
									<div class="swiper-slide">
										<button
											type="button"
											class="h-full w-full cursor-pointer"
											aria-label={`Product image ${index + 1} of ${images.length}. Show next image`}
											tabindex={index === currentImageIndex ? 0 : -1}
											onclick={nextImage}
										>
											<img
												src={image.url}
												alt={image.altText ?? data.product.title}
												class="h-full w-full object-cover"
												draggable="false"
											/>
										</button>
									</div>
								{/each}
							</div>
						</div>

						{#if images.length > 1}
							<div
								class="pointer-events-none absolute bottom-sm-3 sm:right-auto right-sm-3 sm:left-1/2 sm:-translate-x-1/2 z-10"
							>
								<span
									class="inline-flex h-[22px] w-[42px] items-center justify-center rounded-[3px] bg-ash/25 text-jade-white small-serif tabular-nums"
								>
									{currentImageIndex + 1}/{images.length}
								</span>
							</div>
						{/if}
					</div>
				{/key}
				<div class="flex flex-col gap-md-4">
					<p class="trim-cap card-serif">{data.product.title}</p>
					<div class="flex flex-col gap-sm-3">
						<p class="trim-cap body-serif">{formattedPrice}</p>
						<div>
							{#each visibleOptions as option}
								<div class="flex gap-x-xs-3">
									{#each option.values as value}
										{@const optionVariant = getVariantForOption(option.name, value)}
										<button
											type="button"
											class="self-start trim-cap body-serif sm:nav-serif small-caps
										transition-colors duration-200 ease-out
										{!optionVariant?.availableForSale
												? 'line-through'
												: isOptionSelected(option.name, value)
													? 'text-ash'
													: 'hover:text-ash'}"
											disabled={!optionVariant?.availableForSale}
											aria-pressed={isOptionSelected(option.name, value)}
											onclick={() => selectOption(option.name, value)}
										>
											{sizeLabels[value.toLowerCase()] ?? value}
										</button>
									{/each}
								</div>
							{/each}
						</div>
					</div>
					<div class="flex flex-col gap-lg-5">
						<p class="trim-cap body-serif sm:nav-serif text-balance">
							{data.product.description}
						</p>
						<button
							type="button"
							class="self-start trim-cap body-serif sm:nav-serif underline underline-offset-4 small-caps
						transition-colors duration-200 ease-out
						{allVariantsSoldOut ? 'text-ash' : 'hover:text-ash'}"
							disabled={!selectedVariant?.availableForSale || addToCartPending}
							onclick={handleAddToCart}
						>
							{allVariantsSoldOut ? 'Out of stock' : 'Add to cart'}
						</button>
					</div>
					<p class="trim-cap small-serif text-ash">
						After successfully placing an order you will receive an email confirming that your
						purchase was processed. Once your order has shipped you will receive a second email with
						a confirmation of shipment that includes a tracking number that can be used to track
						your package. Please allow 1-3 business days for processing. During the holidays (Dec
						1-Jan 10) please allow up to 7 business days for processing.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>
