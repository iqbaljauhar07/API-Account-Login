const akun = require('../data/akun');
const bcrypt = require('bcrypt');
const { sukses, gagal, tanpaPassword } = require('../responses/response');

// GET semua akun
function getAkun(req, res) {
    const data = akun.map(tanpaPassword);
    return sukses(res, 200, 'Daftar akun berhasil diambil', data);
}

// GET akun berdasarkan ID
function getAkunById(req, res) {
    const id = Number(req.params.id);
    const user = akun.find(a => a.id === id);

    if (!user) {
        return gagal(res, 404, 'Akun tidak ditemukan');
    }

    return sukses(res, 200, 'Akun ditemukan', tanpaPassword(user));
}

// POST membuat akun
async function createAkun(req, res) {
    const { nama, username, email, password } = req.body || {};

    if (!nama || !email || !password) {
        return gagal(res, 400, 'Nama, email dan password wajib diisi');
    }

    const sudahAda = akun.find(a =>
        a.email === email || (username && a.username === username)
    );

    if (sudahAda) {
        return gagal(res, 400, 'Email atau username sudah digunakan');
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const dataBaru = {
        id: akun.length ? Math.max(...akun.map(a => a.id)) + 1 : 1,
        nama,
        username: username || email.split('@')[0],
        email,
        password: hashPassword
    };

    akun.push(dataBaru);

    return sukses(res, 201, 'Akun berhasil dibuat', tanpaPassword(dataBaru));
}

// POST login
async function loginAkun(req, res) {
    const { email, password } = req.body || {};

    if (!email || !password) {
        return gagal(res, 400, 'Email dan password wajib diisi');
    }

    const user = akun.find(a => a.email === email);

    if (!user) {
        return gagal(res, 401, 'Email atau password salah');
    }

    const cocok = await bcrypt.compare(password, user.password);

    if (!cocok) {
        return gagal(res, 401, 'Email atau password salah');
    }

    return sukses(res, 200, 'Login berhasil', tanpaPassword(user));
}

// PUT mengubah akun
async function updateAkun(req, res) {
    const id = Number(req.params.id);
    const user = akun.find(a => a.id === id);

    if (!user) {
        return gagal(res, 404, 'Akun tidak ditemukan');
    }

    const { nama, username, email, password } = req.body || {};

    if (!nama && !username && !email && !password) {
        return gagal(res, 400, 'Masukkan data yang ingin diubah');
    }

    const emailAda = akun.find(a => a.email === email && a.id !== id);

    if (emailAda) {
        return gagal(res, 400, 'Email sudah digunakan');
    }

    if (nama) user.nama = nama;
    if (username) user.username = username;
    if (email) user.email = email;

    if (password) {
        user.password = await bcrypt.hash(password, 10);
    }

    return sukses(res, 200, 'Akun berhasil diubah', tanpaPassword(user));
}

// DELETE menghapus akun
function deleteAkun(req, res) {
    const id = Number(req.params.id);
    const index = akun.findIndex(a => a.id === id);

    if (index === -1) {
        return gagal(res, 404, 'Akun tidak ditemukan');
    }

    akun.splice(index, 1);

    return sukses(res, 200, 'Akun berhasil dihapus');
}

module.exports = {
    getAkun,
    getAkunById,
    createAkun,
    loginAkun,
    updateAkun,
    deleteAkun
};
