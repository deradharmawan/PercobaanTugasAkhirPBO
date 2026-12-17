/* ============================================================
   PausePay — logika halaman PayLater Hub
   Daftar tagihan, form tambah/ubah, dan kalender jatuh tempo.
   ============================================================ */

(function () {
  if (!cekOnboarding()) return;

  var data = muatData();
  var idEdit = null;      // id tagihan yang sedang diedit (null = tambah baru)
  var bulanLihat = null;  // {tahun, bulan} untuk kalender

  // ---------- Elemen ----------
  var el = {
    panelPeringatan: document.getElementById("panel-peringatan"),
    ikonPeringatan: document.getElementById("ikon-peringatan"),
    judulPeringatan: document.getElementById("judul-peringatan"),
    daftarPeringatan: document.getElementById("daftar-peringatan"),
    totalBelumLunas: document.getElementById("total-belum-lunas"),
    rekapPlatform: document.getElementById("rekap-platform"),
    tombolTambah: document.getElementById("tombol-tambah"),
    formTagihan: document.getElementById("form-tagihan"),
    judulForm: document.getElementById("judul-form"),
    tombolTutupForm: document.getElementById("tombol-tutup-form"),
    tombolBatalForm: document.getElementById("tombol-batal-form"),
    tombolSimpanForm: document.getElementById("tombol-simpan-form"),
    platform: document.getElementById("platform"),
    nominal: document.getElementById("nominal"),
    jatuhTempo: document.getElementById("jatuh-tempo"),
    galatForm: document.getElementById("galat-form"),
    daftarTagihan: document.getElementById("daftar-tagihan"),
    kalender: document.getElementById("kalender")
  };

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
  document.getElementById("ikon-tambah").innerHTML = ikon("plus", 16);
  document.getElementById("ikon-tutup").innerHTML = ikon("silang", 18);
  tandaiNavAktif();
  terapkanKurangiAnimasi();

  document.getElementById("maskot-sisi").innerHTML = maskot("tenang", 40, "#E8A26D");
  document.getElementById("maskot-kepala").innerHTML = maskot("tenang", 34, "#E8A26D");
  document.getElementById("maskot-pesan").innerHTML = maskot("tenang", 44);
  document.getElementById("poin-kepala").textContent = data.poin + " poin";
  document.getElementById("teks-pesan").textContent = "Jangan sampai kena denda, ya.";

  // ---------- Tingkat pengingat ----------
  function tingkatPengiingat(tanggal) {
    var d = hariKe(tanggal);
    if (d < 0) return "telat";
    if (d <= 1) return "h1";
    if (d <= 3) return "h3";
    if (d <= 7) return "h7";
    return "aman";
  }

  var TEKS_PENGINGAT = {
    telat: "Sudah lewat jatuh tempo — segera lunasi agar bebas denda",
    h1: "H-1 / jatuh tempo hari ini atau besok",
    h3: "H-3 — siapkan dananya",
    h7: "H-7 — catat tanggalnya",
    aman: "Masih aman"
  };

  // ---------- Render ----------
  function renderSemua() {
    renderPeringatan();
    renderRekap();
    renderDaftar();
    renderKalender();
  }

  function renderPeringatan() {
    var butuh = data.tagihan
      .filter(function (t) { return !t.lunas && tingkatPengiingat(t.jatuhTempo) !== "aman"; })
      .sort(function (a, b) { return hariKe(a.jatuhTempo) - hariKe(b.jatuhTempo); });

    if (butuh.length === 0) {
      el.panelPeringatan.hidden = true;
      return;
    }
    el.panelPeringatan.hidden = false;
    el.ikonPeringatan.innerHTML = ikon("lonceng", 24);
    el.judulPeringatan.textContent = butuh.length + " tagihan butuh perhatian";

    el.daftarPeringatan.innerHTML = "";
    butuh.forEach(function (b) {
      var li = document.createElement("li");
      li.innerHTML =
        '<span class="ikon-kecil">' + ikon("peringatan", 15) + "</span>" +
        "<span><strong>" + b.platform + "</strong> · " + formatRupiah(b.jumlah) + " · " +
        TEKS_PENGINGAT[tingkatPengiingat(b.jatuhTempo)] + "</span>";
      el.daftarPeringatan.appendChild(li);
    });
  }

  function renderRekap() {
    var belumLunas = data.tagihan.filter(function (t) { return !t.lunas; })
      .reduce(function (s, t) { return s + t.jumlah; }, 0);
    el.totalBelumLunas.textContent = formatRupiah(belumLunas);

    el.rekapPlatform.innerHTML = "";
    rekapPlatform(data.tagihan).forEach(function (r) {
      var kartu = document.createElement("div");
      kartu.className = "kartu";
      kartu.innerHTML =
        '<p style="font-weight: 800;">' + r.platform + "</p>" +
        '<p class="tnum" style="margin-top: 0.25rem; font-size: 1.25rem; font-weight: 800; color: var(--grape-600);">' + formatRupiah(r.belumLunas) + "</p>" +
        '<p class="teks-kecil">' + r.jumlah + " tagihan · total " + formatRupiah(r.total) + "</p>";
      el.rekapPlatform.appendChild(kartu);
    });
  }

  function renderDaftar() {
    el.daftarTagihan.innerHTML = "";
    if (data.tagihan.length === 0) {
      var li = document.createElement("li");
      li.className = "kotak-kosong";
      li.textContent = "Belum ada tagihan. Tambahkan platform PayLater-mu di atas.";
      el.daftarTagihan.appendChild(li);
      return;
    }

    data.tagihan.forEach(function (b) {
      var lv = tingkatPengiingat(b.jatuhTempo);
      var nada = lv === "telat" || lv === "h1" ? "bahaya" : lv === "h3" ? "waspada" : "netral";
      var teksLencana = b.lunas ? "Lunas" : TEKS_PENGINGAT[lv];

      var li = document.createElement("li");
      li.className = "baris-tagihan-besar" + (b.lunas ? " redup" : "");
      li.innerHTML =
        '<button class="centang' + (b.lunas ? " tercentang" : "") + '" aria-pressed="' + b.lunas + '" ' +
        'aria-label="' + (b.lunas ? "Tandai belum lunas" : "Tandai lunas") + '">' + ikon("cek", 16) + "</button>" +
        '<div class="info">' +
        '<p class="nama">' + b.platform + '</p>' +
        '<p class="tnum jumlah">' + formatRupiah(b.jumlah) + " · jatuh tempo " + b.jatuhTempo + "</p>" +
        "</div>" +
        '<span class="lencana' + (b.lunas ? "" : " lencana-" + nada) + '">' + teksLencana + "</span>" +
        '<div class="aksi">' +
        '<button class="tombol-ikon" data-aksi="edit" aria-label="Ubah tagihan ' + b.platform + '">' + ikon("edit", 17) + "</button>" +
        '<button class="tombol-ikon bahaya" data-aksi="hapus" aria-label="Hapus tagihan ' + b.platform + '">' + ikon("sampah", 17) + "</button>" +
        "</div>";

      // Event: tandai lunas
      li.querySelector(".centang").addEventListener("click", function () {
        b.lunas = !b.lunas;
        simpanData(data);
        renderSemua();
      });
      // Event: edit & hapus
      li.querySelector('[data-aksi="edit"]').addEventListener("click", function () { bukaEdit(b); });
      li.querySelector('[data-aksi="hapus"]').addEventListener("click", function () {
        data.tagihan = data.tagihan.filter(function (t) { return t.id !== b.id; });
        simpanData(data);
        renderSemua();
      });

      el.daftarTagihan.appendChild(li);
    });
  }

  // ---------- Kalender ----------
  var NAMA_BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  var KEPALA_HARI = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

  function renderKalender() {
    var sekarang = new Date();
    if (!bulanLihat) bulanLihat = { tahun: sekarang.getFullYear(), bulan: sekarang.getMonth() };

    var hariIni = todayISO();
    var petaTanggal = {};
    data.tagihan.forEach(function (t) {
      if (t.lunas) return;
      if (!petaTanggal[t.jatuhTempo]) petaTanggal[t.jatuhTempo] = [];
      petaTanggal[t.jatuhTempo].push(t);
    });

    var html = "";
    html += '<div class="kepala-kalender">' +
      '<button class="tombol-navigasi" data-shift="-1" aria-label="Bulan sebelumnya">‹</button>' +
      '<p class="bulan">' + NAMA_BULAN[bulanLihat.bulan] + " " + bulanLihat.tahun + "</p>" +
      '<button class="tombol-navigasi" data-shift="1" aria-label="Bulan berikutnya">›</button>' +
      "</div>";

    html += '<div class="grid-hari">';
    KEPALA_HARI.forEach(function (d) {
      html += '<span class="kepala-hari">' + d + "</span>";
    });

    var sel = selKalender(bulanLihat.tahun, bulanLihat.bulan);
    sel.forEach(function (c) {
      var items = petaTanggal[c.iso] || [];
      var lv = items.length > 0 ? tingkatPengiingat(c.iso) : null;
      var isToday = c.iso === hariIni;

      var kelas = "sel" + (c.dalamBulan ? "" : " di-luar") + (isToday ? " hari-ini" : "");
      html += '<div class="' + kelas + '">';
      html += '<span class="tanggal">' + c.hari + "</span>";
      items.slice(0, 2).forEach(function (b) {
        var nada = (lv === "telat" || lv === "h1") ? "chip-bahaya" : lv === "h3" ? "chip-waspada" : "chip-grape";
        html += '<span class="chip ' + nada + '" title="' + b.platform + ': ' + ringkasNominal(b.jumlah) + '">' + b.platform + "</span>";
      });
      if (items.length > 2) html += '<span class="lebih">+' + (items.length - 2) + "</span>";
      html += "</div>";
    });
    html += "</div>";

    html += '<div class="legenda">' +
      '<p><span class="titik grape"></span> Jatuh tempo</p>' +
      '<p><span class="titik waspada"></span> H-3 ke bawah</p>' +
      '<p><span class="titik bahaya"></span> Lewat tempo / H-1</p>' +
      "</div>";

    el.kalender.innerHTML = html;

    el.kalender.querySelectorAll("[data-shift]").forEach(function (tombol) {
      tombol.addEventListener("click", function () {
        var geser = Number(tombol.getAttribute("data-shift"));
        var d = new Date(bulanLihat.tahun, bulanLihat.bulan + geser, 1);
        bulanLihat = { tahun: d.getFullYear(), bulan: d.getMonth() };
        renderKalender();
      });
    });
  }

  function selKalender(tahun, bulan) {
    var pertama = new Date(tahun, bulan, 1);
    var hariAwal = pertama.getDay(); // 0 = Minggu
    var jumlahHari = new Date(tahun, bulan + 1, 0).getDate();
    var pad = function (n) { return String(n).padStart(2, "0"); };
    var sel = [];

    var hariBulanLalu = new Date(tahun, bulan, 0).getDate();
    for (var i = hariAwal - 1; i >= 0; i--) {
      var dLalu = new Date(tahun, bulan - 1, hariBulanLalu - i);
      sel.push({
        hari: dLalu.getDate(),
        iso: dLalu.getFullYear() + "-" + pad(dLalu.getMonth() + 1) + "-" + pad(dLalu.getDate()),
        dalamBulan: false
      });
    }
    for (var d = 1; d <= jumlahHari; d++) {
      sel.push({ hari: d, iso: tahun + "-" + pad(bulan + 1) + "-" + pad(d), dalamBulan: true });
    }
    var total = Math.ceil(sel.length / 7) * 7;
    var lanjut = 1;
    while (sel.length < total) {
      var dDepan = new Date(tahun, bulan + 1, lanjut++);
      sel.push({
        hari: dDepan.getDate(),
        iso: dDepan.getFullYear() + "-" + pad(dDepan.getMonth() + 1) + "-" + pad(dDepan.getDate()),
        dalamBulan: false
      });
    }
    return sel;
  }

  function ringkasNominal(jumlah) {
    if (jumlah >= 1000000) {
      var jt = jumlah / 1000000;
      return jt.toLocaleString("id-ID", { maximumFractionDigits: 1 }) + "jt";
    }
    if (jumlah >= 1000) return Math.round(jumlah / 1000) + "rb";
    return formatRupiah(jumlah);
  }

  // ---------- Form tambah / ubah ----------
  function bukaTambah() {
    idEdit = null;
    el.judulForm.textContent = "Tambah tagihan";
    el.platform.value = "";
    el.nominal.value = "";
    el.jatuhTempo.value = isoDariHariIni(14);
    el.galatForm.hidden = true;
    el.formTagihan.hidden = false;
    el.platform.focus();
  }

  function bukaEdit(b) {
    idEdit = b.id;
    el.judulForm.textContent = "Ubah tagihan";
    el.platform.value = b.platform;
    el.nominal.value = String(b.jumlah);
    el.jatuhTempo.value = b.jatuhTempo;
    el.galatForm.hidden = true;
    el.formTagihan.hidden = false;
    el.platform.focus();
  }

  function tutupForm() {
    el.formTagihan.hidden = true;
    idEdit = null;
  }

  function simpanForm() {
    var platform = el.platform.value.trim();
    var nominal = angkaDariTeks(el.nominal.value);
    var tanggal = el.jatuhTempo.value;

    if (!platform || nominal <= 0 || !tanggal) {
      el.galatForm.hidden = false;
      el.galatForm.textContent = "Platform, nominal, dan tanggal jatuh tempo wajib diisi.";
      return;
    }

    if (idEdit) {
      data.tagihan = data.tagihan.map(function (t) {
        return t.id === idEdit ? { id: t.id, platform: platform, jumlah: nominal, jatuhTempo: tanggal, lunas: t.lunas } : t;
      });
    } else {
      data.tagihan.unshift({
        id: buatId("b"),
        platform: platform,
        jumlah: nominal,
        jatuhTempo: tanggal,
        lunas: false
      });
    }
    simpanData(data);
    tutupForm();
    renderSemua();
  }

  // ---------- Event ----------
  el.tombolTambah.addEventListener("click", bukaTambah);
  el.tombolTutupForm.addEventListener("click", tutupForm);
  el.tombolBatalForm.addEventListener("click", tutupForm);
  el.tombolSimpanForm.addEventListener("click", simpanForm);

  // ---------- Awal ----------
  renderSemua();
})();
