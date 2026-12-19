
import { useCallback, useEffect, useRef } from "react";
import { useMap, useMapEvents } from "react-leaflet";

function MapViewportListener({ onViewportChange }) {
    const map = useMap();
    const timerRef = useRef(null);

    const fetchVisibleArea = useCallback(() => {
        const bounds = map.getBounds();

        const west = bounds.getWest();
        const south = bounds.getSouth();
        const east = bounds.getEast();
        const north = bounds.getNorth();

        onViewportChange(west, south, east, north);
    }, [map, onViewportChange]);

    const scheduleFetch = useCallback(() => {
        clearTimeout(timerRef.current);

        timerRef.current = setTimeout(() => {
            fetchVisibleArea();
        }, 400);
    }, [fetchVisibleArea]);

    useMapEvents({
        moveend: scheduleFetch
    });

    useEffect(() => {
        scheduleFetch();

        return () => {
            clearTimeout(timerRef.current);
        };
    }, [scheduleFetch]);

    return null;
}

export default MapViewportListener;
