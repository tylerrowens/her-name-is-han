<script lang="ts">
	import '../styles/app.css';
	import favicon from '$lib/assets/favicon.jpg';
	import NewsletterForm from '$lib/components/NewsletterForm.svelte';
	import LocationsDropDown from '$lib/components/nav/LocationsDropDown.svelte';
	import MenuDropDown from '$lib/components/nav/MenuDropDown.svelte';
	import ReservationsDropDown from '$lib/components/nav/ReservationsDropDown.svelte';
	import MobileNavOverlay from '$lib/components/nav-mobile/MobileNavOverlay.svelte';
	import CartDrawer from '$lib/components/shop/CartDrawer.svelte';
	import { headerHeroContext, type ReportHeaderHero } from '$lib/nav/header-hero-context';
	import { setContext } from 'svelte';
	import { page } from '$app/state';
	import { tick } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import { fade } from 'svelte/transition';
	import type { LayoutProps } from './$types';
	import type { ShopifyCart } from '$lib/types/shopify';

	let { children, data }: LayoutProps = $props();

	onNavigate((navigation) => {
		const from = navigation.from?.url;
		const to = navigation.to?.url;

		const isVariantChange =
			from &&
			to &&
			from.pathname === to.pathname &&
			from.searchParams.get('variant') !== to.searchParams.get('variant');

		if (!document.startViewTransition || isVariantChange) {
			return () => {
				closeMobileNavForNavigation();
			};
		}

		if (!document.startViewTransition) {
			return () => {
				closeMobileNavForNavigation();
			};
		}

		return new Promise<void>((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;

				closeMobileNavForNavigation();
				await tick();
			});
		});
	});

	let heroBehindHeader = $state<boolean | null>(null);

	setContext<ReportHeaderHero>(headerHeroContext, (visible) => {
		heroBehindHeader = visible;
	});

	type Dropdown = 'menu' | 'locations' | 'reservations';
	let openDropdown = $state<Dropdown | null>(null);

	let mobileNavOpen = $state(false);

	let heroHeader = $derived(
		page.route.id === '/stories' &&
			(heroBehindHeader ?? true) &&
			openDropdown === null &&
			!mobileNavOpen
	);

	let restoreScrollOnClose = true;

	$effect(() => {
		if (!mobileNavOpen) return;

		const scrollY = window.scrollY;
		const body = document.body;

		const previousPosition = body.style.position;
		const previousTop = body.style.top;
		const previousWidth = body.style.width;
		const previousOverflow = body.style.overflow;

		body.style.position = 'fixed';
		body.style.top = `-${scrollY}px`;
		body.style.width = '100%';
		body.style.overflow = 'hidden';

		return () => {
			body.style.position = previousPosition;
			body.style.top = previousTop;
			body.style.width = previousWidth;
			body.style.overflow = previousOverflow;

			if (restoreScrollOnClose) {
				window.scrollTo(0, scrollY);
			}

			restoreScrollOnClose = true;
		};
	});

	$effect(() => {
		const desktop = window.matchMedia('(min-width: 800px)');

		function handleBreakpoint() {
			if (desktop.matches) mobileNavOpen = false;
		}

		desktop.addEventListener('change', handleBreakpoint);

		return () => desktop.removeEventListener('change', handleBreakpoint);
	});

	$effect(() => {
		const desktop = window.matchMedia('(max-width: 800px)');

		function handleBreakpoint() {
			if (desktop.matches) openDropdown = null;
		}

		desktop.addEventListener('change', handleBreakpoint);

		return () => desktop.removeEventListener('change', handleBreakpoint);
	});

	function closeMobileNav() {
		restoreScrollOnClose = true;
		mobileNavOpen = false;
	}

	function closeMobileNavForNavigation() {
		if (!mobileNavOpen) return;

		restoreScrollOnClose = false;
		mobileNavOpen = false;
	}

	import { onMount } from 'svelte';

	let now = $state<Date | null>(null);

	onMount(() => {
		now = new Date();

		const interval = setInterval(() => {
			now = new Date();
		}, 1000);

		return () => clearInterval(interval);
	});

	let dateParts = $derived(
		now
			? new Intl.DateTimeFormat('en-US', {
					timeZone: 'America/New_York',
					year: 'numeric',
					month: '2-digit',
					day: '2-digit'
				}).formatToParts(now)
			: []
	);

	let year = $derived(dateParts.find((part) => part.type === 'year')?.value ?? '');
	let month = $derived(dateParts.find((part) => part.type === 'month')?.value ?? '');
	let day = $derived(dateParts.find((part) => part.type === 'day')?.value ?? '');

	let updatedCart = $state<Omit<ShopifyCart, 'id'> | null>(null);
	let cart = $derived(updatedCart ?? data.savedCart);
	let cartOpen = $state(false);
	let cartPanel: HTMLDivElement;

	$effect(() => {
		if (!cartOpen) return;

		function handleOutsidePress(event: PointerEvent) {
			const target = event.target;
			if (!(target instanceof Element)) return;

			if (cartPanel?.contains(target)) return;
			if (target.closest('[data-cart-toggle]')) return;

			cartOpen = false;
		}

		document.addEventListener('pointerdown', handleOutsidePress);
		return () => document.removeEventListener('pointerdown', handleOutsidePress);
	});

	async function addToCart(variantId: string) {
		const response = await fetch('/api/cart/add', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ variantId })
		});

		const result = (await response.json()) as {
			cart?: ShopifyCart;
			error?: string;
		};

		if (!response.ok || !result.cart) {
			throw new Error(result.error ?? 'Failed to add to cart');
		}

		updatedCart = result.cart;
		cartOpen = true;
	}

	setContext('addToCart', addToCart);

	async function removeCartLine(lineId: string) {
		const response = await fetch('/api/cart/remove', {
			method: 'POST',
			headers: {
				'content-type': 'application/json'
			},
			body: JSON.stringify({ lineId })
		});

		const result = (await response.json()) as {
			cart?: ShopifyCart;
			error?: string;
		};

		if (!response.ok || !result.cart) {
			console.error(result.error ?? 'Failed to remove cart line');
			return;
		}

		updatedCart = result.cart;
	}
