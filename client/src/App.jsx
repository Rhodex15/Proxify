import { useCallback, useEffect, useMemo, useState } from "react";
import MapView from "./components/MapView.jsx";
import api from "./services/api.js";
import { confirmPost, createPost, login, register, reportPost } from "./services/proxifyService.js";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./pages/LandingPage.jsx";

const CATEGORIES = ["All nearby", "Traffic", "Flooding", "Power", "Events", "Deals", "Other"];
const distanceKm = (coordinates, point) => {
    if (!coordinates || !point) return null;
    const [longitude, latitude] = coordinates;
    const radians = (value) => value * Math.PI / 180;
    const dLat = radians(point.latitude - latitude);
    const dLng = radians(point.longitude - longitude);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(radians(latitude)) * Math.cos(radians(point.latitude)) * Math.sin(dLng / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};
const categoryClass = (category) => `category-${String(category || "other").toLowerCase()}`;
const ago = (date) => {
    const mins = Math.max(0, Math.floor((Date.now() - new Date(date).getTime()) / 60000));
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    return hours < 24 ? `${hours}h ago` : `${Math.floor(hours / 24)}d ago`;
};

function AuthDialog({ onClose, onSuccess }) {
    const [mode, setMode] = useState("login");
    const [form, setForm] = useState({ username: "", email: "", password: "" });
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const submit = async (event) => {
        event.preventDefault(); setBusy(true); setError("");
        try {
            if (mode === "register") await register(form);
            const user = await login({ email: form.email, password: form.password });
            onSuccess(user); onClose();
        } catch (err) { setError(err.response?.data?.message || "Authentication failed."); }
        finally { setBusy(false); }
    };
    return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><section className="dialog-card"><button className="dialog-close" onClick={onClose} aria-label="Close">×</button><span className="eyebrow">WELCOME TO PROXIFY</span><h2>{mode === "login" ? "Good to see you" : "Join your neighborhood"}</h2><p className="muted">Sign in to post updates and help verify what is happening nearby.</p><form onSubmit={submit} className="stack-form">{mode === "register" && <label>Username<input required minLength="2" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} /></label>}<label>Email<input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label><label>Password<input type="password" required minLength="10" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>{error && <p className="form-error">{error}</p>}<button className="button-primary" disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}</button></form><p className="dialog-switch">{mode === "login" ? "New to Proxify?" : "Already have an account?"} <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>{mode === "login" ? "Create an account" : "Sign in"}</button></p></section></div>;
}

function Composer({ onClose, onPublish, user }) {
    const [category, setCategory] = useState("Traffic");
    const [text, setText] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const publish = async (event) => {
        event.preventDefault(); setBusy(true); setError("");
        if (!navigator.geolocation) { setError("Your browser does not support location sharing."); setBusy(false); return; }
        navigator.geolocation.getCurrentPosition(async ({ coords }) => {
            try {
                const post = await createPost({ category, text, location: { type: "Point", coordinates: [coords.longitude, coords.latitude] } });
                onPublish(post); onClose();
            } catch (err) { setError(err.response?.data?.message || "Could not publish your update."); }
            finally { setBusy(false); }
        }, () => { setError("Location permission is required to place your update on the map."); setBusy(false); }, { enableHighAccuracy: true, timeout: 10000 });
    };
    return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><section className="dialog-card composer-dialog"><button className="dialog-close" onClick={onClose} aria-label="Close">×</button><span className="eyebrow">COMMUNITY UPDATE</span><h2>What's happening nearby?</h2><p className="muted">Your update will be attached to your current location and expire automatically.</p><form onSubmit={publish} className="stack-form"><label>Category<select value={category} onChange={(e) => setCategory(e.target.value)}>{CATEGORIES.slice(1).map((item) => <option key={item}>{item}</option>)}</select></label><label>What is happening?<textarea rows="4" maxLength="280" required value={text} onChange={(e) => setText(e.target.value)} placeholder="Describe what neighbors should know…" /></label><div className="character-count">{text.length}/280</div><div className="location-note">⌖ Location is requested when you publish · 24-hour expiry</div>{error && <p className="form-error">{error}</p>}<button className="button-primary" disabled={busy || !user}>{busy ? "Publishing…" : "Publish update"}</button></form></section></div>;
}

