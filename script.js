
// Berpindah antarhalaman
function tampilkanHalaman(id) {
  document.querySelectorAll(".screen").forEach(halaman => {
    halaman.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

// Tombol mulai
function mulai() {
  tampilkanHalaman("materi");
  bicara("Selamat datang di Hobi Land! Ayo kita mengenal berbagai macam hobi.");
}

// Memilih hobi
function pilihHobi(nama) {
  const pesan = "Wah, kamu memilih hobi " + nama + "! Hobi adalah kegiatan yang kita sukai.";

  document.getElementById("hasil").textContent = pesan;
  bicara(pesan);
}

// Narasi suara bahasa Indonesia
function bicara(teks) {
  if (!("speechSynthesis" in window)) {
    alert("Maaf, browser kamu belum mendukung fitur suara.");
    return;
  }

  window.speechSynthesis.cancel();

  const suara = new SpeechSynthesisUtterance(teks);
  suara.lang = "id-ID";
  suara.rate = 0.9;
  suara.pitch = 1.1;

  window.speechSynthesis.speak(suara);
}

// Menu permainan
function kePermainan() {
  tampilkanHalaman("permainan");
  bicara("Ayo bermain tebak hobi!");
}

// Jawaban kuis
function jawab(pilihan) {
  const feedback = document.getElementById("feedback");

  if (pilihan === "melukis") {
    feedback.textContent = "Hebat! Benar. Melukis menggunakan kuas dan kanvas.";
    feedback.style.color = "#269b70";
    bicara("Hebat! Jawaban kamu benar.");
  } else {
    feedback.textContent = "Belum tepat. Coba pikirkan lagi, ya!";
    feedback.style.color = "#e67e22";
    bicara("Belum tepat. Ayo coba lagi.");
  }
}

// Menu cerita
function keCerita() {
  tampilkanHalaman("cerita");
  bicara("Sekarang ceritakan hobi kesukaanmu.");
}

// Menyimpan cerita di layar
function simpanCerita() {
  const cerita = document.getElementById("ceritaHobi").value.trim();

  if (cerita === "") {
    alert("Tuliskan hobimu terlebih dahulu, ya!");
    return;
  }

  document.getElementById("ceritaHasil").textContent =
    "Hobi saya: " + cerita;

  bicara("Terima kasih sudah berbagi cerita tentang hobimu.");
}
