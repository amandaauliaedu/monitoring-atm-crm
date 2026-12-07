import { APP_CONFIG as A, WRITE_URL_OK } from '../config/appConfig.js';

// Login dan ganti password diverifikasi di server (Apps Script) terhadap sheet "User",
// sehingga daftar password tidak pernah dikirim ke browser.
async function call(payload) {
  if (!A.writeApiUrl || !WRITE_URL_OK) throw new Error('Layanan login belum dikonfigurasi (VITE_WRITE_API_URL kosong atau salah).');
  let res;
  try { res = await fetch(A.writeApiUrl, { method: 'POST', body: JSON.stringify(payload) }); }
  catch { throw new Error('Tidak dapat menghubungi server. Periksa koneksi internet dan deployment Apps Script.'); }
  let json;
  try { json = await res.json(); } catch { throw new Error('Respons server tidak valid. Pastikan Apps Script sudah di-deploy ulang dengan Code.gs terbaru.'); }
  if (!json.success) {
    if (json.message === 'Aksi tidak dikenal.') throw new Error('Server belum diperbarui: deploy Code.gs terbaru di Apps Script (Deploy > Manage deployments > Edit > New version), lalu coba lagi.');
    throw new Error(json.message || 'Permintaan gagal.');
  }
  return json.data;
}

export const login = (username, password) => call({ action: 'login', username, password });
export const changePassword = (username, oldPassword, newPassword) => call({ action: 'changePassword', username, oldPassword, newPassword });
