import "./style.css";
import { initRouter, router } from "./router/index.js";
import { Header } from "./components/Header.js";
import { Sidebar } from "./components/Sidebar.js";

/*  HELPERS  */
function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/*  INIT APP  */
async function initApp() {
  const header = document.getElementById("header");
  const sidebar = document.getElementById("sidebar");

  if (sidebar) sidebar.innerHTML = Sidebar();

  if (header) {
    const html = await Header();
    header.innerHTML = html;
  }


  initRouter();
}

initApp();

/*  AUDIO PLAYER  */
const audio = document.getElementById("audio-player");
const titleEl = document.getElementById("player-title");
const thumbEl = document.getElementById("player-thumb");
const toggleBtn = document.getElementById("player-toggle");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const seekBar = document.getElementById("seek-bar");

let queue = [];
let currentIndex = -1;

/*  LOAD & PLAY   */
function loadAndPlay(index) {
  const song = queue[index];
  if (!song) return;

  currentIndex = index;

  audio.src = song.audioUrl;
  audio.play();

  titleEl.textContent = song.title || "";
  thumbEl.src = song.thumb || "";
  thumbEl.classList.remove("hidden");

  toggleBtn.textContent = "⏸";
}

/*  PLAYER CONTROLS  */
toggleBtn.onclick = () => {
  if (audio.paused) {
    audio.play();
    toggleBtn.textContent = "⏸";
  } else {
    audio.pause();
    toggleBtn.textContent = "▶";
  }
};

/*  NEXT / PREV (CHẠY VÒNG)  */
nextBtn.onclick = () => {
  if (!queue.length) return;

  const nextIndex =
    currentIndex < queue.length - 1
      ? currentIndex + 1
      : 0;

  loadAndPlay(nextIndex);
};

prevBtn.onclick = () => {
  if (!queue.length) return;

  const prevIndex =
    currentIndex > 0
      ? currentIndex - 1
      : queue.length - 1;

  loadAndPlay(prevIndex);
};

/*  AUTO NEXT WHEN END  */
audio.addEventListener("ended", () => {
  if (!queue.length) return;
  nextBtn.onclick();
});

/*  SEEK BAR  */
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  seekBar.value = (audio.currentTime / audio.duration) * 100;
});

seekBar.addEventListener("input", () => {
  if (!audio.duration) return;
  audio.currentTime = (seekBar.value / 100) * audio.duration;
});

/*  GLOBAL CLICK HANDLER  */
document.body.addEventListener("click", (e) => {
  /*  PLAY TRACK  */
  const track = e.target.closest("[data-audio-url]");
  if (track) {
    const audioUrl = track.dataset.audioUrl;
    if (!audioUrl) return;

    const song = {
      title: track.dataset.title || "",
      audioUrl,
      thumb: track.querySelector("img")?.src || "",
    };

    const existedIndex = queue.findIndex(
      (s) => s.audioUrl === song.audioUrl
    );

    if (existedIndex === -1) {
      queue.push(song);
      loadAndPlay(queue.length - 1);
    } else {
      loadAndPlay(existedIndex);
    }
    return;
  }

  /*  ALBUM / PLAYLIST  */
  const card = e.target.closest("[data-id][data-type]");
  if (card) {
    const item = {
      id: card.dataset.id,
      type: card.dataset.type,
      title: card.dataset.title,
      thumbnail: card.querySelector("img")?.src || "",
    };

    const library =
      JSON.parse(localStorage.getItem("library")) || [];

    if (!library.find(i => i.id === item.id && i.type === item.type)) {
      library.push(item);
      localStorage.setItem("library", JSON.stringify(library));
    }

    router.navigate(`/${item.type}/${item.id}`);
    return;
  }

  /*  SPA LINK  */
  const link = e.target.closest("[data-link]");
  if (link) {
    e.preventDefault();
    router.navigate(link.getAttribute("href"));
    return;
  }

  /*  LOGOUT  */
  if (e.target.id === "logout-btn") {
    localStorage.removeItem("access_token");
    location.reload();
  }
});

/*  SEARCH  */
document.body.addEventListener(
  "input",
  debounce((e) => {
    if (e.target.id !== "search-input") return;
    const q = e.target.value.trim();
    if (!q) return;

    router.navigate(`/search?q=${encodeURIComponent(q)}`);
  }, 500)
);
