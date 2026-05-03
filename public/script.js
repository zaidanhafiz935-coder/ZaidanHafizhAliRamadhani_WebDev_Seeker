const form = document.getElementById("form");
const hasil = document.getElementById("hasil");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const jenis = document.getElementById("kendaraan").value;
  const jarak = Number(document.getElementById("jarak").value);
  const ac = Number(document.getElementById("ac").value);
  const laptop = Number(document.getElementById("laptop").value);

  const emisiTrans = jenis === "mobil" ? jarak * 0.2 : jarak * 0.1;
  const emisiAC = ac * 0.5;
  const emisiLaptop = laptop * 0.05;
  const total = emisiTrans + emisiAC + emisiLaptop;

  let kategori = "";
  if (total < 2) kategori = "🟢 Rendah";
  else if (total < 5) kategori = "🟡 Sedang";
  else kategori = "🔴 Tinggi";

  hasil.classList.add("show");
  hasil.innerHTML = `Total Emisi: <b>${total.toFixed(2)} kg CO₂</b><br>${kategori}`;

  document.getElementById("grafik-section").style.display = "block";

  const max = Math.max(emisiTrans, emisiAC, emisiLaptop, 5);

  document.getElementById("bar-transport").style.width = (emisiTrans / max * 100) + "%";
  document.getElementById("bar-ac").style.width = (emisiAC / max * 100) + "%";
  document.getElementById("bar-laptop").style.width = (emisiLaptop / max * 100) + "%";
});

/* TIPS */
document.querySelectorAll(".tip-check").forEach(cb => {
  cb.addEventListener("change", function() {
    const text = this.nextElementSibling;
    text.classList.toggle("completed-tip");
  });
});
const checks = document.querySelectorAll(".tip-check");
const motivasi = document.getElementById("pesan-motivasi");

const pesanList = [
  "🔥 Mantap! Kamu peduli lingkungan!",
  "🌱 Keren! Langkah kecil berdampak besar!",
  "💚 Nice! Terus lanjutkan!",
  "🚀 Good job! Bumi makin aman karena kamu!"
];

checks.forEach(cb => {
  cb.addEventListener("change", () => {

    // cek apakah ADA yang dicentang
    const adaYangCentang = [...checks].some(c => c.checked);

    if (adaYangCentang) {
      const random = pesanList[Math.floor(Math.random() * pesanList.length)];
      motivasi.innerText = random;
      motivasi.classList.add("show");
    } else {
      // tidak ada yang dicentang, sembunyikan pesan
      motivasi.innerText = "";
      motivasi.classList.remove("show");
    }

    // style coret teks
    const text = cb.nextElementSibling;
    text.classList.toggle("completed-tip", cb.checked);

  });
});