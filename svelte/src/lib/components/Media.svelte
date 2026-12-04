<script lang="ts">
	import '@mux/mux-video';
	import SanityImage from './SanityImage.svelte';
	import type { MediaData } from '$lib/types/media';

	interface Props {
		media: MediaData | null;
		title?: string | null;
		width?: number;
		height?: number;
		sizes?: string;
		loading?: 'eager' | 'lazy';
		fetchpriority?: 'high' | 'low' | 'auto';
	}

	let {
		media,
		title = null,
		width,
		height,
		sizes = '100vw',
		loading = 'lazy',
		fetchpriority = 'auto'
	}: Props = $props();

	const playbackId = $derived(media?.mediaType === 'video' ? media.video?.asset?.playbackId : null);

	let isPlaying = $state(false);

	$effect(() => {
		playbackId;
		isPlaying = false;
	});

	const posterUrl = $derived(
		playbackId ? `https://image.mux.com/${playbackId}/thumbnail.webp?time=0` : undefined
	);
</script>

<svelte:head>
	{#if posterUrl && fetchpriority === 'high'}
		<link rel="preload" as="image" href={posterUrl} fetchpriority="high" />
	{/if}
</svelte:head>

{#if media?.mediaType === 'image' && media.image?.asset}
	<SanityImage
		image={media.image}
		alt={media.image.alt ?? ''}
		{width}
		{height}
		{sizes}
		{loading}
		{fetchpriority}
		class="block h-full w-full object-cover"
	/>
{:else if media?.mediaType === 'video' && playbackId}
	{#key playbackId}
		<div class="relative h-full w-full overflow-hidden">
			<img
				src={posterUrl}
				alt=""
				{loading}
				{fetchpriority}
				class="absolute inset-0 h-full w-full object-cover"
			/>

			<mux-video
				class="absolute inset-0 block h-full w-full [--media-object-fit:cover]"
				class:opacity-0={!isPlaying}
				playback-id={playbackId}
				metadata-video-id={media.video?.asset?.assetId ?? undefined}
				metadata-video-title={title ?? undefined}
				stream-type="on-demand"
				autoplay="muted"
				muted
				loop
				playsinline
				preload="metadata"
				onplaying={() => (isPlaying = true)}
				onerror={() => (isPlaying = false)}
				aria-label={title ? `${title} video` : 'Looping video'}
			></mux-video>
		</div>
	{/key}
{/if}
