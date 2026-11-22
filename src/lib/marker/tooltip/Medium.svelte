<script lang="ts">
	import { untrack } from 'svelte';
	import { fade } from 'svelte/transition';
	import type { SvelteMap } from 'svelte/reactivity';

	import Type from '#lib/components/Type.svelte';

	import type { SearchItemDetails } from '#lib/types.js';

	let props: {
		id: string;
		spacing: number;
		width: number;
		height: number;
		data: SvelteMap<string, SearchItemDetails>;
	} = $props();

	let spacing = untrack(() => props.spacing * 4);
	let width = untrack(() => props.width);
	let height = untrack(() => props.height);
	let details = $derived(props.data.get(props.id));
</script>

{#if details}
	<div
		class="absolute flex flex-col gap-0.5 p-1 font-[Poppins]"
		style="--spacing: {spacing}px; width: {width}px; height: {height}px;"
		transition:fade={{ duration: 250 }}
	>
		<div class="font-primary flex items-center pl-1 text-[#252525]">
			<span class="grow font-[Montserrat] text-[calc(3.5*var(--spacing))] leading-5 font-bold">
				{details.price > 9999 ? `${(details.price / 1000).toFixed(1)}K` : details.price} €
			</span>
			<div class="size-4">
				<Type type={details.ptId} />
			</div>
		</div>
		<div
			class="font-primary flex items-stretch justify-stretch gap-1 pl-1 text-[calc(2.75*var(--spacing))] leading-4 font-semibold text-gray-600"
		>
			<span>{details.size > 999 ? `${(details.size / 1000).toFixed(1)}K` : details.size} m²</span>
			<span class="text-gray-400">•</span>
			<span>{details.structure.slice(0, 3)}</span>
		</div>
	</div>
{:else}
	<div
		class="absolute flex flex-col gap-1.5 p-1"
		style="--spacing: {spacing}px;"
		style:width="{width}px"
		style:height="{height}px"
		transition:fade={{ duration: 250 }}
	>
		<div class="flex flex-col gap-1">
			<div class="h-4.5 w-full rounded-lg bg-gray-100"></div>
			<div class="h-4 w-full rounded-lg bg-gray-100"></div>
		</div>
	</div>
{/if}
