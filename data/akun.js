const bcrypt = require('bcrypt');

const akun = [
    {
        id: 1,
        nama: "Asep",
        username: "asep",
        email: "asep@mail.com",
        password: bcrypt.hashSync("asep123", 10)
    },
    {
        id: 2,
        nama: "Mamat",
        username: "mamat",
        email: "mamat@mail.com",
        password: bcrypt.hashSync("mamat123", 10)
    },
    {
        id: 3,
        nama: "Ujang",
        username: "ujang",
        email: "ujang@mail.com",
        password: bcrypt.hashSync("ujang123", 10)
    },
    {
        id: 4,
        nama: "Budi",
        username: "budi",
        email: "budi@mail.com",
        password: bcrypt.hashSync("budi123", 10)
    },
    {
        id: 5,
        nama: "Yono",
        username: "yono",
        email: "yono@mail.com",
        password: bcrypt.hashSync("yono123", 10)
    }
];

module.exports = akun;