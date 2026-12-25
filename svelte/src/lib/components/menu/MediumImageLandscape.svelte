<script lang="ts">
	import SanityImage from '$lib/components/SanityImage.svelte';
	import type { MENU_PAGE_QUERY_RESULT } from '$lib/sanity/sanity.types';

	type Menu = NonNullable<NonNullable<MENU_PAGE_QUERY_RESULT>['menu']>;

	type MenuSection = NonNullable<Menu['sections']>[number];
	type ContentGroup = NonNullable<MenuSection['content']>[number];
	type ImageBlock = NonNullable<ContentGroup['images']>[number];

	type SingleImageBlock = Extract<ImageBlock, { _type: 'menuImage' }>;

	type MenuPhoto = NonNullable<SingleImageBlock['image']>;

	interface Props {
		image: MenuPhoto;
	}

	let { image }: Props = $props();
</script>

{#if image.asset}
	<article class="flex flex-col">
		<div class="flex flex-row justify-center">
			<div class="flex flex-col w-full sm:w-[calc(400px_+_var(--spacing-md-3))]">
				<div class="aspect-[4/3] self-center overflow-hidden bg-web-grey">
					<SanityImage
						{image}
						alt={image.alt ?? ''}
						width={422}
						height={317}
						sizes="(min-width: 1075px) 422px, 100vw"
						class="h-full w-full object-cover"
					/>
				</div>

				{#if image.caption}
					<div class="pt-sm-3 small-serif text-center small-caps text-balance">
						<p>{image.caption}</p>
					</div>
				{/if}
			</div>
		</div>
	</article>
{/if}
