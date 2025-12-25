import { SongItem } from "./SongItem.js";

export function HorizontalList(title, items = []) {
  if (!items.length) return "";

  return `
    <section class="mb-16">
      <h2 class="text-xl font-semibold mb-6">
        ${title}
      </h2>

      <div
        class="flex gap-6
               overflow-x-auto
               pb-2 scrollbar-hide"
      >
        ${items.map(SongItem).join("")}
      </div>
    </section>
  `;
}