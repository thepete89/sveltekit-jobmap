<script lang="ts" module>
    import type { Snippet } from "svelte";
    
    type JobDescription = {
        title: string,
        firm: string,
        lat: number,
        lng: number,
        color?: string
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
    import { Map, TileLayer, GeoJSON, Marker, Popup } from "sveaflet";
    import { MarkerCluster } from 'sveaflet-markercluster';
    import { circle, type Units } from "@turf/turf";
    
    let { children, radius, center, jobs, ...rest }: MapProps = $props();
    const radiusOptions: {
        steps: number,
        units: Units
    } = {
        steps: 64,
        units: "kilometres" 
    };
    let circleData = $derived.by(() => circle(center, radius, radiusOptions));
</script>

<div class="map-base">
    <Map options={{ center: center, zoom: 8 }}>
        <!--
            <GeoJSONSource data={circleData}>
                <FillLayer paint={{"fill-color": "#8CCFFF", "fill-opacity": 0.2}} />
                <LineLayer paint={{"line-color": "#0094FF", "line-width": 1}} />
            </GeoJSONSource>
        -->
        <TileLayer url={"https://tile.openstreetmap.org/{z}/{x}/{y}.png"} 
            options={{
                maxZoom: 18,
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }}
        />
        <GeoJSON json={circleData} options={{
            stroke: true,
            color: "#0094ff",
            weight: 1,
            fill: true,
            fillColor: "#8ccfff",
            fillOpacity: 0.2
        }} />
        <MarkerCluster options={{}}>
            {#each jobs as job}
                <Marker latLng={[job.lat, job.lng]} color={job.color} >
                    <Popup class="map-popup">{job.firm} - {job.title}</Popup>
                </Marker>
            {/each}
        </MarkerCluster>
    </Map> 
</div>