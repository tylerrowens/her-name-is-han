<script lang="ts">
	import type { PageData } from './$types';
	import { PortableText } from '@portabletext/svelte';
	import SmallCaps from '$lib/sanity/SmallCaps.svelte';

	let { data }: { data: PageData } = $props();

	let updatedDate = $derived(
		data.privacyUpdated
			? new Intl.DateTimeFormat('en-US', {
					year: 'numeric',
					month: 'long',
					day: 'numeric',
					timeZone: 'UTC'
				}).format(new Date(`${data.privacyUpdated}T00:00:00Z`))
			: null
	);
</script>

<div class="page-x flex flex-col pt-[135px] pb-lg-5">
	<div class="w-full sm:w-[440px] self-center nav-serif text-pretty">
		{#if updatedDate}
			<p class="small-caps text-ash">Last updated: {updatedDate}</p>
		{/if}

		<p class="small-caps text-ash my-[1em]">Privacy and accessibility</p>

		<div class="[&>p+p]:mt-[1em]">
			<PortableText
				value={data.privacyText ?? []}
				components={{ marks: { smallCaps: SmallCaps } }}
			/>
		</div>
	</div>
</div>
