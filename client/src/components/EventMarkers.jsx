
import { Marker, Popup } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";

import {
    communityIcon,
    externalIcon
} from "./map/mapIcons.js";

function EventMarkers({ communityPosts, externalEvents }) {
    return (
        <MarkerClusterGroup chunkedLoading>
            {communityPosts.map(post => (
                <Marker
                    key={`post-${post._id}`}
                    position={[
                        post.location.coordinates[1],
                        post.location.coordinates[0]
                    ]}
                    icon={communityIcon}
                >
                    <Popup>
                        <strong>Community Report</strong>
                        <p>Category: {post.category}</p>
                        <p>{post.text}</p>
                        <small>
                            By {post.author?.username || "Unknown user"}
                        </small>
                    </Popup>
                </Marker>
            ))}

            {externalEvents.map(event => (
                <Marker
                    key={`external-${event._id}`}
                    position={[
                        event.location.coordinates[1],
                        event.location.coordinates[0]
                    ]}
                    icon={externalIcon}
                >
                    <Popup>
                        <strong>External Event</strong>
                        <p>{event.title}</p>
                        <p>Category: {event.category}</p>
                        <p>Source: {event.source}</p>

                        {event.sourceUrl && (
                            <a
                                href={event.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View original source
                            </a>
                        )}
                    </Popup>
                </Marker>
            ))}
        </MarkerClusterGroup>
    );
}

export default EventMarkers;
