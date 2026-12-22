<script lang="ts">
	import MenuItem from './MenuItem.svelte';
	import MenuImage from './MenuImage.svelte';
	import type { MENU_PAGE_QUERY_RESULT } from '$lib/sanity/sanity.types';

	type Menu = NonNullable<NonNullable<MENU_PAGE_QUERY_RESULT>['menu']>;

	type MenuSection = NonNullable<Menu['sections']>[number];
	type ContentGroup = NonNullable<MenuSection['content']>[number];

	type FoodGroup = Extract<ContentGroup, { _type: 'foodSection' }>;

	interface Props {
		section: FoodGroup;
	}

	let { section }: Props = $props();
</script>

<div class="flex flex-col gap-[50px]">
	{#if section.title}
		<p class="small-caps text-center body-serif trim-cap">{section.title}</p>
	{/if}
	{#if section.note}
		<div class="self-center w-full sm:w-auto">
			<div
				class="grid grid-cols-[1fr_70px] gap-md-3 px-[15px] trim-cap
				sm:grid-cols-[320px_80px] sm:px-0"
			>
				<p class="col-span-2 small-serif small-caps text-ash">
					{section.note}
				</p>
			</div>
		</div>
	{/if}
	{#each section.items ?? [] as item (item._key)}
		<MenuItem {item} />
	{/each}

	{#each section.images ?? [] as block (block._key)}
		<MenuImage {block} />
	{/each}
</div>
