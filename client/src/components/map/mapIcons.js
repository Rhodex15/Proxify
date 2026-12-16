
import L from "leaflet";

export const communityIcon = new L.DivIcon({
    className: "",
    html: `
        <div style="
            background: #2563eb;
            width: 16px;
            height: 16px;
            border: 3px solid white;
            border-radius: 50%;
            box-shadow: 0 1px 5px rgba(0,0,0,0.4);
        "></div>
    `,
    iconSize: [22, 22],
    iconAnchor: [11, 11]
});

export const externalIcon = new L.DivIcon({
    className: "",
    html: `
        <div style="
            background: #dc2626;
            width: 16px;
            height: 16px;
            border: 3px solid white;
            border-radius: 50%;
            box-shadow: 0 1px 5px rgba(0,0,0,0.4);
        "></div>
    `,
    iconSize: [22, 22],
    iconAnchor: [11, 11]
});
