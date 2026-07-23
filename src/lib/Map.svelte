<script lang="ts" module>
    import type { Snippet } from "svelte";
    
    type JobDescription = {
        title: string,
        firm: string,
        lat: number,
        lng: number,
        color?: string,
        url?: string
    };

    export type MapProps = {
        children?: Snippet,
        radius: number,
        center: [number, number],
        jobs: JobDescription[],
        rest?: any[]
    };
</script>

<script lang="ts">
    import { MapPin } from "@lucide/svelte";
    import { Map, TileLayer, Circle, Marker, Popup, DivIcon } from "sveaflet";
    import { MarkerCluster } from 'sveaflet-markercluster';
    
    let { children, radius, center, jobs, ...rest }: MapProps = $props();
    let radiusInMeters = $derived(radius * 1000);
</script>

<div class="map-base">
    <Map options={{ center: center, zoom: 8 }}>
        <TileLayer url={"https://tile.openstreetmap.org/{z}/{x}/{y}.png"} 
            options={{
                maxZoom: 18,
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }}
        />
        <Circle latLng={center} options={{
            color: "#0094ff",
            fillColor: "#8ccfff",
            fillOpacity: 0.2,
            weight: 1,
            radius: radiusInMeters
        }} />
        <MarkerCluster options={{}}>
            {#each jobs as job}
                <Marker latLng={[job.lat, job.lng]} >
                    <Popup class="map-popup">
                        {#if job.url}                            
                            <a href="{job.url}" target="_blank">{job.firm} - {job.title}</a>
                        {:else}
                            <span>{job.firm} - {job.title}</span>
                        {/if}
                    </Popup>
                    <DivIcon options={{ className: "map-icon"}}>
                        <MapPin fill={job.color} strokeWidth="0" size="36" />
                    </DivIcon>
                </Marker>
            {/each}
        </MarkerCluster>
    </Map> 
</div>