<script lang="ts">
    import { MapLibre, GeoJSONSource, FillLayer, LineLayer } from "svelte-maplibre-gl";
    import { circle, type Units } from "@turf/turf";
    import { type StyleSpecification } from "maplibre-gl";
    import type { Snippet } from "svelte";

    type Props = {
        children?: Snippet,
        radius: number,
        center: [number, number],
        rest?: any[]
    };

    let { children, radius, center, ...rest }: Props = $props();
    const radiusOptions: {
        steps: number,
        units: Units
    } = {
        steps: 64,
        units: "kilometres" 
    };
    let circleData = $derived.by(() => circle(center, radius, radiusOptions));
    const mapStyle: StyleSpecification = {
                    version: 8,
                    sources: {
                        'raster-tiles': {
                            type: 'raster',
                            tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
                            tileSize: 256,
                            minzoom: 0,
                            maxzoom: 19,
                            attribution: "© OpenStreetMap contributors",
                        }
                    },
                    layers: [
                        {
                            id: 'simple-tiles',
                            type: 'raster',
                            source: 'raster-tiles',
                        }
                    ]
    };
</script>

<MapLibre class="map-base" style={mapStyle} {center} zoom={8}>
    <GeoJSONSource data={circleData}>
        <FillLayer paint={{"fill-color": "#8CCFFF", "fill-opacity": 0.2}} />
        <LineLayer paint={{"line-color": "#0094FF", "line-width": 1}} />
    </GeoJSONSource>
    {@render children?.()}
</MapLibre> 