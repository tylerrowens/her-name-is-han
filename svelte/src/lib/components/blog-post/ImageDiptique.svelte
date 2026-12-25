<script lang="ts">
	import { PortableText } from '@portabletext/svelte';
	import SanityImage from '../SanityImage.svelte';
	import type { ImageDiptychData } from '$lib/types/blog';
	import SmallCaps from '$lib/sanity/SmallCaps.svelte';

	interface Props {
		block: ImageDiptychData;
	}

	let { block }: Props = $props();
</script>

<article class="flex flex-col my-lg-5 page-x sm:mx-[0px]">
	<div class="flex justify-center">
		<div class="grid w-full sm:w-[800px] grid-cols-2 gap-sm-3">
			<div class="aspect-[3/4] overflow-hidden bg-web-grey">
				<SanityImage
					image={block.image1}
					alt={block.image1?.alt ?? ''}
					width={390}
					height={520}
					sizes="(min-width: 1075px) 400px, 50vw"
					class="h-full w-full object-cover"
				/>
			</div>
			<div class="aspect-[3/4] overflow-hidden bg-web-grey">
				<SanityImage
					image={block.image2}
					alt={block.image2?.alt ?? ''}
					width={390}
					height={520}
					sizes="(min-width: 1075px) 400px, 50vw"
					class="h-full w-full object-cover"
				/>
			</div>
		</div>
	</div>
	{#if block.caption}
		<div class="pt-sm-3 mx-auto w-full sm:w-[400px] small-serif text-center text-balance">
			<PortableText value={block.caption} components={{ marks: { smallCaps: SmallCaps } }} />
		</div>
	{/if}
</article>
