export function PlayerBar({ title, thumb }) {
  return `
    <div class="player-bar player-shadow">
      <div class="flex items-center gap-4">
        <img
          src="${thumb}"
          class="w-12 h-12 rounded"
        />

        <p class="text-sm font-medium truncate max-w-[200px]">
          ${title}
        </p>

        <button
          id="toggle-play"
          class="ml-4 text-xl"
        >
          ⏸
        </button>
      </div>
    </div>
  `;
}