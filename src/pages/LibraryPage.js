export function LibraryPage() {
  const app = document.getElementById("app");
  const library =
    JSON.parse(localStorage.getItem("library")) || [];

  app.innerHTML = `
    <h1 class="text-2xl font-bold mb-6">Thư viện</h1>

    ${
      library.length
        ? `<div class="grid grid-cols-2 md:grid-cols-4 gap-6">
            ${library
              .map(
                (item) => `
              <div
                class="cursor-pointer hover:opacity-80"
                data-id="${item.id}"
                data-type="${item.type}"
                data-title="${item.title}"
              >
                <img
                  src="${item.thumbnail}"
                  class="w-full aspect-square object-cover rounded-lg"
                />
                <p class="mt-2 font-medium truncate">
                  ${item.title}
                </p>
              </div>
            `
              )
              .join("")}
          </div>`
        : `<p class="text-white/60">Chưa có nội dung nào trong thư viện</p>`
    }
  `;
}
