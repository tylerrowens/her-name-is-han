<script lang="ts">
	import { PortableText } from '@portabletext/svelte';
	import type { PostImageData } from '$lib/types/blog';
	import SmallCaps from '$lib/sanity/SmallCaps.svelte';
	import Media from '$lib/components/Media.svelte';

	interface Props {
		media: PostImageData['media'];
		caption: PostImageData['caption'];
	}

	let { media, caption }: Props = $props();
</script>

<article class="flex flex-col items-center my-lg-5 page-x sm:mx-[0px]">
	<div class="sm:w-[300px] justify-items-center">
		<div class="p-xs-2">
			<div class="aspect-[3/4] w-full sm:w-[200px] overflow-hidden bg-web-grey">
				<Media {media} width={200} height={267} sizes="(min-width: 1075px) 200px, 100vw" />
			</div>
			{#if caption}
				<div class="pt-sm-3 w-full sm:w-[200px] small-serif text-center text-balance">
					<PortableText value={caption} components={{ marks: { smallCaps: SmallCaps } }} />
				</div>
			{/if}
		</div>
	</div>
</article>
