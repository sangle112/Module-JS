import Navigo from "navigo";
import { HomePage } from "../pages/HomePage.js";
import { AlbumDetailPage } from "../pages/AlbumDetailPage.js";
import { PlaylistDetailPage } from "../pages/PlaylistDetailPage.js";
import { SearchPage } from "../pages/SearchPage.js";
import { LoginPage } from "../pages/LoginPage.js";
import { RegisterPage } from "../pages/RegisterPage.js";
import { LibraryPage } from "../pages/LibraryPage.js";
import { ExplorePage } from "../pages/ExplorePage.js";


export const router = new Navigo("/");

/*  INIT ROUTER  */
export function initRouter() {
  router
    .on("/", () => HomePage())

    .on("/login", () => LoginPage())
    .on("/register", () => RegisterPage())

    .on("/explore", () => ExplorePage())

    .on("/library", () => LibraryPage())

    .on("/album/:id", ({ data }) => {
      AlbumDetailPage(data.id);
    })

    .on("/playlist/:id", ({ data }) => {
      PlaylistDetailPage(data.id);
    })

    .on("/search", ({ queryString }) => {
      const q = new URLSearchParams(queryString).get("q");
      SearchPage({ q });
    })

    .resolve();
}
