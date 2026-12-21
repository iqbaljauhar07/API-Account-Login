export const sukses = (res, kode, pesan, data = null) => {
  return res.status(kode).json({ status: true, message: pesan, data });
};

export const gagal = (res, kode, pesan) => {
  return res.status(kode).json({ status: false, message: pesan, data: null });
};

export const tanpaPassword = (item) => {
  const { password, ...sisa } = item;
  return sisa;
};
