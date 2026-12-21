import bcrypt from "bcrypt";

export const akun = [
  {
    id: 1,
    username: "asep",
    email: "asep@mail.com",
    password: bcrypt.hashSync("asep123", 10),
  },
  {
    id: 2,
    username: "mamat",
    email: "mamat@mail.com",
    password: bcrypt.hashSync("mamat123", 10),
  },
  {
    id: 1,
    username: "ujang",
    email: "ujang@mail.com",
    password: bcrypt.hashSync("ujang123", 10),
  },
  {
    id: 1,
    username: "budi",
    email: "budi@mail.com",
    password: bcrypt.hashSync("budi123", 10),
  },
  {
    id: 1,
    username: "yono",
    email: "yono@mail.com",
    password: bcrypt.hashSync("yono123", 10),
  },
];
