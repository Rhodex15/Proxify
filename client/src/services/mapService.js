import axios from "axios";

const API_URL = "http://localhost:3000/api";

export async function getNearbyMapData(longitude, latitude, radius = 50) {
    const response = await axios.get(`${API_URL}/map/nearby`, {
        params: {
            longitude,
            latitude,
            radius
        }
    });

    return response.data.data;
}
