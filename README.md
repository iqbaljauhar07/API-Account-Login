# API Akun Login

## Field akun
id, username, email, password (password harus berbentuk hash bcrypt)

## Tugas tiap file
- data/akun.js: array object akun, export const akun
- responses/response.js: export sukses, gagal
- controllers/akunController.js: export getAkun, getAkunById, tambahAkun, ubahAkun, hapusAkun, login
- server.js: express.json(), route, app.listen

## Endpoint
GET /akun, GET /akun/:id, POST /akun, PUT /akun/:id, PATCH /akun/:id, DELETE /akun/:id, POST /login

## Format respons
{ status, message, data }

