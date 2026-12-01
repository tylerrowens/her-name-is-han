<script lang="ts">
	import { getImageProps, isImageWithAsset } from '@sanity/sveltekit/image';
	import type { HTMLImgAttributes } from 'svelte/elements';
	import { client } from '$lib/sanity/client';

	type ImageSource = NonNullable<Parameters<typeof isImageWithAsset>[0]>;

	interface Props extends Omit<HTMLImgAttributes, 'src' | 'srcset' | 'width' | 'height'> {
		image: ImageSource | null | undefined;
		width?: number;
		height?: number;
		quality?: number;
		fade?: boolean;
		preload?: boolean;
	}

	let {
		image,
		alt = '',
		sizes = '100vw',
		width,
		height,
		quality = 80,
		loading = 'lazy',
		fetchpriority = 'auto',
		fade = true,
		preload = false,
		class: className = '',
		...rest
	}: Props = $props();

	let imageProps = $derived(
		image && isImageWithAsset(image)
			? getImageProps({
					src: image,
					projectId: client.config().projectId,
					dataset: client.config().dataset,
					alt: alt ?? '',
					sizes: sizes ?? '100vw',
					width,
					height,
					quality
				}).props
			: null
	);

	function fadeOnLoad(node: HTMLImageElement) {
		if (!node.hasAttribute('data-pending')) return;

		if (node.complete) {
			node.removeAttribute('data-pending');
			return;
		}

		function reveal() {
			node.removeAttribute('data-pending');
			node.classList.add('image-loaded');
		}

		function handleError() {
			node.removeAttribute('data-pending');
		}

		node.addEventListener('load', reveal);
		node.addEventListener('error', handleError);

		return {
			destroy() {
				node.removeEventListener('load', reveal);
				node.removeEventListener('error', handleError);
			}
		};
	}
</script>

<svelte:head>
	{#if preload && imageProps}
		<link
			rel="preload"
			as="image"
			href={imageProps.src}
			imagesrcset={imageProps.srcset}
			imagesizes={imageProps.sizes}
			fetchpriority="high"
		/>
	{/if}
</svelte:head>

{#if imageProps}
	{#key JSON.stringify([imageProps.src, imageProps.srcset, fade])}
		<img
			{...imageProps}
			{...rest}
			alt={alt ?? ''}
			loading={preload ? 'eager' : loading}
			fetchpriority={preload ? 'high' : fetchpriority}
			class={className}
			data-pending={fade ? '' : undefined}
			use:fadeOnLoad
		/>
	{/key}
{/if}

<style>
	@media (scripting: enabled) {
		img[data-pending] {
			opacity: 0;
		}
	}

	img:global(.image-loaded) {
		animation: image-fade-in 200ms ease-in-out;
	}

	@keyframes image-fade-in {
		from {
			opacity: 0;
		}

		to {
			opacity: 1;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		img:global(.image-loaded) {
			animation: none;
		}
	}
</style>
