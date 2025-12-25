import { api } from "../api/api.js";
import { HorizontalList } from "../components/HorizontalList.js";

export async function HomePage() {
  const app = document.getElementById("app");
  app.innerHTML = `<p class="text-white/60">Loading...</p>`;

  try {
    const [albums, hits, playlists] = await Promise.all([
      api.albumsForYou(),
      api.todaysHits(),
      api.playlistsByCountry("VN"),
    ]);

    app.innerHTML = `
      ${HorizontalList("Albums", albums)}
      ${HorizontalList("Today's hits", hits)}
      ${HorizontalList("Playlists", playlists)}
    `;
  } catch (err) {
    console.error(err);
    app.innerHTML = `
      <p class="text-red-500">
        Failed to load Home data
      </p>
    `;
  }
}


