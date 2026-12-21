const express = require('express');
const app = express();

const {
    getAkun,
    getAkunById,
    createAkun,
    loginAkun,
    updateAkun,
    deleteAkun
} = require('./controllers/akunController');

app.use(express.json());

app.get('/akun', getAkun);
app.get('/akun/:id', getAkunById);
app.post('/akun', createAkun);
app.post('/login', loginAkun);
app.put('/akun/:id', updateAkun);
app.delete('/akun/:id', deleteAkun);

app.listen(3000, () => {
    console.log('Server berjalan di http://localhost:3000');
});
