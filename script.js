function tampilWaktu() {
    const waktu = new Date();
    const jam = waktu.getHours();
    const menit = waktu.getMinutes();
    const detik = waktu.getSeconds();

    document.getElementById("waktu").innerHTML =
        "Waktu Sekarang : " + jam + ":" + menit + ":" + detik;
}

setInterval(tampilWaktu, 1000);