function PostCard({ post, onConfirm, onReport, user }) {
    const category = post.category || "Other";
    return <article className="feed-card"><div className="feed-card-top"><span className={`category-pill ${categoryClass(category)}`}>{category}</span><span className="post-age">{ago(post.createdAt || post.occurredAt)}</span></div><p className="post-copy">{post.text || post.description || post.title}</p><div className="post-meta"><span>◉ {post.author?.username || post.source || "Proxify data"}</span>{post.expiresAt && <span>Expires {new Date(post.expiresAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>}</div><div className="feed-actions">{post._id && <button className="confirm-button" onClick={() => onConfirm(post)} disabled={!user}>✓ Still happening <strong>{post.confirmCount || 0}</strong></button>}{post._id && <button className="report-button" onClick={() => onReport(post)}>⚑ Report</button>}{post.sourceUrl && <a className="source-link" href={post.sourceUrl} target="_blank" rel="noreferrer">Source ↗</a>}</div></article>;
}

function ProxifyApp() {
    const [mapData, setMapData] = useState({ communityPosts: [], externalEvents: [] });
    const [category, setCategory] = useState("All nearby");
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("newest");
    const [authOpen, setAuthOpen] = useState(false);
    const [composerOpen, setComposerOpen] = useState(false);
    const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem("proxify_user")); } catch { return null; } });
    const [locationLabel, setLocationLabel] = useState("Finding your area…");
    const [userCoords, setUserCoords] = useState(null);
    const [radius, setRadius] = useState(5);
    const [recenterSignal, setRecenterSignal] = useState(0);
    const [notice, setNotice] = useState("");

    const handleData = useCallback((data) => setMapData(data), []);
    const allItems = useMemo(() => [...(mapData.communityPosts || []), ...(mapData.externalEvents || [])], [mapData]);
    const filteredItems = useMemo(() => allItems.filter((item) => {
        const itemCategory = String(item.category || "Other").toLowerCase();
        const categoryMatch = category === "All nearby" || itemCategory === category.toLowerCase() || (category === "Flooding" && itemCategory === "flood");
        const haystack = `${item.text || ""} ${item.title || ""} ${item.description || ""} ${item.category || ""}`.toLowerCase();
        const distance = distanceKm(item.location?.coordinates, userCoords);
        const withinRadius = !userCoords || distance === null || distance <= radius;
        return categoryMatch && withinRadius && (!search || haystack.includes(search.toLowerCase()));
    }).sort((a, b) => sort === "nearest" && userCoords
        ? (distanceKm(a.location?.coordinates, userCoords) ?? Infinity) - (distanceKm(b.location?.coordinates, userCoords) ?? Infinity)
        : sort === "newest" ? new Date(b.createdAt || b.occurredAt || 0) - new Date(a.createdAt || a.occurredAt || 0) : (b.confirmCount || 0) - (a.confirmCount || 0)), [allItems, category, search, sort, userCoords, radius]);

    useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(""), 3500); return () => clearTimeout(timer); }, [notice]);

    const handleConfirm = async (post) => {
        if (!user) { setAuthOpen(true); return; }
        try { await confirmPost(post._id); setMapData((current) => ({ ...current, communityPosts: current.communityPosts.map((p) => p._id === post._id ? { ...p, confirmCount: (p.confirmCount || 0) + 1 } : p) })); setNotice("Thanks for helping verify this update."); }
        catch (err) { setNotice(err.response?.data?.message || "Could not confirm this update."); }
    };
    const handleReport = async (post) => {
        if (!user) { setAuthOpen(true); return; }
        const reason = window.prompt("Choose a reason: misinformation, spam, inappropriate, wrong_location, other", "other");
        if (!reason) return;
        const allowedReasons = ["misinformation", "spam", "inappropriate", "wrong_location", "other"];
        if (!allowedReasons.includes(reason.trim())) { setNotice("Please use one of the listed report reasons."); return; }
        try { await reportPost(post._id, reason.trim()); setNotice("Report submitted for review."); }
        catch (err) { setNotice(err.response?.data?.message || "Could not submit report."); }
    };
    const handlePublish = (post) => { setMapData((current) => ({ ...current, communityPosts: [post, ...current.communityPosts] })); setNotice("Your update has been published."); };
    const signOut = () => { localStorage.removeItem("proxify_token"); localStorage.removeItem("proxify_user"); setUser(null); setNotice("You have signed out."); };

    return <div className="app-shell"><header className="topbar"><a className="brand" href="#top"><span className="brand-mark">⌁</span><span>Proxify</span></a><div className="location-chip"><span>⌖</span><span>{locationLabel}</span><i /> <small>{mapData.communityPosts.length + mapData.externalEvents.length} visible updates</small></div><label className="global-search"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search streets, events, updates…" /></label><div className="top-actions"><button className="button-primary post-button" onClick={() => user ? setComposerOpen(true) : setAuthOpen(true)}>＋ <span>Post update</span></button>{user ? <button className="avatar-button" title="Sign out" onClick={signOut}>{user.username?.slice(0, 2).toUpperCase() || "ME"}</button> : <button className="sign-in-button" onClick={() => setAuthOpen(true)}>Sign in</button>}</div></header>
        <main className="workspace"><section className="feed-panel"><div className="feed-heading"><div><span className="eyebrow">YOUR AREA, UP TO DATE</span><h1>What's happening nearby?</h1><p className="muted">Local knowledge. Global awareness.</p></div><span className="live-indicator"><i /> MAP ACTIVE</span></div><div className="filter-panel"><div className="category-filters">{CATEGORIES.map((item) => <button key={item} className={`filter-chip ${category === item ? "active" : ""}`} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="feed-tools"><label className="radius-control">Radius <input type="range" min="1" max="50" step="1" value={radius} onChange={(e) => setRadius(Number(e.target.value))} /><strong>{radius} km</strong></label><div className="sort-switch"><button className={sort === "nearest" ? "selected" : ""} onClick={() => setSort("nearest")}>Nearest</button><button className={sort === "newest" ? "selected" : ""} onClick={() => setSort("newest")}>Newest</button><button className={sort === "confirmed" ? "selected" : ""} onClick={() => setSort("confirmed")}>Confirmed</button></div></div></div><div className="feed-list">{filteredItems.length ? filteredItems.map((post) => <PostCard key={post._id || `${post.source}-${post.externalId}`} post={post} user={user} onConfirm={handleConfirm} onReport={handleReport} />) : <div className="empty-state"><span>⌖</span><h3>No updates in this view</h3><p>Move the map, change the category, or try another search.</p></div>}</div></section><section className="map-panel"><div className="map-panel-heading"><div><span className="eyebrow">EXPLORE THE WORLD</span><h2>Interactive neighborhood map</h2></div><button className="map-control" onClick={() => setRecenterSignal((value) => value + 1)} title="Recenter on your location">◎ My location</button></div><MapView onDataChange={handleData} recenterSignal={recenterSignal} onLocationChange={setLocationLabel} onUserLocation={setUserCoords} /></section></main><footer className="app-footer"><span>Proxify · Community updates, verified together.</span><span>External information is attributed to its original source.</span></footer>{notice && <div className="toast" role="status">{notice}</div>}{authOpen && <AuthDialog onClose={() => setAuthOpen(false)} onSuccess={(nextUser) => { setUser(nextUser); setNotice(`Welcome, ${nextUser.username}.`); }} />}{composerOpen && <Composer user={user} onClose={() => setComposerOpen(false)} onPublish={handlePublish} />}</div>;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/app" element={<ProxifyApp />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
