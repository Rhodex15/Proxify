import axios from "axios";

const API_URL = "http://localhost:3000/api";

export async function getNearbyMapData(
    west,
    south,
    east,
    north
) {
    const response = await axios.get(`${API_URL}/map/nearby`, {
        params: {
            west,
            south,
            east,
            north
        }
    });

    return response.data.data;
}