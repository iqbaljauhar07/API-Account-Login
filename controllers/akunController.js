import bcrypt from "bcrypt";
import { akun } from "../data/akun.js";
import { sukses, gagal, tanpaPassword } from "../responses/response.js";

export const getAkun = (req, res) => {
  const data = akun.map(tanpaPassword);
  return sukses(res, 200, "Daftar akun berhasil diambil", data);
};

export const getAkunById = (req, res) => {
  const user = akun.find((a) => a.id === Number(req.params.id));
  if (!user) return gagal(res, 404, "Akun tidak ditemukan");
  return sukses(res, 200, "Akun ditemukan", tanpaPassword(user));
};

export const tambahAkun = async (req, res) => {
  const { nama, username, email, password } = req.body ?? {};
  if (!username || !email || !password) {
    return gagal(res, 400, "Username, email, dan password wajib diisi");
  }

  const sudahAda = akun.find(
    (a) => a.username === username || a.email === email,
  );
  if (sudahAda) {
    return gagal(res, 409, "Username atau email sudah digunakan");
  }

  const id = akun.length ? Math.max(...akun.map((a) => a.id)) + 1 : 1;
  const dataBaru = {
    id,
    ...(nama ? { nama } : {}),
    username,
    email,
    password: await bcrypt.hash(password, 10),
  };
  akun.push(dataBaru);

  return sukses(res, 201, "Akun berhasil dibuat", tanpaPassword(dataBaru));
};

export const login = async (req, res) => {
  const { username, email, password } = req.body ?? {};
  const loginDengan = username || email;

  if (!loginDengan || !password) {
    return gagal(res, 400, "Username/email dan password wajib diisi");
  }

  const user = akun.find(
    (a) => (username && a.username === username) || (email && a.email === email),
  );
  const cocok = user ? await bcrypt.compare(password, user.password) : false;

  if (!cocok) {
    return gagal(res, 401, "Username/email atau password salah");
  }

  return sukses(res, 200, "Login berhasil", tanpaPassword(user));
};

export const ubahAkun = async (req, res) => {
  const id = Number(req.params.id);
  const user = akun.find((a) => a.id === id);
  if (!user) return gagal(res, 404, "Akun tidak ditemukan");

  const { nama, username, email, password } = req.body ?? {};
  if (!nama && !username && !email && !password) {
    return gagal(res, 400, "Masukkan minimal satu data yang ingin diubah");
  }

  if (username) {
    const usernameDipakai = akun.find(
      (a) => a.username === username && a.id !== id,
    );
    if (usernameDipakai) {
      return gagal(res, 409, "Username sudah digunakan");
    }
  }

  if (email) {
    const emailDipakai = akun.find((a) => a.email === email && a.id !== id);
    if (emailDipakai) return gagal(res, 409, "Email sudah digunakan");
  }

  if (nama) user.nama = nama;
  if (username) user.username = username;
  if (email) user.email = email;
  if (password) user.password = await bcrypt.hash(password, 10);

  return sukses(res, 200, "Akun berhasil diubah", tanpaPassword(user));
};

export const hapusAkun = (req, res) => {
  const index = akun.findIndex((a) => a.id === Number(req.params.id));
  if (index === -1) return gagal(res, 404, "Akun tidak ditemukan");

  const [dihapus] = akun.splice(index, 1);
  return sukses(
    res,
    200,
    "Akun berhasil dihapus",
    tanpaPassword(dihapus),
  );
};

export const createAkun = tambahAkun;
export const loginAkun = login;
export const updateAkun = ubahAkun;
export const patchAkun = ubahAkun;
export const deleteAkun = hapusAkun;

