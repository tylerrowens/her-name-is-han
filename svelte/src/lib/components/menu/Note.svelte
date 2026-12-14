<script lang="ts">
	import type { MENU_PAGE_QUERY_RESULT } from '$lib/sanity/sanity.types';

	type Menu = NonNullable<NonNullable<MENU_PAGE_QUERY_RESULT>['menu']>;
	type MenuSection = NonNullable<Menu['sections']>[number];
	type ContentGroup = NonNullable<MenuSection['content']>[number];
	type Note = Extract<ContentGroup, { _type: 'note' }>;

	interface Props {
		note: Note;
	}

	let { note }: Props = $props();
</script>

{#if note.description}
	<div class="self-center w-full sm:w-auto">
		<div
			class="grid grid-cols-[1fr_70px] gap-md-3 px-[15px] trim-cap
				sm:grid-cols-[320px_80px] sm:px-0"
		>
			<p class="col-span-2 small-serif small-caps text-ash">{note.description}</p>
		</div>
	</div>
{/if}
