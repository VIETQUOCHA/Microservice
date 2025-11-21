// lib/api.ts
const api = {
    get: (url: string) => fetch(url, { credentials: "include" }),
    post: (url: string, body: any) =>
        fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
            credentials: "include",
        }),
};

export default api;