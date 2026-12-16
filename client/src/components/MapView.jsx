import { useEffect, useState } from "react";
import {
    MapContainer,
    TileLayer
} from "react-leaflet";

import { getNearbyMapData } from "../services/mapService.js";
import EventMarkers from "./EventMarkers.jsx";
import MapLegend from "./map/MapLegend.jsx";

function MapView() {
    const [mapData, setMapData] = useState({
        communityPosts: [],
        externalEvents: []
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchMapData() {
            try {
                setLoading(true);
                setError(null);

                const data = await getNearbyMapData(
                    -1.5,
                    6.1,
                    5000
                );

                setMapData(data);
                console.log("Map data received:", data);
            } catch (err) {
                console.error("Map data error:", err);
                setError("Unable to load map information.");
            } finally {
                setLoading(false);
            }
        }

        fetchMapData();
    }, []);

    return (
        <div>
            {loading && <p>Loading map information...</p>}
            {error && <p>{error}</p>}

            <MapContainer
                center={[20, 0]}
                zoom={2}
                scrollWheelZoom={true}
                style={{ height: "600px", width: "100%" }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <EventMarkers
                    communityPosts={mapData.communityPosts}
                    externalEvents={mapData.externalEvents}
                />
            </MapContainer>
            <MapLegend />
        </div>
    );
}

export default MapView;
