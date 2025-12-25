import { api } from "../api/api.js";

export function LoginPage() {
  const app = document.querySelector("main");
  if (!app) return;

  app.innerHTML = `
    <div class="max-w-sm mx-auto mt-20">
      <h1 class="text-2xl font-bold mb-6 text-center">
        Login
      </h1>

      <form class="space-y-4">
        <input
          type="email"
          placeholder="Email"
          class="w-full px-4 py-2 rounded bg-white/10"
          required
        />

        <input
          type="password"
          placeholder="Password"
          class="w-full px-4 py-2 rounded bg-white/10"
          required
        />

        <button
          class="w-full py-2 rounded bg-white text-black font-medium"
        >
          Login
        </button>
      </form>
    </div>
  `;

  const form = app.querySelector("form");
  const [emailInput, passwordInput] = form.querySelectorAll("input");

  form.onsubmit = async (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email) {
      alert("Vui lòng nhập email");
      return;
    }

    if (password.length < 6) {
      alert("Mật khẩu phải ít nhất 6 ký tự");
      return;
    }

    try {
      const res = await api.login({ email, password });

      // API trả access_token
      if (!res?.access_token) {
        alert("Dữ liệu đăng nhập không hợp lệ");
        return;
      }

      localStorage.setItem("access_token", res.access_token);

      // Điều hướng về home
      history.pushState({}, "", "/");
      window.dispatchEvent(new PopStateEvent("popstate"));
    } catch (err) {
      alert("Email hoặc mật khẩu không đúng");
    }
  };
}