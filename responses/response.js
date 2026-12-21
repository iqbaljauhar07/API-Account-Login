function sukses(res, kode, pesan, data = null) {
    return res.status(kode).json({
        status: true,
        message: pesan,
        data: data
    });
}

function gagal(res, kode, pesan, data = null) {
    return res.status(kode).json({
        status: false,
        message: pesan,
        data: data
    });
}

function tanpaPassword(item) {
    const { password, ...data } = item;
    return data;
}

module.exports = {
    sukses,
    gagal,
    tanpaPassword
};
