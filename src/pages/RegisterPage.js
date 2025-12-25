import { api } from "../api/api.js";


export function RegisterPage() {
  const app = document.getElementById("app");

  app.innerHTML = `
    <div class="max-w-sm mx-auto mt-20">
      <h1 class="text-2xl font-bold mb-6 text-center">
        Register
      </h1>

      <form class="space-y-4">
        <input
          placeholder="Name"
          class="w-full px-4 py-2 rounded bg-white/10"
          required
        />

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
          Register
        </button>
      </form>
    </div>
  `;

  const form = app.querySelector("form");
  const inputs = form.querySelectorAll("input");

  form.onsubmit = async (e) => {
  e.preventDefault();

  const name = inputs[0].value.trim();
  const email = inputs[1].value.trim();
  const password = inputs[2].value;

  if (name.length < 3) {
    alert("Tên phải ít nhất 3 ký tự");
    return;
  }

  if (password.length < 6) {
    alert("Mật khẩu phải ít nhất 6 ký tự");
    return;
  }

  try {
    await api.register({ name, email, password });

    alert("Đăng ký thành công, hãy đăng nhập");
    history.pushState({}, "", "/login");
    window.dispatchEvent(new PopStateEvent("popstate"));
  } catch (err) {
    alert("Email đã tồn tại hoặc dữ liệu không hợp lệ");
  }
};
}