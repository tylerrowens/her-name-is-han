<script lang="ts">
	import type { LOCATIONS_PAGE_QUERY_RESULT } from '$lib/sanity/sanity.types';
	import { PortableText } from '@portabletext/svelte';
	import Swiper from 'swiper';
	import 'swiper/css';
	import SanityImage from '$lib/components/SanityImage.svelte';

	type Locations = LOCATIONS_PAGE_QUERY_RESULT[number];

	interface Props {
		location: Locations;
	}

	let { location }: Props = $props();

	let images = $derived((location.images ?? []).filter((image) => image.asset?._id));
	let currentImageIndex = $state(0);
	let locationSwiper: Swiper | undefined;

	function setupLocationSwiper(element: HTMLElement) {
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

		locationSwiper = instance;
		currentImageIndex = 0;

		return {
			destroy() {
				locationSwiper = undefined;
				instance.destroy(true, true);
			}
		};
	}

	function nextImage() {
		if (locationSwiper?.allowClick && images.length > 1) {
			locationSwiper.slideNext();
		}
	}
</script>

<section>
	<div class="grid grid-cols-1 gap-md-4 sm:grid-cols-[600px_450px]">
		{#key location._id}
			<div class="relative aspect-[4/3] overflow-hidden sm:aspect-auto bg-web-grey">
				{#if images.length > 0}
					<div class="swiper h-full w-full" use:setupLocationSwiper>
						<div class="swiper-wrapper">
							{#each images as image, index (image._key)}
								<div class="swiper-slide">
									<button
										type="button"
										class="h-full w-full cursor-pointer"
										aria-label={`${location.name ?? 'Location'} image ${index + 1} of ${images.length}. Show next image`}
										tabindex={index === currentImageIndex ? 0 : -1}
										onclick={nextImage}
									>
										<SanityImage
											{image}
											alt={image.alt ?? location.name ?? 'Location'}
											width={600}
											height={450}
											sizes="(min-width: 1075px) 600px, 100vw"
											class="h-full w-full object-cover"
											draggable={false}
										/>
									</button>
								</div>
							{/each}
						</div>
					</div>

					{#if images.length > 1}
						<div
							class="pointer-events-none absolute bottom-[13px] sm:right-auto right-[13px] sm:left-1/2 sm:-translate-x-1/2 z-10"
						>
							<span
								class="inline-flex h-[22px] w-[42px] items-center justify-center rounded-[3px] bg-ash/25 text-jade-white small-serif tabular-nums"
							>
								{currentImageIndex + 1}/{images.length}
							</span>
						</div>
					{/if}
				{/if}
			</div>
		{/key}
		<div class="flex flex-col gap-md-4 sm:justify-between">
			<p class="trim-cap body-serif sm:card-serif">{location.name}</p>
			{#if location.description}
				<div class="trim-cap nav-serif text-pretty">
					<PortableText value={location.description} />
				</div>
			{/if}
			<div class="grid text-center sm:text-left sm:grid-cols-[1fr_1fr] nav-serif">
				{#if location.address}
					<a href={location.mapsUrl} class="nav-serif underline underline-offset-5"
						><PortableText value={location.address} /></a
					>
				{/if}
				<p class="">{location.phone}</p>
			</div>
			<div class="flex flex-col gap-sm-3">
				<div class="text-center nav-serif small-caps sm:text-left">
					<p>Hours</p>
				</div>
				<div class="grid grid-cols-[1fr_1fr] text-center sm:text-left nav-serif small-caps">
					{#each location.hours as hour, index}
						<div class="justify-self-center sm:justify-self-start">
							<p>{hour.days}</p>
							{#each hour.times as times}
								<p>{times}</p>
							{/each}
						</div>
					{/each}
				</div>
			</div>
			<a
				href={location.reservationUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex trim-cap pb-[3px] items-center justify-center small-caps sm:self-start self-center sm:w-[180px] sm:h-[28.305px] w-[190px] aspect-[145/33] items-center justify-center rounded-[3px] bg-aegean text-jade-white nav-serif hover:bg-[#484848] transition-colors duration-200 ease-out"
				>Reservations ↗</a
			>
		</div>
	</div>
</section>
