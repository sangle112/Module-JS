import { api } from "../api/api.js";

function getImageUrl(...sources) {
  for (const src of sources) {
    if (typeof src === "string" && src.startsWith("http")) {
      return src;
    }
  }
  return "https://via.placeholder.com/150";
}

export async function AlbumDetailPage(input) {
  const app = document.getElementById("app");
  app.innerHTML = `<p class="text-white/60">Đang tải album...</p>`;

  try {
    const id =
      typeof input === "string"
        ? input
        : input?.params?.id || input?.id;

    if (!id) {
      throw new Error("Album ID not found");
    }

    const album = await api.getAlbumDetail(id);

    const albumThumb = getImageUrl(
      album.thumbnail,
      album.thumbnails?.[0]?.url
    );

    const tracks = Array.isArray(album.tracks?.items)
      ? album.tracks.items
      : [];

    app.innerHTML = `
      <div class="flex gap-6 mb-10">
        <img
          src="${albumThumb}"
          class="w-48 h-48 object-cover rounded-xl"
          onerror="this.src='https://via.placeholder.com/300'"
        />

        <div class="flex flex-col justify-end">
          <h1 class="text-3xl font-bold mb-2">
            ${album.title}
          </h1>
          <p class="text-white/60">
            ${tracks.length} bài hát
          </p>
        </div>
      </div>

      <div class="flex flex-col gap-2">
        ${
          tracks.length
            ? tracks
                .map((track, index) => {
                  const audioUrl =
                    track.audio?.url ||
                    track.audioUrl ||
                    track.stream?.url ||
                    track.streamingData?.url ||
                    "";

                  const trackThumb = getImageUrl(
                    track.thumbnail,
                    track.thumbnails?.[0]?.url,
                    albumThumb
                  );

                  return `
          <div
            class="flex items-center gap-4 p-2 rounded hover:bg-white/10 cursor-pointer"
            data-audio-url="${audioUrl}"
            data-title="${track.title}"
          >
            <img
              src="${trackThumb}"
              class="w-10 h-10 rounded object-cover"
              onerror="this.src='https://via.placeholder.com/150'"
            />
            <div class="flex-1">
              <p class="font-medium">
                ${index + 1}. ${track.title}
              </p>
            </div>
          </div>
        `;
                })
                .join("")
            : `<p class="text-white/60">Album không có bài hát</p>`
        }
      </div>
    `;
  } catch (err) {
    console.error(err);
    app.innerHTML = `
      <p class="text-red-500">
        Không tải được album
      </p>
    `;
  }
}
