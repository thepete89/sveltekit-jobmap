<script lang="ts">
    import type { PageProps } from "./$types";
    import { browser } from '$app/environment';
    import { onMount, type Component } from "svelte";
    import {type MapProps} from "$lib/Map.svelte";

    let { data }: PageProps = $props();
    let ClientSideMap = $state.raw<Component<MapProps>>();

    let radius = $state(60);
    let center: [number, number] = [49.90224719972119, 10.888190141924497];
    let jobs = $derived(data.jobs);
    $inspect(jobs);

    onMount(async () => {
        const { default: Map } = await import("../lib/Map.svelte");
        ClientSideMap = Map;
    });
</script>

<section>
    <h1>Jobmap of Doom</h1>
    {#if browser}        
        <ClientSideMap {radius} {center} {jobs} />
    {/if}
    <div>
        <input type="range" min="10" max="100" name="radius" id="radius" bind:value={radius}> <span>{radius} km</span>
    </div>
</section>
