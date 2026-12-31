/* Admin Portal Informatika: pengumuman, materi, tugas, soal latihan. */
(function () {
  var URL_BACKEND = "https://script.google.com/macros/s/AKfycbwlkFMUfdLPjQuGKKWyPHPF-IkZJF5KIS9257yLtKjhoHAvFLKF8XRTS_2UKuw4_UxlgQ/exec";
  var ROMBEL = ["7A", "7B", "7C", "8A", "8B", "8C", "9A", "9B"];
  var TINGKAT = ["7", "8", "9"];
  var kodeAdmin = "";
  var kelasTugasAktif = "7A";
  var rombelAdmin = "7A";
  var tingkatAdmin = "7";

  function salin(objek) { return JSON.parse(JSON.stringify(objek || {})); }
  var konfigurasi = {
    pengumuman: KONFIGURASI.pengumuman || "",
    materi: salin(KONFIGURASI.materi),
    tugas: salin(DAFTAR_TUGAS),
    soal: salin(SOAL_LATIHAN)
  };
  ROMBEL.forEach(function (r) { if (!Array.isArray(konfigurasi.tugas[r])) konfigurasi.tugas[r] = []; });
  TINGKAT.forEach(function (t) {
    if (!konfigurasi.materi[t]) konfigurasi.materi[t] = "";
    if (!Array.isArray(konfigurasi.soal[t])) konfigurasi.soal[t] = [];
  });

  function el(tag, kelas, teks) {
    var node = document.createElement(tag);
    if (kelas) node.className = kelas;
    if (teks != null) node.textContent = teks;
    return node;
  }

  function terapkanKonfigurasi() {
    var teks = String(konfigurasi.pengumuman || "").trim();
    document.getElementById("pengumumanTeks").textContent = teks;
    document.getElementById("pengumuman").classList.toggle("tampil", !!teks);

    document.querySelectorAll("[data-materi]").forEach(function (kartu) {
      var tautan = String(konfigurasi.materi[kartu.getAttribute("data-materi")] || "").trim();
      var catatan = kartu.querySelector("[data-catatan-materi]");
      if (tautan) {
        kartu.classList.remove("belum-ada");
        kartu.removeAttribute("aria-disabled");
        kartu.removeAttribute("tabindex");
        kartu.setAttribute("href", tautan);
        kartu.setAttribute("target", "_blank");
        kartu.setAttribute("rel", "noopener");
        catatan.textContent = "Ketuk untuk membuka materi";
      } else {
        kartu.classList.add("belum-ada");
        kartu.removeAttribute("href");
        kartu.setAttribute("aria-disabled", "true");
        kartu.setAttribute("tabindex", "-1");
        catatan.textContent = "Segera hadir, tautan materi segera ditambahkan Mr Bee";
      }
    });

    TINGKAT.forEach(function (t) { SOAL_LATIHAN[t] = salin(konfigurasi.soal[t]); });
    tampilTugas(kelasTugasAktif);
  }

  function tampilTugas(kelas) {
    kelasTugasAktif = kelas;
    document.querySelectorAll("[data-kelas-tugas]").forEach(function (b) {
      b.classList.toggle("aktif", b.getAttribute("data-kelas-tugas") === kelas);
    });
    var wadah = document.getElementById("tugasDaftar");
    wadah.innerHTML = "";
    var daftar = konfigurasi.tugas[kelas] || [];
    if (!daftar.length) {
      wadah.appendChild(el("p", "tugas-kosong", "Belum ada tugas untuk Kelas " + kelas + ". Santai dulu, tetap semangat belajar ya."));
      return;
    }
    daftar.forEach(function (t) {
      var kartu = el("div", "tugas-kartu");
      kartu.appendChild(el("h3", "", t.judul || "Tugas Informatika"));
      if (t.keterangan) kartu.appendChild(el("p", "", t.keterangan));
      if (t.tenggat) {
        var tenggat = el("span", "tugas-tenggat");
        var ikon = el("i", "fa-solid fa-calendar-day");
        tenggat.appendChild(ikon);
        tenggat.appendChild(document.createTextNode(" Tenggat: " + t.tenggat));
        kartu.appendChild(tenggat);
      }
      if (t.tautan) {
        var tautan = el("a", "buka buka-persik tugas-tautan");
        tautan.href = t.tautan;
        tautan.target = "_blank";
        tautan.rel = "noopener";
        tautan.innerHTML = 'Buka Tautan <i class="fa-solid fa-arrow-up-right-from-square"></i>';
        kartu.appendChild(tautan);
      }
      wadah.appendChild(kartu);
    });
  }

  document.querySelectorAll("[data-kelas-tugas]").forEach(function (lama) {
    var baru = lama.cloneNode(true);
    lama.parentNode.replaceChild(baru, lama);
    baru.addEventListener("click", function () { tampilTugas(baru.getAttribute("data-kelas-tugas")); });
  });

  function ambilKonfigurasi() {
    return fetch(URL_BACKEND, { method: "GET" }).then(function (res) {
      if (!res.ok) throw new Error("Backend tidak terjangkau");
      return res.json();
    }).then(function (data) {
      if (!data || !data.ok || !data.konfigurasi) throw new Error("Data backend tidak valid");
      konfigurasi = data.konfigurasi;
      ROMBEL.forEach(function (r) { if (!Array.isArray(konfigurasi.tugas[r])) konfigurasi.tugas[r] = []; });
      TINGKAT.forEach(function (t) {
        if (!konfigurasi.materi[t]) konfigurasi.materi[t] = "";
        if (!Array.isArray(konfigurasi.soal[t])) konfigurasi.soal[t] = [];
      });
      terapkanKonfigurasi();
    }).catch(function () {
      terapkanKonfigurasi();
    });
  }

  function kirimBackend(isi) {
    return fetch(URL_BACKEND, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(isi)
    }).then(function (res) {
      if (!res.ok) throw new Error("Backend tidak terjangkau");
      return res.json();
    });
  }

  var latar = el("div", "admin-latar");
  latar.id = "adminLatar";
  latar.style.display = "none";
  latar.innerHTML =
    '<div class="admin-modal" role="dialog" aria-modal="true" aria-label="Admin Portal Informatika">' +
      '<div class="admin-kepala"><h2><i class="fa-solid fa-laptop-code"></i> Admin Informatika</h2>' +
      '<button type="button" class="admin-tutup" id="adminTutup" aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button></div>' +
      '<div id="adminLogin">' +
        '<p>Masukkan kode akses admin untuk mengubah pengumuman, materi, tugas, dan soal latihan.</p>' +
        '<label class="admin-label">Kode akses<input type="password" id="adminKode" autocomplete="current-password" placeholder="Kode akses"></label>' +
        '<p class="admin-pesan" id="adminLoginPesan"></p>' +
        '<button type="button" class="admin-utama" id="adminMasuk"><i class="fa-solid fa-right-to-bracket"></i> Masuk</button>' +
      '</div>' +
      '<div id="adminPanel" style="display:none"></div>' +
    '</div>';
  document.body.appendChild(latar);

  var tombolAdmin = el("button", "nav-ikon tombol-admin");
  tombolAdmin.type = "button";
  tombolAdmin.id = "tombolAdmin";
  tombolAdmin.innerHTML = '<i class="fa-solid fa-laptop-code"></i><span>Informatika</span>';
  var navKanan = document.querySelector(".nav-kanan");
  navKanan.insertBefore(tombolAdmin, navKanan.firstChild);

  function bukaAdmin() {
    latar.style.display = "";
    document.body.classList.add("admin-terbuka");
    var sesi = false;
    try { sesi = sessionStorage.getItem("portal-admin") === "1"; } catch (e) {}
    if (sesi) tampilPanel();
    else {
      document.getElementById("adminLogin").style.display = "";
      document.getElementById("adminPanel").style.display = "none";
      setTimeout(function () { document.getElementById("adminKode").focus(); }, 50);
    }
  }
  function tutupAdmin() {
    latar.style.display = "none";
    document.body.classList.remove("admin-terbuka");
  }
  tombolAdmin.addEventListener("click", bukaAdmin);
  document.getElementById("adminTutup").addEventListener("click", tutupAdmin);
  latar.addEventListener("click", function (e) { if (e.target === latar) tutupAdmin(); });

  document.getElementById("adminMasuk").addEventListener("click", function () {
    var kode = document.getElementById("adminKode").value;
    var pesan = document.getElementById("adminLoginPesan");
    if (!kode) { pesan.textContent = "Kode akses belum diisi."; return; }
    pesan.textContent = "Memeriksa kode...";
    kirimBackend({ aksi: "periksa", kode: kode }).then(function (data) {
      if (!data.ok) throw new Error(data.pesan || "Kode akses salah.");
      kodeAdmin = kode;
      document.getElementById("adminKode").value = "";
      pesan.textContent = "";
      try { sessionStorage.setItem("portal-admin", "1"); } catch (e) {}
      tampilPanel();
    }).catch(function (err) {
      pesan.textContent = err.message || "Kode akses salah atau backend tidak terjangkau.";
    });
  });
  document.getElementById("adminKode").addEventListener("keydown", function (e) {
    if (e.key === "Enter") document.getElementById("adminMasuk").click();
  });

  function kolom(label, nilai, jenis) {
    var bungkus = el("label", "admin-label", label);
    var input = jenis === "textarea" ? document.createElement("textarea") : document.createElement("input");
    if (jenis !== "textarea") input.type = jenis || "text";
    input.value = nilai || "";
    bungkus.appendChild(input);
    return { bungkus: bungkus, input: input };
  }

  function pilihanKelas(daftar, aktif, saatPilih) {
    var wadah = el("div", "admin-pilihan");
    daftar.forEach(function (nilai) {
      var b = el("button", "tombol-kelas" + (nilai === aktif ? " aktif" : ""), nilai);
      b.type = "button";
      b.addEventListener("click", function () { saatPilih(nilai); });
      wadah.appendChild(b);
    });
    return wadah;
  }

  function tampilPanel() {
    document.getElementById("adminLogin").style.display = "none";
    var panel = document.getElementById("adminPanel");
    panel.style.display = "";
    panel.innerHTML = "";

    var draf = salin(konfigurasi);
    var pesan = el("p", "admin-pesan");
    var pengumuman = kolom("Pengumuman", draf.pengumuman, "textarea");
    panel.appendChild(pengumuman.bungkus);

    panel.appendChild(el("h3", "", "Tautan Materi"));
    var inputMateri = {};
    TINGKAT.forEach(function (t) {
      inputMateri[t] = kolom("Materi Kelas " + t, draf.materi[t], "url");
      inputMateri[t].input.placeholder = "https://...";
      panel.appendChild(inputMateri[t].bungkus);
    });

    panel.appendChild(el("h3", "", "Tugas per Rombel"));
    var wadahTugas = el("div");
    panel.appendChild(pilihanKelas(ROMBEL, rombelAdmin, function (r) {
      rombelAdmin = r;
      sinkronDasar();
      tampilPanel();
    }));
    panel.appendChild(wadahTugas);

    function gambarTugas() {
      wadahTugas.innerHTML = "";
      draf.tugas[rombelAdmin].forEach(function (t, i) {
        var kartu = el("div", "admin-kartu");
        kartu.appendChild(el("h4", "", "Tugas " + (i + 1) + " Kelas " + rombelAdmin));
        var judul = kolom("Judul", t.judul);
        var keterangan = kolom("Keterangan", t.keterangan, "textarea");
        var tenggat = kolom("Tenggat", t.tenggat);
        var tautan = kolom("Tautan", t.tautan, "url");
        [judul, keterangan, tenggat, tautan].forEach(function (k) { kartu.appendChild(k.bungkus); });
        function sinkron() {
          t.judul = judul.input.value; t.keterangan = keterangan.input.value;
          t.tenggat = tenggat.input.value; t.tautan = tautan.input.value;
        }
        [judul, keterangan, tenggat, tautan].forEach(function (k) { k.input.addEventListener("input", sinkron); });
        var hapus = el("button", "admin-hapus", "Hapus Tugas");
        hapus.type = "button";
        hapus.addEventListener("click", function () { draf.tugas[rombelAdmin].splice(i, 1); gambarTugas(); });
        kartu.appendChild(hapus);
        wadahTugas.appendChild(kartu);
      });
      var tambah = el("button", "admin-tambah", "Tambah Tugas Kelas " + rombelAdmin);
      tambah.type = "button";
      tambah.addEventListener("click", function () {
        draf.tugas[rombelAdmin].push({ judul: "", keterangan: "", tenggat: "", tautan: "" });
        gambarTugas();
      });
      wadahTugas.appendChild(tambah);
    }
    gambarTugas();

    panel.appendChild(el("h3", "", "Soal Latihan"));
    panel.appendChild(pilihanKelas(TINGKAT.map(function (t) { return "Kelas " + t; }), "Kelas " + tingkatAdmin, function (label) {
      tingkatAdmin = label.replace("Kelas ", "");
      sinkronDasar();
      tampilPanel();
    }));
    var wadahSoal = el("div");
    panel.appendChild(wadahSoal);

    function gambarSoal() {
      wadahSoal.innerHTML = "";
      draf.soal[tingkatAdmin].forEach(function (s, i) {
        var kartu = el("div", "admin-kartu");
        kartu.appendChild(el("h4", "", "Soal " + (i + 1) + " Kelas " + tingkatAdmin));
        var soal = kolom("Teks soal", s.soal, "textarea");
        kartu.appendChild(soal.bungkus);
        var opsiInput = s.opsi.map(function (o, j) {
          var k = kolom("Pilihan " + "ABCD".charAt(j), o, "textarea");
          kartu.appendChild(k.bungkus);
          return k;
        });
        var kunciBungkus = el("label", "admin-label", "Kunci jawaban");
        var kunci = document.createElement("select");
        ["A", "B", "C", "D"].forEach(function (huruf, j) {
          var pilihan = el("option", "", huruf);
          pilihan.value = String(j);
          kunci.appendChild(pilihan);
        });
        kunci.value = String(s.kunci || 0);
        kunciBungkus.appendChild(kunci);
        kartu.appendChild(kunciBungkus);
        var bahas = kolom("Pembahasan", s.bahas, "textarea");
        kartu.appendChild(bahas.bungkus);
        function sinkron() {
          s.soal = soal.input.value;
          s.opsi = opsiInput.map(function (k) { return k.input.value; });
          s.kunci = Number(kunci.value);
          s.bahas = bahas.input.value;
        }
        [soal, bahas].concat(opsiInput).forEach(function (k) { k.input.addEventListener("input", sinkron); });
        kunci.addEventListener("change", sinkron);
        var hapus = el("button", "admin-hapus", "Hapus Soal");
        hapus.type = "button";
        hapus.addEventListener("click", function () { draf.soal[tingkatAdmin].splice(i, 1); gambarSoal(); });
        kartu.appendChild(hapus);
        wadahSoal.appendChild(kartu);
      });
      var tambah = el("button", "admin-tambah", "Tambah Soal Kelas " + tingkatAdmin);
      tambah.type = "button";
      tambah.addEventListener("click", function () {
        draf.soal[tingkatAdmin].push({ soal: "", opsi: ["", "", "", ""], kunci: 0, bahas: "" });
        gambarSoal();
      });
      wadahSoal.appendChild(tambah);
    }
    gambarSoal();

    var kodeUlang = null;
    if (!kodeAdmin) {
      kodeUlang = kolom("Kode akses untuk menyimpan", "", "password");
      panel.appendChild(kodeUlang.bungkus);
    }
    panel.appendChild(pesan);

    var baris = el("div", "admin-aksi");
    var simpan = el("button", "admin-utama");
    simpan.type = "button";
    simpan.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Simpan Perubahan';
    var keluar = el("button", "admin-keluar", "Keluar Admin");
    keluar.type = "button";
    baris.appendChild(simpan);
    baris.appendChild(keluar);
    panel.appendChild(baris);

    function sinkronDasar() {
      draf.pengumuman = pengumuman.input.value;
      TINGKAT.forEach(function (t) { draf.materi[t] = inputMateri[t].input.value; });
      konfigurasi = salin(draf);
    }

    keluar.addEventListener("click", function () {
      kodeAdmin = "";
      try { sessionStorage.removeItem("portal-admin"); } catch (e) {}
      tutupAdmin();
    });

    simpan.addEventListener("click", function () {
      sinkronDasar();
      var kode = kodeAdmin || (kodeUlang && kodeUlang.input.value) || "";
      if (!kode) { pesan.textContent = "Isi kode akses untuk menyimpan."; return; }
      simpan.disabled = true;
      pesan.textContent = "Menyimpan...";
      kirimBackend({ aksi: "simpan", kode: kode, konfigurasi: draf }).then(function (data) {
        if (!data.ok) throw new Error(data.pesan || "Gagal menyimpan.");
        kodeAdmin = kode;
        konfigurasi = data.konfigurasi || draf;
        terapkanKonfigurasi();
        pesan.textContent = "Berhasil tersimpan. Portal langsung memakai data baru.";
      }).catch(function (err) {
        pesan.textContent = "Gagal menyimpan: " + (err.message || "backend tidak terjangkau.");
      }).then(function () { simpan.disabled = false; });
    });
  }

  terapkanKonfigurasi();
  ambilKonfigurasi();
})();
