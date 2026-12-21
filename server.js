const express = require('express');
const app = express();

const {
    getAkun,
    createAkun,
    loginAkun,
    updateAkun,
    deleteAkun
} = require('./controllers/akunController');

app.use(express.json());

// Menampilkan akun
app.get('/akun', getAkun);

// Membuat akun
app.post('/akun', createAkun);

// Login
app.post('/login', loginAkun);

// Mengubah akun
app.put('/akun/:id', updateAkun);

// Menghapus akun
app.delete('/akun/:id', deleteAkun);

app.listen(3000, () => {
    console.log('Server berjalan di http://localhost:3000');
});
