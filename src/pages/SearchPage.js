import { api } from "../api/api.js";

export async function SearchPage({ q }) {
  const app = document.querySelector("main");
  if (!app) return;

  if (!q) {
    app.innerHTML = `
      <p class="text-white/60">
        Hãy nhập từ khoá để tìm kiếm
      </p>
    `;
    return;
  }

  app.innerHTML = `
    <p class="text-white/60">
      Đang tìm kiếm "${q}"...
    </p>
  `;

  try {
    const data = await api.search(q);

    app.innerHTML = `
      <h1 class="text-2xl font-bold mb-6">
        Kết quả cho "${q}"
      </h1>

      ${renderSection("Songs", data.songs, "song")}
      ${renderSection("Albums", data.albums, "album")}
      ${renderSection("Playlists", data.playlists, "playlist")}
    `;
  } catch (err) {
    console.error(err);
    app.innerHTML = `
      <p class="text-red-500">
        Lỗi khi tìm kiếm
      </p>
    `;
  }
}

function renderSection(title, items = [], type) {
  if (!items.length) return "";

  return `
    <section class="mb-10">
      <h2 class="text-xl font-semibold mb-4">${title}</h2>

      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        ${items
          .map((item) => {
            const thumb =
              item.thumbnail ||
              item.thumbnails?.[0]?.url ||
              "";

            return `
              <div
                class="cursor-pointer"
                ${
                  type === "song"
                    ? `
                      data-audio-url="${item.audioUrl || ""}"
                      data-title="${item.title || ""}"
                    `
                    : `
                      data-id="${item.id}"
                      data-type="${type}"
                    `
                }
              >
                <img
                  src="${thumb}"
                  class="w-full aspect-square object-cover rounded-lg"
                />
                <p class="mt-2 text-sm truncate">
                  ${item.title}
                </p>
              </div>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}
