"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { callApi, getToken, getUsername, logout } from "@/lib/api";

export default function TaiKhoanPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [chars, setChars] = useState(null); // null = đang tải
  const [error, setError] = useState(null);
  const [formMsg, setFormMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const handle401 = useCallback((err) => {
    if (err.status === 401) {
      logout();
      router.replace("/dang-nhap");
      return true;
    }
    return false;
  }, [router]);

  const load = useCallback(async () => {
    setError(null);
    setChars(null);
    try {
      setChars(await callApi("/api/characters"));
    } catch (err) {
      if (!handle401(err)) setError(err.message);
    }
  }, [handle401]);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/dang-nhap");
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- đọc localStorage sau khi trang mở
    setUsername(getUsername() || "");
    load();
  }, [router, load]);

  async function onCreate(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setBusy(true);
    setFormMsg(null);
    try {
      const created = await callApi("/api/characters", "POST", { name: f.get("name"), class: f.get("class") });
      setChars((list) => [...(list || []), created]);
      form.reset();
    } catch (err) {
      if (!handle401(err)) setFormMsg(err.message);
    }
    setBusy(false);
  }

  async function onDelete(c) {
    if (!confirm(`Xóa nhân vật ${c.name}? Không khôi phục được.`)) return;
    try {
      await callApi(`/api/characters/${c.id}`, "DELETE");
      setChars((list) => list.filter((x) => x.id !== c.id));
    } catch (err) {
      if (!handle401(err)) alert(err.message);
    }
  }

  function onLogout() {
    logout();
    router.push("/");
  }

  return (
    <div className="wrap">
      <div className="page-head">
        <div>
          <h1>Nhân vật của bạn</h1>
          <small>Tài khoản: <strong>{username}</strong></small>
        </div>
        <button className="btn" onClick={onLogout}>Đăng xuất</button>
      </div>

      <form className="panel" onSubmit={onCreate}>
        <h2>Tạo nhân vật</h2>
        <div className="create">
          <div>
            <label htmlFor="c-name">Tên nhân vật (2 đến 50 ký tự)</label>
            <input id="c-name" name="name" required minLength={2} maxLength={50} />
          </div>
          <div>
            <label htmlFor="c-class">Lớp</label>
            <select id="c-class" name="class" defaultValue="Warrior">
              <option>Warrior</option>
              <option>Mage</option>
              <option>Archer</option>
            </select>
          </div>
          <button className="btn primary" disabled={busy}>Tạo nhân vật</button>
        </div>
        {formMsg && <p className="msg err">{formMsg}</p>}
      </form>

      {error ? (
        <div>
          <p className="msg err">{error}</p>
          <button className="btn small" onClick={load}>Thử lại</button>
        </div>
      ) : chars === null ? (
        <p className="empty">Đang tải nhân vật…</p>
      ) : chars.length === 0 ? (
        <p className="empty">Chưa có nhân vật nào. Tạo nhân vật đầu tiên ở form phía trên.</p>
      ) : (
        <div className="table-scroll">
          <table>
            <thead>
              <tr><th>Tên</th><th>Lớp</th><th className="num">Cấp</th><th className="num">HP</th><th></th></tr>
            </thead>
            <tbody>
              {chars.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.class}</td>
                  <td className="num">{c.level}</td>
                  <td className="num">{c.hp}</td>
                  <td className="num">
                    <button className="btn small" aria-label={`Xóa ${c.name}`} onClick={() => onDelete(c)}>Xóa</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
