// Nơi DUY NHẤT gọi API và lưu/xóa token.
const BASE = process.env.NEXT_PUBLIC_API_URL;
const TOKEN_KEY = "token";
const USER_KEY = "username";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const getUsername = () => localStorage.getItem(USER_KEY);
export function saveLogin(token, username) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, username);
}
export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

function makeError(message, status) {
  const err = new Error(message);
  err.status = status;
  return err;
}

export async function callApi(path, method = "GET", body) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = "Bearer " + token;

  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw makeError("Không kết nối được máy chủ API. Hãy kiểm tra BE đã chạy chưa.", 0);
  }

  if (res.status === 204) return null;
  if (res.ok) return res.json();

  let data = null;
  try { data = await res.json(); } catch { /* không có body */ }

  if (res.status === 401 && !data) {
    throw makeError("Phiên đăng nhập hết hạn, hãy đăng nhập lại.", 401);
  }
  let msg = data?.message;
  if (!msg && data?.errors) {
    const first = Object.values(data.errors)[0];
    msg = Array.isArray(first) ? first[0] : first;
  }
  throw makeError(msg || "Lỗi " + res.status, res.status);
}
