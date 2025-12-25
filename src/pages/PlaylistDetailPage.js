import { api } from "../api/api.js";

function getImageUrl(...sources) {
  for (const src of sources) {
    if (typeof src === "string" && src.startsWith("http")) {
      return src;
    }
  }
  return "https://via.placeholder.com/150";
}

export async function PlaylistDetailPage(input) {
  const app = document.getElementById("app");
  app.innerHTML = `<p class="text-white/60">Đang tải playlist...</p>`;

  try {
    const id =
      typeof input === "string"
        ? input
        : input?.params?.id || input?.id;

    if (!id) {
      throw new Error("Playlist ID not found");
    }

    const playlist = await api.getPlaylistDetail(id);

    const playlistThumb = getImageUrl(
      playlist.thumbnail,
      playlist.thumbnails?.[0]?.url
    );

    const tracks = Array.isArray(playlist.tracks)
      ? playlist.tracks
      : [];

    app.innerHTML = `
      <div class="flex gap-6 mb-10">
        <img
          src="${playlistThumb}"
          class="w-48 h-48 object-cover rounded-xl"
          onerror="this.src='https://via.placeholder.com/300'"
        />

        <div class="flex flex-col justify-end">
          <h1 class="text-3xl font-bold mb-2">
            ${playlist.title}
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
                    track.album?.thumbnail,
                    track.album?.thumbnails?.[0]?.url,
                    playlistThumb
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
            : `<p class="text-white/60">Playlist không có bài hát</p>`
        }
      </div>
    `;
  } catch (err) {
    console.error(err);
    app.innerHTML = `
      <p class="text-red-500">
        Không tải được playlist
      </p>
    `;
  }
}
