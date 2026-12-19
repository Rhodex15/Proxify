
import { useEffect, useRef } from "react";
import { useMap, useMapEvents } from "react-leaflet";

function MapViewportListener({ onViewportChange }) {
    const map = useMap();
    const timerRef = useRef(null);

    const fetchVisibleArea = () => {
        const bounds = map.getBounds();
        const center = map.getCenter();

        // Calculate distance to all four visible corners
        const corners = [
            bounds.getNorthEast(),
            bounds.getNorthWest(),
            bounds.getSouthEast(),
            bounds.getSouthWest()
        ];

        const maxDistance = Math.max(
            ...corners.map(corner => map.distance(center, corner))
        );

        // Convert metres to kilometres
        const radius = Math.min(
            5000,
            Math.max(1, Math.ceil(maxDistance / 1000))
        );

        onViewportChange(
            center.lng,
            center.lat,
            radius
        );
    };

    const scheduleFetch = () => {
        clearTimeout(timerRef.current);

        timerRef.current = setTimeout(() => {
            fetchVisibleArea();
        }, 400);
    };

    useMapEvents({
        moveend: scheduleFetch
    });

    // Fetch the initial visible area too
    useEffect(() => {
        scheduleFetch();

        return () => {
            clearTimeout(timerRef.current);
        };
    }, []);

    return null;
}

export default MapViewportListener;
