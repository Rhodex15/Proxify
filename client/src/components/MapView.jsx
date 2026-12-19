import { useEffect, useState } from "react";

import {
    MapContainer,
    TileLayer,
    useMap
} from "react-leaflet";

import { getNearbyMapData } from "../services/mapService.js";
import EventMarkers from "./EventMarkers.jsx";
import MapLegend from "./map/mapLegend.jsx";

// Changes the map centre when the user's location is detected.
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

    useEffect(() => {
        let cancelled = false;

        async function fetchMapData(longitude, latitude) {
            try {
                setLoading(true);
                setError(null);

                const data = await getNearbyMapData(
                    longitude,
                    latitude,
                    50
                );

                if (!cancelled) {
                    setMapData(data);
                }
            } catch (err) {
                console.error("Map data error:", err);

                if (!cancelled) {
                    setError("Unable to load nearby information.");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        if (!navigator.geolocation) {
            setLocationStatus("unavailable");
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                if (cancelled) return;

                const { latitude, longitude } = position.coords;

                setMapCenter([latitude, longitude]);
                setLocationStatus("located");

                fetchMapData(longitude, latitude);
            },

            (locationError) => {
                if (cancelled) return;

                console.warn(
                    "Location detection failed:",
                    locationError.message
                );

                setLocationStatus("denied");
                setLoading(false);
            },

            {
                enableHighAccuracy: false,
                timeout: 10000,
                maximumAge: 60000
            }
        );

        return () => {
            cancelled = true;
        };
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
                <p>
                    Location unavailable. Showing the global map.
                    Enable location permission to see nearby information.
                </p>
            )}

            {locationStatus === "unavailable" && (
                <p>
                    Your browser does not support location detection.
                </p>
            )}

            {loading && <p>Loading nearby information...</p>}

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
