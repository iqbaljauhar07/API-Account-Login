export function sukses(res, kode, pesan, data = null) {
  return res.status(kode).json({
    status: true,
    message: pesan,
    data,
  });
}

export function gagal(res, kode, pesan, data = null) {
  return res.status(kode).json({
    status: false,
    message: pesan,
    data,
  });
}

export function tanpaPassword(item) {
  const { password, ...data } = item;
  return data;
}
