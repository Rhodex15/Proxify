import { useCallback, useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import { getNearbyMapData } from "../services/mapService.js";
import EventMarkers from "./EventMarkers.jsx";
import MapViewportListener from "./map/MapViewportListener.jsx";

function MapRecenter({ center, zoom = 12 }) {
    const map = useMap();
    useEffect(() => { map.flyTo(center, zoom, { duration: 1 }); }, [center, zoom, map]);
    return null;
}

export default function MapView({ onDataChange, recenterSignal, onLocationChange, onUserLocation }) {
    const [center, setCenter] = useState([20, 0]);
    const [located, setLocated] = useState(false);
    const [mapData, setMapData] = useState({ communityPosts: [], externalEvents: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const requestId = useRef(0);

    useEffect(() => {
        if (!navigator.geolocation) {
            onLocationChange?.("Location unavailable");
            return;
        }
        navigator.geolocation.getCurrentPosition(
            ({ coords }) => {
                const point = [coords.latitude, coords.longitude];
                setCenter(point);
                setLocated(true);
                onUserLocation?.({ latitude: coords.latitude, longitude: coords.longitude });
                onLocationChange?.("Your location");
            },
            () => onLocationChange?.("Location permission not granted"),
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
        );
    }, [onLocationChange, onUserLocation]);

    useEffect(() => {
        if (recenterSignal > 0 && located) setCenter((current) => [...current]);
    }, [recenterSignal, located]);

    const fetchMapData = useCallback(async (west, south, east, north, zoom) => {
        const id = ++requestId.current;
        try {
            setLoading(true);
            setError("");
            const result = await getNearbyMapData(west, south, east, north, zoom);
            if (id !== requestId.current) return;
            setMapData(result);
            onDataChange?.(result);
        } catch (err) {
            if (id !== requestId.current) return;
            console.error("Map data error:", err);
            setError(err.response?.data?.message || "Unable to load map updates.");
        } finally {
            if (id === requestId.current) setLoading(false);
        }
    }, [onDataChange]);

    return (
        <div className="map-shell">
            <MapContainer center={center} zoom={2} minZoom={2} maxZoom={18} scrollWheelZoom className="proxify-map">
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {located && <MapRecenter center={center} />}
                <MapViewportListener onViewportChange={fetchMapData} />
                <EventMarkers communityPosts={mapData.communityPosts} externalEvents={mapData.externalEvents} />
            </MapContainer>
            <div className="map-status"><span className={`status-dot ${loading ? "is-loading" : ""}`} />{loading ? "Updating map" : error || "Live map"}</div>
            <div className="map-legend"><span><i className="legend-community" />Community</span><span><i className="legend-external" />Global events</span></div>
        </div>
    );
}
