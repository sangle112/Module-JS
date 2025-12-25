const BASE_URL = "https://youtube-music.f8team.dev/api";

async function request(url, options = {}) {
  const token = localStorage.getItem("access_token");

  const res = await fetch(BASE_URL + url, {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    ...options,
  });

  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error("API response is not JSON");
  }

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "API Error");
  }

  return data;
}

export const api = {
  /*  AUTH  */
  login: (data) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  register: (data) =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  me: () => request("/auth/me"),

  logout: () =>
    request("/auth/logout", {
      method: "DELETE",
    }),

  /*  HOME  */
  albumsForYou: () => request("/home/albums-for-you"),

  todaysHits: () => request("/home/todays-hits"),

  playlistsByCountry: (code = "VN") =>
    request(`/playlists/by-country?country=${code}`),

  personalized: () => request("/home/personalized"),

  /*  SEARCH  */
  search: (q) => request(`/search?q=${encodeURIComponent(q)}`),

  suggestions: (q) =>
    request(`/search/suggestions?q=${encodeURIComponent(q)}`),

  /*  DETAIL  */
  getAlbumDetail: (id) =>
    request(`/albums/details/${id}`),

  getPlaylistDetail: (id) =>
    request(`/playlists/details/${id}`),
};

