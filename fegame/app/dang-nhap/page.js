"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { callApi, saveLogin } from "@/lib/api";

export default function DangNhapPage() {
  const router = useRouter();
  const [loginMsg, setLoginMsg] = useState(null);
  const [regMsg, setRegMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  async function onLogin(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setLoginMsg(null);
    try {
      const data = await callApi("/api/auth/login", "POST", {
        username: f.get("username"),
        password: f.get("password"),
      });
      saveLogin(data.token, data.username);
      router.push("/tai-khoan");
    } catch (err) {
      setLoginMsg({ type: "err", text: err.message });
      setBusy(false);
    }
  }

  async function onRegister(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const username = f.get("username");
    setBusy(true);
    setRegMsg(null);
    try {
      await callApi("/api/auth/register", "POST", { username, password: f.get("password") });
      setRegMsg({ type: "ok", text: `Đã tạo tài khoản ${username}. Hãy đăng nhập ở form bên cạnh.` });
      form.reset();
    } catch (err) {
      setRegMsg({ type: "err", text: err.message });
    }
    setBusy(false);
  }

  return (
    <div className="wrap">
      <div className="page-head"><h1>Đăng nhập</h1></div>
      <div className="two">
        <form className="panel" onSubmit={onLogin}>
          <h2>Đã có tài khoản</h2>
          <label htmlFor="l-user">Tên đăng nhập</label>
          <input id="l-user" name="username" required />
          <label htmlFor="l-pass">Mật khẩu</label>
          <input id="l-pass" name="password" type="password" required />
          {loginMsg && <p className={`msg ${loginMsg.type}`}>{loginMsg.text}</p>}
          <div className="actions"><button className="btn primary" disabled={busy}>Đăng nhập</button></div>
        </form>

        <form className="panel" onSubmit={onRegister}>
          <h2>Tạo tài khoản mới</h2>
          <label htmlFor="r-user">Tên đăng nhập (3 đến 50 ký tự)</label>
          <input id="r-user" name="username" required minLength={3} maxLength={50} />
          <label htmlFor="r-pass">Mật khẩu (từ 6 ký tự)</label>
          <input id="r-pass" name="password" type="password" required minLength={6} maxLength={100} />
          {regMsg && <p className={`msg ${regMsg.type}`}>{regMsg.text}</p>}
          <div className="actions"><button className="btn" disabled={busy}>Tạo tài khoản</button></div>
        </form>
      </div>
    </div>
  );
}
