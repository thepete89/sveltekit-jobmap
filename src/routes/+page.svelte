<script lang="ts">
    import type { PageProps } from "./$types";
    import { Marker, Popup } from "svelte-maplibre-gl"
    import Map from "$lib/Map.svelte";

    let { data }: PageProps = $props();

    let radius = $state(60);
    let center: [number, number] = [10.888190141924497, 49.90224719972119];
    let jobs = $derived(data.jobsearchResult);
    $inspect(jobs);
</script>

<section>
    <h1>Jobmap of Doom</h1>
    <Map {radius} {center}>
        {#each jobs as job}
            {const location = job.stellenlokationen[0]}
            <Marker lnglat={[location.laenge, location.breite]} >
                <Popup class="map-popup" offset={32}>{job.firma} - {job.stellenangebotsTitel}</Popup>
            </Marker>
        {/each}
    </Map>
    <div>
        <input type="range" min="10" max="100" name="radius" id="radius" bind:value={radius}> <span>{radius} km</span>
    </div>
</section>
