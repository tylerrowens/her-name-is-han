<script lang="ts">
	import SanityImage from '$lib/components/SanityImage.svelte';
	import type { MENU_PAGE_QUERY_RESULT } from '$lib/sanity/sanity.types';

	type Menu = NonNullable<NonNullable<MENU_PAGE_QUERY_RESULT>['menu']>;

	type MenuSection = NonNullable<Menu['sections']>[number];
	type ContentGroup = NonNullable<MenuSection['content']>[number];
	type ImageBlock = NonNullable<ContentGroup['images']>[number];

	type DiptychImages = Extract<ImageBlock, { _type: 'menuImageDiptych' }>;

	type LeftImage = NonNullable<DiptychImages['leftImage']>;
	type RightImage = NonNullable<DiptychImages['rightImage']>;

	interface Props {
		leftImage: LeftImage;
		rightImage: RightImage;
	}

	let { leftImage, rightImage }: Props = $props();
</script>

{#if leftImage.asset && rightImage.asset}
	<article class="flex flex-col">
		<div class="flex justify-center">
			<div
				class="grid w-full sm:w-[calc(400px_+_var(--spacing-md-3))] grid-cols-2 gap-xs-3 sm:gap-sm-3"
			>
				<div>
					<div class="aspect-[3/4] overflow-hidden bg-web-grey">
						<SanityImage
							image={leftImage}
							alt={leftImage.alt ?? ''}
							width={205}
							height={273}
							sizes="(min-width: 1075px) 205px, 50vw"
							class="h-full w-full object-cover"
						/>
					</div>
					{#if leftImage.caption}
						<div class="pt-sm-3 small-serif text-center small-caps text-balance">
							<p>{leftImage.caption}</p>
						</div>
					{/if}
				</div>
				<div>
					<div class="aspect-[3/4] overflow-hidden bg-web-grey">
						<SanityImage
							image={rightImage}
							alt={rightImage.alt ?? ''}
							width={205}
							height={273}
							sizes="(min-width: 1075px) 205px, 50vw"
							class="h-full w-full object-cover"
						/>
					</div>
					{#if rightImage.caption}
						<div class="pt-sm-3 small-serif text-center small-caps text-balance">
							<p>{rightImage.caption}</p>
						</div>
					{/if}
				</div>
			</div>
		</div>
	</article>
{/if}
