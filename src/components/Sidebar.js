export function Sidebar() {
  return `
    <div class="h-full flex flex-col px-4 py-6 gap-6">
      <!-- LOGO -->
      <a
        href="/"
        data-link
        class="flex items-center gap-3 px-2"
      >
        <img
          src="../img/15707874.png"
          alt=""
          class="w-8 h-8 "
        />
        <span class="text-lg font-semibold">
          Youtube </br> Music
        </span>
      </a>

      <!-- NAV -->
      <nav class="flex flex-col gap-1 text-sm">
        <a
          href="/"
          data-link
          class="px-3 py-2 rounded hover:bg-white/10"
        >
          Home
        </a>

        <a
          href="/explore"
          data-link
          class="px-3 py-2 rounded hover:bg-white/10"
        >
          Explore
        </a>

        <a
          href="/library"
          data-link
          class="px-3 py-2 rounded hover:bg-white/10"
        >
          Library
        </a>
      </nav>
    </div>
  `;
}