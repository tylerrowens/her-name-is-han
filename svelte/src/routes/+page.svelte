<script lang="ts">
	import { onMount } from 'svelte';
	import type { PageData } from './$types';
	import HomeNewsletterForm from '$lib/components/HomeNewsletterForm.svelte';
	import '@mux/mux-video';

	let { data }: { data: PageData } = $props();
	let now = $state<Date | null>(null);
	let playbackId = $derived(data.newsletterCard?.heroVideo?.asset?.playbackId);
	let posterUrl = $derived(
		playbackId ? `https://image.mux.com/${playbackId}/thumbnail.webp?time=0` : null
	);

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

	let isWiggling = $state(false);

	function startWiggle(event: PointerEvent) {
		if (event.pointerType === 'touch') return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		isWiggling = true;
	}
</script>

<svelte:head>
	{#if posterUrl}
		<link rel="preload" as="image" href={posterUrl} fetchpriority="high" />
	{/if}
	<title>Her name is Han.</title>
	<meta name="description" content="Korean comfort food, made of memory." />
	<meta property="og:site_name" content="Her name is Han." />
</svelte:head>

<section
	class="grid relative h-[100dvh] w-full grid-rows-[auto_minmax(0,1fr)] gap-[30px] pt-[100px] pb-[30px]"
>
	{#if data.newsletterCard}
		<div
			onpointerenter={startWiggle}
			onanimationend={(event) => {
				if (event.target === event.currentTarget) isWiggling = false;
			}}
			class="absolute z-1 top-1/2 left-1/2 -translate-x-1/2 -translate-y-3/4 rotate-[-3.5deg]
		md-card:top-auto md-card:right-[50px] md-card:left-auto md-card:translate-x-0 md-card:translate-y-0 md-card:pt-[80px] rotate-[-3.5deg] hover:rotate-[5deg]
       transition-transform duration-[700ms]
       ease-[cubic-bezier(0.22,1,0.36,1)]"
		>
			<HomeNewsletterForm card={data.newsletterCard} />
		</div>
	{/if}
	<div class="flex flex-col gap-[10px] justify-self-center text-center">
		{#if now}
			<p class="trim-cap">
				<span class="font-['Fresco_Stamp'] font-normal text-[15.5px] tracking-[1.6px] pr-[.5px]"
					>{year}</span
				><span
					class="font-['Sun_Batang_Medium'] font-medium text-[13.1px] pr-[10px] relative -top-[1.8px]"
					>년</span
				><span class="font-['Fresco_Stamp'] font-normal text-[15.5px] tracking-[1.6px] pr-[.5px]"
					>{month}</span
				><span
					class="font-['Sun_Batang_Medium'] font-medium text-[13.1px] pr-[4.5px] relative -top-[1.8px]"
					>월</span
				><span class="font-['Fresco_Stamp'] font-normal text-[15.5px] tracking-[1.6px] pr-[.5px]"
					>{day}</span
				><span class="font-['Sun_Batang_Medium'] font-medium text-[13.1px] relative -top-[1.8px]"
					>일</span
				>
			</p>
			<p class="nav-serif small-caps trim-cap">
				{now.toLocaleTimeString('en-US', {
					hour: 'numeric',
					minute: '2-digit',
					hour12: true
				})}
			</p>
		{/if}
	</div>
	{#if playbackId}
		<mux-video
			class="min-h-0 h-full w-full mx-auto lg:max-w-[1700px] xxl:max-w-[2200px]
			page-x sm:px-[90px]
			[--media-object-fit:contain] [--media-object-position:center_bottom]"
			playback-id={playbackId}
			poster={posterUrl}
			stream-type="on-demand"
			autoplay="muted"
			muted
			playsinline
			loop
			preload="auto"
		></mux-video>
	{/if}
</section>
