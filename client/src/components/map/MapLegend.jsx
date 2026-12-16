
function MapLegend() {
    return (
        <div style={{
            position: "absolute",
            bottom: "25px",
            left: "10px",
            zIndex: 1000,
            background: "white",
            padding: "12px 16px",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
            color: "#222",
            fontSize: "13px"
        }}>
            <strong>Map Legend</strong>

            <div style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginTop: "10px"
            }}>
                <span style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    background: "#2563eb"
                }} />

                Community Posts
            </div>

            <div style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginTop: "8px"
            }}>
                <span style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    background: "#dc2626"
                }} />

                External Events
            </div>
        </div>
    );
}

export default MapLegend;
