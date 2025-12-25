import { api } from "../api/api.js";
import { HorizontalList } from "../components/HorizontalList.js";

export async function ExplorePage() {
  const app = document.getElementById("app");
  app.innerHTML = `<p class="text-white/60">Đang tải Explore...</p>`;

  try {
    const [hits, playlists] = await Promise.all([
      api.todaysHits(),
      api.playlistsByCountry("VN"),
    ]);

    app.innerHTML = `
      <h1 class="text-2xl font-bold mb-6">Khám phá</h1>
      ${HorizontalList("Today's Hits", hits)}
      ${HorizontalList("Playlist nổi bật", playlists)}
    `;
  } catch (err) {
    console.error(err);
    app.innerHTML = `
      <p class="text-red-500">Không tải được trang Explore</p>
    `;
  }
}
