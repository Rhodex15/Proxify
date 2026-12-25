import api from "./api.js";

export async function login(credentials) {
    const { data } = await api.post("/auth/login", credentials);
    localStorage.setItem("proxify_token", data.token);
    localStorage.setItem("proxify_user", JSON.stringify(data.user));
    return data.user;
}

export async function register(details) {
    const { data } = await api.post("/auth/register", details);
    return data;
}

export async function createPost(post) {
    const { data } = await api.post("/posts", post);
    return data.post;
}

export async function confirmPost(id) {
    const { data } = await api.post(`/posts/${id}/confirm`);
    return data;
}

export async function reportPost(id, reason = "other") {
    const { data } = await api.post(`/posts/${id}/report`, { reason });
    return data;
}
