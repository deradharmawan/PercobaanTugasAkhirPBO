/* ============================================================
   PausePay — logika halaman Pengaturan
   Ubah profil, aksesibilitas, dan kelola data.
   ============================================================ */

(function () {
  if (!cekOnboarding()) return;

  var data = muatData();

  // ---------- Ikon & navigasi ----------
  var isiIkon = {
    "ikon-nav-dashboard": ["rumah", 20], "ikon-nav-vault": ["vault", 20],
    "ikon-nav-paylater": ["kartu", 20], "ikon-nav-rewards": ["hadiah", 20],
    "ikon-nav-settings": ["setelan", 20],
    "ikon-bawah-dashboard": ["rumah", 21], "ikon-bawah-vault": ["vault", 21],
    "ikon-bawah-paylater": ["kartu", 21], "ikon-bawah-rewards": ["hadiah", 21],
    "ikon-bawah-settings": ["setelan", 21]
  };
  Object.keys(isiIkon).forEach(function (id) {
    var node = document.getElementById(id);
    if (node) node.innerHTML = ikon(isiIkon[id][0], isiIkon[id][1]);
  });
  tandaiNavAktif();
  terapkanKurangiAnimasi();

  document.getElementById("maskot-sisi").innerHTML = maskot("tenang", 40, "#E8A26D");
  document.getElementById("maskot-kepala").innerHTML = maskot("tenang", 34, "#E8A26D");
  document.getElementById("maskot-pesan").innerHTML = maskot("tenang", 44);
  document.getElementById("poin-kepala").textContent = data.poin + " poin";
  document.getElementById("teks-pesan").textContent = "Semua datamu tersimpan di perangkat ini.";

  // ---------- Elemen ----------
  var el = {
    nama: document.getElementById("nama"),
    penghasilanJam: document.getElementById("penghasilan-jam"),
    saldo: document.getElementById("saldo"),
    disisihkan: document.getElementById("disisihkan"),
    limit: document.getElementById("limit"),
    tombolSimpan: document.getElementById("tombol-simpan"),
    pesanTersimpan: document.getElementById("pesan-tersimpan"),
    saklarAnimasi: document.getElementById("saklar-animasi"),
    ringkasanData: document.getElementById("ringkasan-data"),
    tombolContoh: document.getElementById("tombol-contoh"),
    tombolReset: document.getElementById("tombol-reset"),
    catatanAnimasi: document.getElementById("catatan-animasi")
  };

  // ---------- Isi form dari data ----------
  function isiForm() {
    el.nama.value = data.nama || "";
    el.penghasilanJam.value = String(data.penghasilanPerJam || "");
    el.saldo.value = String(data.saldo || "");
    el.disisihkan.value = String(data.disisihkan || "");
    el.limit.value = String(data.limitPaylater || "");
    perbaruiSaklar();
    perbaruiRingkasan();
  }

  function perbaruiSaklar() {
    el.saklarAnimasi.setAttribute("aria-checked", String(data.kurangiAnimasi));
    el.saklarAnimasi.classList.toggle("aktif", !!data.kurangiAnimasi);
    el.catatanAnimasi.hidden = !data.kurangiAnimasi;
  }

  function perbaruiRingkasan() {
    el.ringkasanData.textContent =
      "Punya " + data.poin + " poin, " + data.tagihan.length + " tagihan, " +
      data.pengeluaran.length + " catatan pengeluaran.";
  }

  // ---------- Event ----------
  el.tombolSimpan.addEventListener("click", function () {
    data.nama = el.nama.value.trim() || data.nama;
    data.penghasilanPerJam = angkaDariTeks(el.penghasilanJam.value);
    data.saldo = angkaDariTeks(el.saldo.value);
    data.disisihkan = angkaDariTeks(el.disisihkan.value);
    data.limitPaylater = angkaDariTeks(el.limit.value);
    simpanData(data);

    el.pesanTersimpan.hidden = false;
    el.pesanTersimpan.innerHTML = ikon("cek", 16) + " Tersimpan!";
    clearTimeout(window._simpanTimeout);
    window._simpanTimeout = setTimeout(function () { el.pesanTersimpan.hidden = true; }, 2500);
  });

  el.saklarAnimasi.addEventListener("click", function () {
    data.kurangiAnimasi = !data.kurangiAnimasi;
    simpanData(data);
    perbaruiSaklar();
    terapkanKurangiAnimasi();
  });

  el.tombolContoh.addEventListener("click", function () {
    simpanData(dataContoh());
    data = muatData();
    isiForm();
  });

  el.tombolReset.addEventListener("click", function () {
    if (window.confirm("Yakin mau menghapus semua data? Tindakan ini tidak bisa dibatalkan.")) {
      resetData();
      window.location.href = "onboarding.html";
    }
  });

  isiForm();
})();
