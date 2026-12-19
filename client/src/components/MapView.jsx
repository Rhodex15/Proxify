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

    const fetchMapData = useCallback(
        async (longitude, latitude, radius) => {
            const currentRequest = ++requestId.current;

            try {
                setLoading(true);
                setError(null);

                const data = await getNearbyMapData(
                    longitude,
                    latitude,
                    radius
                );

                // Ignore outdated responses
                if (currentRequest !== requestId.current) return;

                setMapData(data);
            } catch (err) {
                if (currentRequest !== requestId.current) return;

                console.error("Map data error:", err);
                setError("Unable to load nearby information.");
            } finally {
                if (currentRequest === requestId.current) {
                    setLoading(false);
                }
            }
        },
        []
    );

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

            (locationError) => {
                console.warn(
                    "Location detection failed:",
                    locationError.message
                );

                setLocationStatus("denied");
            },

            {
                enableHighAccuracy: false,
                timeout: 10000,
                maximumAge: 60000
            }
        );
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
                <p>Location unavailable. Showing the global map.</p>
            )}

            {locationStatus === "unavailable" && (
                <p>Your browser does not support location detection.</p>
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

                    <MapRecenter center={mapCenter} />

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
