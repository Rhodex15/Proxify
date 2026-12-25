import { useCallback, useEffect, useRef } from "react";
import { useMap, useMapEvents } from "react-leaflet";

const normalizeLongitude = (longitude) => {
    const normalized = ((longitude + 180) % 360 + 360) % 360 - 180;
    return normalized === -180 && longitude > 0 ? 180 : normalized;
};

function MapViewportListener({ onViewportChange }) {
    const map = useMap();
    const timerRef = useRef(null);

    const fetchVisibleArea = useCallback(() => {
        const bounds = map.getBounds();
        const rawWest = bounds.getWest();
        const rawEast = bounds.getEast();
        const worldWide = rawEast - rawWest >= 360;
        const west = worldWide ? -180 : normalizeLongitude(rawWest);
        const east = worldWide ? 180 : normalizeLongitude(rawEast);
        const south = Math.max(-85, bounds.getSouth());
        const north = Math.min(85, bounds.getNorth());
        onViewportChange(west, south, east, north, map.getZoom());
    }, [map, onViewportChange]);

    const scheduleFetch = useCallback(() => {
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(fetchVisibleArea, 350);
    }, [fetchVisibleArea]);

    useMapEvents({ moveend: scheduleFetch, zoomend: scheduleFetch });

    useEffect(() => {
        scheduleFetch();
        return () => clearTimeout(timerRef.current);
    }, [scheduleFetch]);

    return null;
}

export default MapViewportListener;
