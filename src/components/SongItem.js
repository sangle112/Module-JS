export function SongItem(item) {
  const thumb = item.thumbnail || item.thumbnails?.[0]?.url || "";

  const type = item.type || "playlist";
  console.log(thumb);

  return `
    <a
      href="/${type}/${item.id}"
      data-navigo
      class="group cursor-pointer flex flex-col gap-2 w-[160px]"
    >
      <div class="relative">
        <img
          src="${thumb}"
          class="w-full aspect-square object-cover rounded-lg"
        />

        <div
          class="absolute inset-0 bg-black/40
                 flex items-center justify-center
                 opacity-0 group-hover:opacity-100
                 transition pointer-events-none"
        >
          <span class="text-sm">Xem chi tiết</span>
        </div>
      </div>

      <p class="text-sm font-medium truncate">
        ${item.title}
      </p>
    </a>
  `;
}
