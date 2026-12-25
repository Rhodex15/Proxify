import api from "./api.js";

export async function getNearbyMapData(west, south, east, north, zoom = 2) {
    const response = await api.get("/map/nearby", {
        params: { west, south, east, north, zoom },
    });
    return response.data.data;
}
