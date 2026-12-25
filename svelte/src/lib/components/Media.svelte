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

	const posterUrl = $derived(
		playbackId ? `https://image.mux.com/${playbackId}/thumbnail.jpg?time=0` : undefined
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
		class="block h-full w-full object-cover bg-web-grey"
	/>
{:else if media?.mediaType === 'video' && playbackId}
	<mux-video
		playback-id={playbackId}
		poster={posterUrl}
		class="block h-full w-full bg-web-grey"
		style="--media-object-fit: cover"
		autoplay
		muted
		loop
		playsinline
	></mux-video>
{/if}
