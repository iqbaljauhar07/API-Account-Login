import express from "express";
import {
  getAkun,
  getAkunById,
  tambahAkun,
  login,
  ubahAkun,
  hapusAkun,
} from "./controllers/akunController.js";

const app = express();

app.use(express.json());

app.get("/akun", getAkun);
app.get("/akun/:id", getAkunById);
app.post("/akun", tambahAkun);
app.post("/login", login);
app.put("/akun/:id", ubahAkun);
app.delete("/akun/:id", hapusAkun);

app.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});
