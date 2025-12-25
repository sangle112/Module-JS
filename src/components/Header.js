import { api } from "../api/api.js";

export async function Header() {
  let user = null;

  try {
    user = await api.me();
  } catch {
    user = null;
  }

  return `
    <header
      class="
        h-16
        flex items-center
        px-6
        border-b border-white/10
        gap-6
      "
    >
      <!-- SEARCH -->
      <div class="flex-1 flex justify-center">
        <input
          id="search-input"
          class="
            bg-white/10
            rounded-full
            px-5 py-2
            text-sm
            w-full
            max-w-xl
          "
          placeholder="Search songs, albums, artists"
        />
      </div>

      <!-- AUTH (RIGHT) -->
      <div class="flex items-center gap-4 text-sm">
        ${
          user
            ? `
              <span class="text-white/80 truncate max-w-[120px]">
                ${user.name || user.email}
              </span>

              <button
                id="logout-btn"
                class="text-white/60 hover:text-white"
              >
                Logout
              </button>
            `
            : `
              <a
                href="/login"
                data-link
                class="text-white/70 hover:text-white"
              >
                Login
              </a>

              <a
                href="/register"
                data-link
                class="
                  bg-white text-black
                  px-4 py-1.5
                  rounded-full
                  font-medium
                "
              >
                Register
              </a>
            `
        }
      </div>
    </header>
  `;
}
