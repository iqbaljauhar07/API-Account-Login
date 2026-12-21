const akun = require('../data/akun');
const bcrypt = require('bcrypt');

// GET semua akun
function getAkun(req, res) {
    const dataAkun = akun.map(({ password, ...data }) => data);

    res.json(dataAkun);
}

// POST membuat akun
async function createAkun(req, res) {
    const { nama, email, password } = req.body;

    if (!nama || !email || !password) {
        return res.status(400).json({
            message: 'Semua data harus diisi'
        });
    }

    const sudahAda = akun.find(a => a.email === email);

    if (sudahAda) {
        return res.status(400).json({
            message: 'Email sudah digunakan'
        });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const dataBaru = {
        id: Date.now(),
        nama,
        email,
        password: hashPassword
    };

    akun.push(dataBaru);

    res.status(201).json({
        message: 'Akun berhasil dibuat'
    });
}

// POST login
async function loginAkun(req, res) {
    const { email, password } = req.body;

    const user = akun.find(a => a.email === email);

    if (!user) {
        return res.status(404).json({
            message: 'Akun tidak ditemukan'
        });
    }

    const cocok = await bcrypt.compare(password, user.password);

    if (!cocok) {
        return res.status(401).json({
            message: 'Password salah'
        });
    }

    res.json({
        message: 'Login berhasil',
        nama: user.nama,
        email: user.email
    });
}

// PUT mengubah akun
async function updateAkun(req, res) {
    const id = Number(req.params.id);
    const user = akun.find(a => a.id === id);

    if (!user) {
        return res.status(404).json({
            message: 'Akun tidak ditemukan'
        });
    }

    const { nama, email, password } = req.body;

    if (nama) user.nama = nama;
    if (email) user.email = email;

    if (password) {
        user.password = await bcrypt.hash(password, 10);
    }

    res.json({
        message: 'Akun berhasil diubah'
    });
}

// DELETE menghapus akun
function deleteAkun(req, res) {
    const id = Number(req.params.id);
    const index = akun.findIndex(a => a.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: 'Akun tidak ditemukan'
        });
    }

    akun.splice(index, 1);

    res.json({
        message: 'Akun berhasil dihapus'
    });
}

module.exports = {
    getAkun,
    createAkun,
    loginAkun,
    updateAkun,
    deleteAkun
};
