/* ============================================================
   DAFTAR TUGAS PER ROMBONGAN BELAJAR
   File ini tempat guru menulis tugas untuk siswa, dipisah
   per rombongan belajar: 7A, 7B, 7C, 8A, 8B, 8C, 9A, 9B.
   Setelah diubah di GitHub lalu commit, portal live otomatis
   ikut berubah dan siswa bisa melihat tugas kelasnya dari
   portal.

   CARA MENAMBAH TUGAS:
   Tulis satu blok tugas di dalam kurung siku rombelnya,
   contoh formatnya seperti ini (contoh ini hanya di dalam
   komentar, tidak tampil di portal):

     {
       judul: "Judul tugasnya",
       keterangan: "Penjelasan tugas untuk siswa.",
       tenggat: "Jumat, 19 Desember 2026",
       tautan: "https://alamat-tautan-tugasnya"
     },

   Isian tiap tugas:
   - judul      : nama tugasnya, wajib diisi.
   - keterangan : penjelasan tugasnya, boleh dikosongkan
                  dengan menulis "".
   - tenggat    : batas waktu pengumpulan, teks bebas,
                  boleh dikosongkan dengan menulis "".
   - tautan     : alamat tautan bahan tugas atau tempat
                  mengumpulkan, boleh dikosongkan dengan
                  menulis "". Bila diisi, muncul tombol
                  Buka Tautan pada kartu tugasnya.

   CARA MENGUBAH TUGAS:
   Ubah saja isi di dalam tanda petiknya, jangan menghapus
   tanda koma dan kurungnya.

   CARA MENGHAPUS TUGAS:
   Hapus satu blok tugasnya dari tanda { sampai tanda },
   termasuk koma di belakangnya.

   Satu rombel boleh berisi banyak tugas. Tulis blok tugas
   berikutnya di bawah blok sebelumnya. Tugas yang ditulis
   di satu rombel hanya tampil untuk rombel itu. Selama
   kurung siku rombelnya kosong seperti sekarang, portal
   menampilkan pesan bahwa belum ada tugas untuk rombel itu.
   ============================================================ */
var DAFTAR_TUGAS = {
  "7A": [
    /* tugas kelas 7A ditulis di sini */
  ],
  "7B": [
    /* tugas kelas 7B ditulis di sini */
  ],
  "7C": [
    /* tugas kelas 7C ditulis di sini */
  ],
  "8A": [
    /* tugas kelas 8A ditulis di sini */
  ],
  "8B": [
    /* tugas kelas 8B ditulis di sini */
  ],
  "8C": [
    /* tugas kelas 8C ditulis di sini */
  ],
  "9A": [
    /* tugas kelas 9A ditulis di sini */
  ],
  "9B": [
    /* tugas kelas 9B ditulis di sini */
  ]
};