</script>

<svelte:body onmouseleave={() => (openDropdown = null)} />
<svelte:head
	><link rel="icon" type="image/jpeg" href={favicon} />
	<meta property="og:title" content="Her name is Han" />
	<meta property="og:description" content="Korean comfort food, made of memory." />
	<meta property="og:image" content="https://her-name-is-han.vercel.app/images/og-image.jpg" />
	<meta
		property="og:image:alt"
		content="Her name is Han. Korean comfort food, made of memory."
	/></svelte:head
>
<div class="site-entry flex min-h-dvh flex-col relative">
	<div
		class="pointer-events-none fixed inset-x-0 top-0 z-31 h-[60px] bg-jade-white transition-opacity duration-400 linear"
		class:opacity-0={heroHeader}
		class:opacity-100={!heroHeader}
	></div>
	<div class="fixed inset-x-0 top-0 z-50">
		<header
			class="site-header page-x inset-x-0 z-50 grid h-[60px] w-full grid-cols-[1fr_auto_1fr] content-center py-sm-3 transition-colors duration-400 linear [view-transition-name:site-nav] items-baseline"
			class:text-jade-white={heroHeader}
			class:text-aegean={!heroHeader}
		>
			<nav
				onpointerenter={() => (cartOpen = false)}
				class="hidden sm:flex justify-self-start flex gap-sm-3 lg:gap-md-3 small-serif small-caps nav-serif-small lg:nav-serif trim-cap items-baseline"
			>
				<button
					type="button"
					class="hover:underline underline-offset-4 {openDropdown === 'menu' ? 'underline' : ''}"
					aria-expanded={openDropdown === 'menu'}
					onpointerenter={(event) => {
						if (event.pointerType === 'mouse') openDropdown = 'menu';
					}}
					onclick={() => (openDropdown = 'menu')}
				>
					Menu</button
				>
				<button
					type="button"
					class="hover:underline underline-offset-4 {openDropdown === 'locations'
						? 'underline'
						: ''}"
					aria-expanded={openDropdown === 'locations'}
					onpointerenter={(event) => {
						if (event.pointerType === 'mouse') openDropdown = 'locations';
					}}
					onclick={() => (openDropdown = 'locations')}>Locations</button
				>
				<button
					type="button"
					class="hover:underline underline-offset-4 {openDropdown === 'reservations'
						? 'underline'
						: ''}"
					aria-expanded={openDropdown === 'reservations'}
					onpointerenter={(event) => {
						if (event.pointerType === 'mouse') openDropdown = 'reservations';
					}}
					onclick={() => (openDropdown = 'reservations')}>Reservations &#x2197</button
				>
			</nav>
			<nav class="sm:hidden flex justify-self-start items-end nav-serif small-caps trim-cap">
				<button
					type="button"
					aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
					aria-expanded={mobileNavOpen}
					aria-controls="mobile-navigation"
					onclick={() => (mobileNavOpen = !mobileNavOpen)}
				>
					{#if mobileNavOpen}
						<svg
							class="block h-[18px] w-auto"
							width="16"
							height="15"
							viewBox="0 0 16 15"
							fill="none"
							stroke="currentColor"
							stroke-width="1.3"
							aria-hidden="true"
						>
							<path d="M1 0.5L15 14.5" />
							<path d="M1 14.5L15 0.5" />
						</svg>
					{:else}
						<svg
							class="block h-[18px] w-auto"
							width="20"
							height="15"
							viewBox="0 0 20 15"
							fill="none"
							stroke="currentColor"
							stroke-width="1.3"
							aria-hidden="true"
						>
							<path d="M0 0.65H20" />
							<path d="M0 7.5H20" />
							<path d="M0 14.35H20" />
						</svg>
					{/if}
				</button>
			</nav>
			<a
				href="/"
				class="flex justify-self-start items-end body-serif lg:card-serif justify-center trim-cap"
			>
				Her name is Han.</a
			>
			<nav
				class="hidden sm:flex justify-self-end gap-sm-3 lg:gap-md-3 nav-serif-small lg:nav-serif small-caps trim-cap items-baseline"
			>
				<a href="/about" class="hover:underline underline-offset-4">About</a>
				<a href="/stories" class="hover:underline underline-offset-4">Stories</a>
				<a href="/shop" class="hover:underline underline-offset-4">Shop</a>
				<button
					type="button"
					class="hover:underline underline-offset-4"
					data-cart-toggle
					aria-expanded={cartOpen}
					onclick={() => (cartOpen = !cartOpen)}>Cart</button
				>
				<a
					href="https://order.online/business/18111/store/26902?pickup=true&redirected=true"
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex w-[190px] sm:w-[120px] aspect-[145/33] pb-[1px] items-center justify-center gap-1
		rounded-[3px] bg-aegean text-jade-white leading-none trim-cap hover:bg-[#484848] transition-colors duration-200 ease-out"
					>Order &#x2197;</a
				>
			</nav>
			<nav class="sm:hidden flex justify-self-end items-end nav-serif small-caps trim-cap">
				<button
					type="button"
					data-cart-toggle
					aria-expanded={cartOpen}
					onclick={() => (cartOpen = !cartOpen)}>{cartOpen ? 'Close' : 'Cart'}</button
				>
			</nav>
		</header>
	</div>

	{#if mobileNavOpen}
		<div class="w-full h-full">
			<MobileNavOverlay
				locationsNav={data.locationsNav}
				menuNav={data.menuNav}
				reservationNav={data.reservationNav}
				onClose={closeMobileNav}
			/>
		</div>
	{/if}

	<div class="absolute fixed z-49 top-0" onmouseleave={() => (openDropdown = null)}>
		{#if openDropdown}
			<div transition:fade={{ duration: 130 }}>
				{#if openDropdown === 'menu'}
					<div>
						<MenuDropDown menus={data.menuNav} />
					</div>
				{:else if openDropdown === 'locations'}
					<div>
						<LocationsDropDown locations={data.locationsNav} />
					</div>
				{:else if openDropdown === 'reservations'}
					<div>
						<ReservationsDropDown reservations={data.reservationNav} />
					</div>
				{/if}
			</div>
		{/if}
	</div>

	{#if cartOpen}
		<div bind:this={cartPanel} class="fixed z-51 top-[80px] right-[15px] lg:right-[50px]">
			<CartDrawer
				{cart}
				open={cartOpen}
				onClose={() => (cartOpen = false)}
				onRemoveLine={removeCartLine}
			/>
		</div>
	{/if}

	<div class="flex-1" inert={mobileNavOpen}>
		{@render children()}
	</div>

	{#if page.url.pathname !== '/'}
		<footer
			class="relative z-30 h-[calc(100dvh_-_60px)] md:h-[700px] sm:h-[307px] w-full overflow-hidden bg-aegean"
			inert={mobileNavOpen}
		>
			<div
				class="page-x absolute inset-x-0 top-[15px] bottom-[15px] sm:bottom-[50px] sm:top-[50px] grid grid-cols-1 sm:grid-cols-[1fr_500px] grid-rows-[auto_1fr] sm:grid-rows-1 items-end gap-md-4 text-ash nav-serif"
			>
				<div
					class="flex h-full flex-col justify-between
					footer-break:flex-row footer-break:items-end
					footer-break:justify-start footer-break:gap-[70px]
					order-2 sm:order-1"
				>
					<div class="flex flex-1 items-center justify-center sm:block sm:flex-none">
						<div class="flex flex-col text-center sm:text-left">
							{#if now}
								<p class="">
									<span
										class="font-['Fresco_Stamp'] font-normal text-[15.5px] sm:text-[14.5px] tracking-[1px] pr-[.5px]"
										>{year}</span
									><span
										class="font-['Sun_Batang_Medium'] font-medium text-[12px] sm:text-[11.5px] pr-[10px] relative -top-[1.3px]"
										>년</span
									><span
										class="font-['Fresco_Stamp'] font-normal text-[15.5px] sm:text-[14.5px] tracking-[1px] pr-[.5px]"
										>{month}</span
									><span
										class="font-['Sun_Batang_Medium'] font-medium text-[12px] sm:text-[11.5px] pr-[4.5px] relative -top-[1.3px]"
										>월</span
									><span
										class="font-['Fresco_Stamp'] font-normal text-[15.5px] sm:text-[14.5px] tracking-[1px] pr-[.5px]"
										>{day}</span
									><span
										class="font-['Sun_Batang_Medium'] font-medium text-[12px] sm:text-[11.5px] relative -top-[1.3px]"
										>일</span
									>
								</p>
								<p class="nav-serif small-caps">
									{now.toLocaleTimeString('en-US', {
										hour: 'numeric',
										minute: '2-digit',
										hour12: true
									})}
								</p>
							{/if}
						</div>
					</div>
					<div class="flex flex-col gap-0 footer-break:flex-row footer-break:gap-[70px]">
						<div class="small-serif sm:nav-serif">
							<div class="flex flex-col items-start">
								<a
									class="small-caps transition-colors duration-200 ease-out hover:text-jade-white"
									href="https://www.instagram.com/hernameishan/?hl=en"
									target="_blank"
									rel="noreferrer">Instagram</a
								>
								<a
									class="small-caps transition-colors duration-200 ease-out hover:text-jade-white"
									href="mailto:hernameishan@handhospitality.com">Contact</a
								>
							</div>
						</div>

						<div class="small-serif sm:nav-serif">
							<div class="flex flex-col items-start">
								<a
									class="small-caps transition-colors duration-200 ease-out hover:text-jade-white"
									href="/privacy">Privacy/Accessibility</a
								>
								<a
									class="small-caps transition-colors duration-200 ease-out hover:text-jade-white"
									href="/ordering">Shipping/Returns</a
								>
							</div>
						</div>
					</div>
				</div>

				<div class="w-full self-start sm:self-end justify-self-end order-1 sm:order-2">
					<NewsletterForm />
				</div>
			</div>
		</footer>
	{/if}
</div>
