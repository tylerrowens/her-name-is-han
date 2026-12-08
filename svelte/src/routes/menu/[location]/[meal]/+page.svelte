<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let menu = $derived(data.menuContents.menu);
	let sections = $derived(menu?.sections ?? []);

	import MenuSectionTitle from '$lib/components/menu/MenuSectionTitle.svelte';
	import FoodSection from '$lib/components/menu/FoodSection.svelte';
	import WineSection from '$lib/components/menu/WineSection.svelte';
	import SimpleDrinkSection from '$lib/components/menu/SimpleDrinkSection.svelte';
	import Note from '$lib/components/menu/Note.svelte';
</script>

<svelte:head>
	<style>
		html {
			overscroll-behavior-y: none;
		}
	</style>
</svelte:head>

<div class="pt-[140px] sm:pt-[100px]">
	<div
		class="relative [--menu-offset:145px] sm:[--menu-offset:100px] [--title-expanded:400px] [--title-collapsed:100px]
	sm:grid sm:grid-cols-2 sm:grid-rows-[auto_auto]"
	>
		{#each sections as section, index (section._key)}
			<MenuSectionTitle
				{section}
				meal={data.menuContents.menu?.slug ?? ''}
				backgroundColor={data.menuContents.menu?.backgroundColor ?? null}
				titleTextColor={data.menuContents.menu?.titleTextColor ?? null}
				row={index + 1}
				endRow={sections.length + 1}
			/>
			<div
				style:--section-row={index + 1}
				class="flex flex-col gap-[65px] sm:col-start-2 sm:row-start-[var(--section-row)]
	min-h-[calc(100dvh-var(--menu-offset))] pt-lg-4 pb-lg-5"
			>
				{#each section.content ?? [] as group (group._key)}
					{#if group._type === 'foodSection'}
						<FoodSection section={group} />
					{:else if group._type === 'wineSection'}
						<WineSection section={group} />
					{:else if group._type === 'simpleDrinkSection'}
						<SimpleDrinkSection section={group} />
					{:else if group._type === 'note'}
						<Note note={group} />
					{/if}
				{/each}
				<div
					aria-hidden="true"
					class="pointer-events-none absolute fixed inset-y-0 top-[120px] left-1/2 z-30 hidden w-[25px]
				bg-[linear-gradient(to_right,rgba(0,0,0,0.035),transparent)] sm:block"
				></div>
				<div
					aria-hidden="true"
					class="pointer-events-none absolute fixed inset-y-0 top-[120px] right-1/2 z-30 hidden w-[25px]
			bg-[linear-gradient(to_left,rgba(0,0,0,0.035),transparent)] sm:block"
				></div>
			</div>
		{/each}
	</div>
</div>
