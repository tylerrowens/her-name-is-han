<script lang="ts">
	import type { STORIES_PAGE_QUERY_RESULT } from '$lib/sanity/sanity.types';
	import Media from '$lib/components/Media.svelte';

	type StoriesPage = NonNullable<STORIES_PAGE_QUERY_RESULT>;
	type Playlist = NonNullable<StoriesPage['playlistCards']>[number];

	interface Props {
		playlist: Playlist;
	}

	let { playlist }: Props = $props();

	let dateParts = $derived.by(() => {
		if (!playlist.publishedDate) return null;

		const [year, month, day] = playlist.publishedDate.split('-');
		if (!year || !month || !day) return null;

		return { year, month, day };
	});

	let displayMedia = $derived(
		playlist.gridMedia ??
			(playlist.gridArtwork
				? {
						mediaType: 'image' as const,
						image: playlist.gridArtwork,
						video: null
					}
				: null)
	);
</script>

<section>
	<a
		href={playlist.spotifyUrl ?? undefined}
		target={playlist.spotifyUrl ? '_blank' : undefined}
		rel={playlist.spotifyUrl ? 'noopener noreferrer' : undefined}
	>
		<div class="aspect-[4/3] w-full overflow-hidden bg-web-grey">
			<Media
				media={displayMedia}
				title={playlist.title}
				width={400}
				height={300}
				sizes="(min-width: 1075px) 33.33vw, 100vw"
			/>
		</div>

		<div>
			<p
				class="pt-sm-3 body-serif small-caps trim-cap transition-colors duration-200 ease-out hover:text-ash text-balance"
			>
				{playlist.title}
			</p>
			<div class="pt-md-4 small-serif leading-[.35]">
				<p><span class="small-caps trim-cap">by</span> {playlist.author}</p>
				<p class="small-caps pt-xs-3 trim-cap">Playlist</p>

				{#if dateParts}
					<div class="pt-sm-3 trim-cap">
						<time datetime={playlist.publishedDate ?? undefined}>
							<span class="font-['Fresco_Stamp'] font-normal text-[13.5px] tracking-[1px] pr-[.5px]"
								>{dateParts.year}
							</span><span
								class="font-['Sun_Batang_Medium'] font-medium text-[10.5px] pr-[10px] relative -top-[1.3px]"
								>년</span
							><span
								class="font-['Fresco_Stamp'] font-normal text-[13.5px] tracking-[1px] pr-[.5px]"
								>{dateParts.month}
							</span><span
								class="font-['Sun_Batang_Medium'] font-medium text-[10.5px] pr-[4.5px] relative -top-[1.3px]"
								>월</span
							><span
								class="font-['Fresco_Stamp'] font-normal text-[13.5px] tracking-[1px] pr-[.5px]"
								>{dateParts.day}
							</span><span
								class="font-['Sun_Batang_Medium'] font-medium text-[10.5px] relative -top-[1.3px]"
								>일</span
							>
						</time>
					</div>
				{/if}
			</div>
		</div>
	</a>
</section>
