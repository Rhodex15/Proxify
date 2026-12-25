import { useCallback, useEffect, useRef, useState } from "react";

import {
    MapContainer,
    TileLayer,
    useMap
} from "react-leaflet";

import { getNearbyMapData } from "../services/mapService.js";
import EventMarkers from "./EventMarkers.jsx";
import MapLegend from "./map/MapLegend.jsx";
import MapViewportListener from "./map/MapViewportListener.jsx";

function MapRecenter({ center }) {
    const map = useMap();

    useEffect(() => {
        map.setView(center, 12);
    }, [center, map]);

    return null;
}

function MapView() {
    const DEFAULT_CENTER = [20, 0];

    const [mapCenter, setMapCenter] = useState(DEFAULT_CENTER);

    const [mapData, setMapData] = useState({
        communityPosts: [],
        externalEvents: []
    });

    const [loading, setLoading] = useState(true);
    const [locationStatus, setLocationStatus] = useState("detecting");
    const [error, setError] = useState(null);

    const requestId = useRef(0);

    // Detect user's geographical location
    useEffect(() => {
        if (!navigator.geolocation) {
            setLocationStatus("unavailable");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;

                setMapCenter([latitude, longitude]);
                setLocationStatus("located");
            },
            (error) => {
                console.error("Geolocation error:", error);

                if (error.code === error.PERMISSION_DENIED) {
                    setLocationStatus("denied");
                } else {
                    setLocationStatus("unavailable");
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 60000
            }
        );
    }, []);

    // Fetch data inside the visible map boundaries
    const fetchMapData = useCallback(async (
        west,
        south,
        east,
        north
    ) => {
        const currentRequest = ++requestId.current;

        try {
            setLoading(true);
            setError(null);

            const data = await getNearbyMapData(
                west,
                south,
                east,
                north
            );

            if (currentRequest !== requestId.current) return;

            setMapData(data);

        } catch (error) {
            if (currentRequest !== requestId.current) return;

            console.error("Map data error:", error);
            setError("Unable to load map data.");

        } finally {
            if (currentRequest === requestId.current) {
                setLoading(false);
            }
        }
    }, []);

    return (
        <div>
            {locationStatus === "detecting" && (
                <p>Detecting your location...</p>
            )}

            {locationStatus === "located" && (
                <p>Your location has been detected.</p>
            )}

            {locationStatus === "denied" && (
                <p>Location permission denied. Showing the global map.</p>
            )}

            {locationStatus === "unavailable" && (
                <p>Location unavailable. Showing the global map.</p>
            )}

            {loading && <p>Loading map information...</p>}

            {error && <p>{error}</p>}

            <div style={{ position: "relative" }}>
                <MapContainer
                    center={DEFAULT_CENTER}
                    zoom={2}
                    scrollWheelZoom={true}
                    style={{
                        height: "600px",
                        width: "100%"
                    }}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {locationStatus === "located" && (
                        <MapRecenter center={mapCenter} />
                    )}

                    <MapViewportListener
                        onViewportChange={fetchMapData}
                    />

                    <EventMarkers
                        communityPosts={mapData.communityPosts}
                        externalEvents={mapData.externalEvents}
                    />
                </MapContainer>

                <MapLegend />
            </div>
        </div>
    );
}

export default MapView;
