**PERANCANGAN APLIKASI MANAJEMEN KEUANGAN DAN PENCEGAHAN BELANJA
IMPLUSIF**

<img src="media/image1.png" style="width:2.75591in;height:2.75591in" />

**UNIVERSITAS TEKNOKRAT INDONESIA**

**FAKULTAS TEKNIK DAN ILMU KOMPUTER**

**2026**

# **Abstrak**

Belanja impulsif yang dipicu rasa takut ketinggalan (*fear of missing
out*/FOMO), banjir diskon, dan kemudahan layanan PayLater menjadi
masalah keuangan yang semakin dekat dengan Generasi Z. Aplikasi pencatat
keuangan yang ada umumnya bersifat pasif karena baru bekerja setelah
uang keluar. Proposal ini merancang PausePay, aplikasi manajemen
keuangan yang berfungsi sebagai rem darurat belanja impulsif sekaligus
pengontrol PayLater melalui pendekatan psikologi perilaku. Perancangan
mengikuti metode *Design Thinking* yang mencakup tahap *empathize*,
*define*, *ideate*, *prototype*, dan *test*, didukung studi literatur,
survei, wawancara pengguna, serta evaluasi *usability*. Solusi yang
dihasilkan terdiri atas empat modul, yaitu Dashboard Utama, Cooling-Off
Vault, PayLater Hub, dan Habit & Reward Room. Fitur unggulannya meliputi
timer jeda 15 menit, kalkulator konversi harga ke jam kerja, kalender
jatuh tempo tagihan, serta maskot interaktif yang bereaksi terhadap
kondisi dompet pengguna. Antarmuka dirancang bersih dengan warna segar
agar tidak terkesan kaku dan menakutkan seperti aplikasi bank
tradisional. PausePay diharapkan membantu pengguna menunda keputusan
membeli, menghindari denda keterlambatan, dan membangun kebiasaan
finansial yang sehat.

# **BAB I** 

**PENDAHULUAN**

## **Latar Belakang**

> Perkembangan ekonomi digital dalam beberapa tahun terakhir membuat
> aktivitas belanja menjadi semakin mudah dan cepat. Pengguna cukup
> membuka aplikasi *e-commerce*, memilih barang, lalu menyelesaikan
> pembayaran hanya dalam hitungan detik. Kemudahan ini semakin besar
> dengan hadirnya layanan *PayLater* yang memungkinkan pembelian
> dilakukan tanpa memotong saldo pada saat itu juga. Di satu sisi
> layanan tersebut memberi fleksibilitas, tetapi di sisi lain ia
> menghilangkan hambatan yang sebelumnya membantu orang berpikir ulang
> sebelum membelanjakan uang.
>
> Kelompok yang paling dekat dengan kondisi ini adalah Generasi Z.
> Sebagai *digital native*, mereka terus terpapar konten media sosial,
> ulasan produk, promo tanggal kembar, *flash sale*, hingga *live
> shopping* yang memicu rasa takut ketinggalan atau *fear of missing
> out* (FOMO). Dalam situasi tersebut keputusan membeli sering diambil
> secara emosional, bukan berdasarkan kebutuhan. Kahneman (2011)
> menjelaskan bahwa manusia cenderung mengandalkan cara berpikir yang
> cepat dan intuitif ketika menghadapi rangsangan yang menarik,
> sedangkan pertimbangan rasional membutuhkan waktu dan usaha. Prelec
> dan Loewenstein (1998) juga membahas bagaimana cara pembayaran
> memengaruhi "rasa sakit membayar" (*pain of paying*); pembayaran yang
> dipisahkan dari saat konsumsi, seperti kredit, terasa lebih ringan
> dibandingkan pembayaran tunai.
>
> Dampaknya dapat dirasakan langsung oleh pengguna. Pembelian yang tidak
> direncanakan menggerus anggaran bulanan, sementara tagihan PayLater
> yang tersebar di beberapa platform dengan tanggal jatuh tempo berbeda
> mudah terlewat dan berujung pada denda atau biaya tambahan. Jika
> terjadi berulang, kondisi ini dapat menimbulkan tekanan finansial dan
> kebiasaan berutang konsumtif sejak usia muda.
>
> Solusi yang tersedia saat ini belum sepenuhnya menjawab masalah
> tersebut. Sebagian besar aplikasi pencatat keuangan bersifat
> retrospektif, yaitu baru berperan setelah uang keluar dan menuntut
> pengguna rajin mencatat secara manual. Aplikasi perbankan umumnya
> menampilkan antarmuka yang kaku dan penuh angka sehingga kurang
> menarik bagi pengguna muda, sedangkan pengelolaan PayLater masih
> terpisah di setiap platform. Belum banyak solusi yang hadir pada momen
> paling kritis, yakni sesaat sebelum keputusan membeli diambil.
>
> Berdasarkan kondisi tersebut, diusulkan PausePay, yaitu aplikasi
> manajemen keuangan yang berperan sebagai rem darurat belanja impulsif
> sekaligus pengontrol PayLater. Pendekatan psikologi perilaku
> diterjemahkan ke dalam pengalaman antarmuka yang empatik, visual, dan
> menyenangkan, bukan yang menggurui, sehingga relevan dengan masalah
> emosional yang dihadapi Generasi Z.

## **Tujuan**

> Perancangan PausePay bertujuan untuk:

1.  Merancang antarmuka aplikasi yang menyelesaikan masalah belanja
    impulsif akibat FOMO dan diskon dengan menghadirkan intervensi tepat
    pada momen sebelum pembelian.

2.  Merancang fitur Cooling-Off Vault yang memuat input barang,
    kalkulator konversi harga ke jam kerja, dan timer jeda 15 menit.

3.  Merancang PayLater Hub yang merekap tagihan lintas platform dan
    mengingatkan tanggal jatuh tempo agar pengguna terhindar dari denda.

4.  Menerapkan *micro-interaction* dan *empathy design* agar proses jeda
    terasa suportif, bukan menghakimi.

5.  Membangun motivasi berkelanjutan melalui gamifikasi berupa maskot
    yang bereaksi terhadap kondisi dompet, pencapaian harian, dan poin
    hemat.

6.  Menghasilkan hierarki visual dan estetika yang bersih, segar, serta
    tidak menakutkan sehingga nyaman digunakan Generasi Z.

7.  Mengevaluasi prototipe melalui pengujian *usability* untuk
    memastikan alur mudah dipahami dan dapat digunakan.

## **Manfaat**

- **Bagi pengguna:** membantu menahan keputusan membeli yang bersifat
  emosional, memahami harga barang dalam satuan jam kerja, memantau
  seluruh tagihan PayLater di satu tempat, serta membangun kebiasaan
  hemat melalui pencapaian dan poin.

- **Bagi industri dan masyarakat:** menawarkan model aplikasi keuangan
  yang proaktif dan ramah bagi pengguna muda, mendukung literasi
  keuangan, serta membantu menekan perilaku konsumtif dan risiko
  keterlambatan tagihan.

- **Bagi pengembangan ilmu desain UI/UX:** menjadi contoh penerapan
  psikologi perilaku, *nudge*, dan gamifikasi (Thaler & Sunstein, 2008;
  Deterding dkk., 2011) pada desain antarmuka keuangan yang dapat
  dijadikan rujukan untuk riset dan pengembangan berikutnya.

## **Metodologi Riset dan Desain**

> Perancangan PausePay mengikuti pendekatan *Design Thinking* (Brown,
> 2009) yang dijabarkan ke dalam lima tahap yang lazim digunakan, yaitu
> *empathize*, *define*, *ideate*, *prototype*, dan *test*. Pendekatan
> ini dipilih karena menempatkan pemahaman terhadap emosi dan kebutuhan
> pengguna sebagai titik awal perancangan, sejalan dengan fokus PausePay
> pada perilaku belanja impulsif. Ringkasan tahapan disajikan pada Tabel
> 1.

**Tabel 1.** Tahapan metodologi riset dan desain

| **Tahap**   | **Aktivitas**                                                                                                                                                            | **Keluaran**                                 |
|-------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------|
| *Empathize* | Studi literatur tentang psikologi perilaku belanja dan PayLater, analisis aplikasi sejenis, survei kuesioner, dan wawancara semi-terstruktur dengan pengguna Generasi Z. | Temuan riset dan daftar *pain points*        |
| *Define*    | Sintesis temuan menggunakan *affinity diagram*, penyusunan persona dan *user journey*, serta perumusan pernyataan masalah *How Might We*.                                | Persona, *journey map*, *problem statement*  |
| *Ideate*    | *Brainstorming* fitur, penentuan prioritas fitur, serta penyusunan sitemap dan *user flow*.                                                                              | Sitemap, *user flow*, daftar fitur prioritas |
| *Prototype* | Pembuatan *wireframe*, panduan gaya (*design system*), *mockup high-fidelity*, dan prototipe interaktif dengan *micro-interaction*.                                      | *Wireframe*, *mockup*, prototipe interaktif  |
| *Test*      | Uji *usability* berbasis tugas dengan teknik *think aloud*, pengukuran *System Usability Scale* (Brooke, 1996), dan iterasi desain.                                      | Laporan evaluasi dan revisi desain           |

> Pada tahap riset, survei dan wawancara diarahkan untuk menggali
> frekuensi belanja daring, pemicu pembelian impulsif, kebiasaan
> menggunakan PayLater, serta pengalaman keterlambatan membayar tagihan.
> Evaluasi desain mengacu pada heuristik *usability* Nielsen (1994)
> serta pedoman aksesibilitas WCAG 2.1 (W3C, 2018), terutama untuk
> kontras warna dan keterbacaan teks.

# **BAB II** 

**ANALISIS DESAIN DAN RANCANGAN PENGEMBANGAN**

## **Analisis Permasalahan dan Kebutuhan Pengguna** 

> Analisis permasalahan difokuskan pada perilaku emosional pengguna
> Generasi Z ketika berbelanja secara daring. Hasil kajian literatur dan
> analisis perilaku pengguna dirangkum menjadi *pain points* dan
> kebutuhan pada Tabel 2.

**Tabel 2.** Pain points dan kebutuhan pengguna

| **No** | ***Pain point***                               | **Pemicu**                                                 | **Kebutuhan pengguna**                               |
|--------|------------------------------------------------|------------------------------------------------------------|------------------------------------------------------|
| 1      | Membeli barang karena FOMO dan diskon terbatas | Hitung mundur promo, *flash sale*, dan konten media sosial | Jeda untuk menenangkan emosi sebelum membeli         |
| 2      | Sulit membayangkan harga sebenarnya            | Harga tampil sebagai angka tanpa konteks penghasilan       | Ukuran yang konkret, misalnya jam kerja              |
| 3      | Pembayaran PayLater terasa ringan              | Pembayaran ditunda atau dicicil                            | Gambaran dampak terhadap limit dan tagihan mendatang |
| 4      | Tagihan tersebar dan mudah terlewat            | Banyak platform dengan tanggal jatuh tempo berbeda         | Rekap terpusat dan pengingat jatuh tempo             |
| 5      | Mencatat keuangan terasa membosankan           | Pencatatan manual dan tampilan kaku                        | Antarmuka ringan, visual, dan memberi umpan balik    |
| 6      | Merasa dihakimi setelah belanja                | Aplikasi keuangan cenderung menggurui                      | Pendekatan empatik yang mendukung                    |
| 7      | Sulit konsisten berhemat                       | Hasil menahan diri tidak terasa nyata                      | Penghargaan atas keberhasilan menahan diri           |

> Secara umum, pengguna muda lebih responsif terhadap visual, animasi,
> umpan balik instan, dan bahasa yang santai, serta mudah meninggalkan
> aplikasi yang terasa rumit atau menakutkan. Dari analisis tersebut
> dirumuskan tiga kebutuhan utama, yaitu (1) intervensi yang hadir tepat
> pada momen keputusan membeli, (2) pemahaman konkret mengenai dampak
> finansial dari sebuah pembelian, dan (3) motivasi berkelanjutan tanpa
> menimbulkan rasa bersalah.

## **Konsep Solusi dan Desain Produk**

> PausePay adalah aplikasi manajemen keuangan yang berfungsi sebagai rem
> darurat belanja impulsif dan pengontrol PayLater. Berbeda dengan
> aplikasi pencatat keuangan biasa, PausePay tidak hanya mencatat
> pengeluaran, tetapi hadir pada momen pengambilan keputusan melalui
> pendekatan psikologi perilaku. Nama PausePay menggambarkan gagasan
> utamanya, yaitu *jeda sebelum bayar*. Aplikasi tidak melarang pengguna
> membeli; aplikasi memberi ruang agar keputusan diambil secara sadar,
> sejalan dengan konsep *nudge* (Thaler & Sunstein, 2008).
>
> Konsep tersebut diwujudkan dalam empat modul utama. Struktur aplikasi
> ditunjukkan pada Gambar 1 dan fitur setiap modul dirinci pada Tabel 3.

<img src="media/image2.png" style="width:5.70866in;height:3.75034in"
alt="sitemap.png" />

**Gambar 1.** Sitemap aplikasi PausePay

**Tabel 3.** Modul dan fitur inti PausePay

| **Modul**                       | **Fitur inti**                                                                                                                          | **Peran dalam solusi**                                                                          |
|---------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------|
| Dashboard Utama                 | Ringkasan saldo aman dan sisa limit PayLater; grafik emosi pengeluaran bulanan; widget status kesehatan keuangan dan maskot interaktif. | Memberi gambaran kondisi keuangan secara sekilas dan membantu pengguna mengenali pola emosinya. |
| Cooling-Off Vault (fitur utama) | Input barang (link produk atau foto); kalkulator konversi harga ke jam kerja; timer hitung mundur 15 menit sebelum tombol beli aktif.   | Menjadi rem darurat pada momen keputusan membeli.                                               |
| PayLater Hub                    | Rekapitulasi tagihan dari berbagai platform PayLater; kalender pengingat tanggal jatuh tempo.                                           | Mencegah denda dan menjaga kesadaran pengguna terhadap kewajibannya.                            |
| Habit & Reward Room             | Pencapaian harian saat berhasil menahan diri; penukaran poin hemat menjadi voucer investasi mini.                                       | Membangun kebiasaan melalui motivasi positif.                                                   |

> Nilai unik PausePay dibandingkan solusi yang sudah ada adalah sebagai
> berikut.

- **Intervensi proaktif:** bekerja sebelum pembelian terjadi, bukan
  setelahnya.

- **Konversi jam kerja:** harga barang diterjemahkan ke dalam jam kerja
  berdasarkan penghasilan per jam yang diatur pengguna, sehingga nilai
  uang lebih terasa.

- **Empathy design dan micro-interaction:** timer jeda dan animasi
  visual dampak keuangan membuat proses menunda terasa menenangkan,
  bukan menakutkan.

- **Maskot yang bereaksi:** ekspresi maskot berubah sesuai kondisi
  dompet, misalnya tenang saat saldo aman dan waspada saat limit
  menipis, sebagai elemen gamifikasi.

- **Visual segar dan terstruktur:** kombinasi warna cerah dan hierarki
  visual yang jelas menghindari kesan kaku seperti aplikasi bank
  tradisional.

## **Analisis Desain Produk** 

### **Target User**

> Target utama PausePay adalah Generasi Z di Indonesia berusia sekitar
> 18 sampai 27 tahun, terutama mahasiswa, *fresh graduate*, dan pekerja
> di awal karier, dengan profil sebagai berikut.

- **Demografis:** berpenghasilan atau memiliki uang saku yang terbatas
  > dan belum stabil.

- **Perilaku:** aktif di media sosial, rutin berbelanja daring,
  > menggunakan dompet digital dan PayLater, serta mudah terpengaruh
  > promo dan tren.

- **Kebutuhan:** dibantu mengendalikan pengeluaran tanpa merasa
  > dihakimi, memantau tagihan, dan memahami dampak sebuah pembelian.

- **Tujuan:** memiliki dana aman, terhindar dari denda, dan mulai
  > menabung atau berinvestasi dalam jumlah kecil.

> Sebagai gambaran, persona ilustratif "Nadia" (21 tahun, mahasiswa
> semester akhir dengan pekerjaan paruh waktu) sering tergoda promo saat
> *flash sale*, memakai dua layanan PayLater, dan pernah terlambat
> membayar tagihan karena lupa tanggal jatuh tempo. Ia membutuhkan
> pengingat yang ramah dan alasan konkret untuk menunda pembelian.
> Persona ini akan divalidasi dan disempurnakan melalui riset pengguna.

### **Batasan Produk** 

> Ruang lingkup dan batasan perancangan PausePay adalah sebagai berikut.

- Produk dirancang untuk perangkat seluler (*mobile*) dengan antarmuka
  > berbahasa Indonesia.

- Segmentasi pengguna difokuskan pada Generasi Z dengan kebutuhan
  > keuangan pribadi, bukan pengelolaan keuangan bisnis.

- Pada tahap prototipe, data saldo, limit, dan tagihan PayLater berupa
  > data simulasi atau input manual, belum terhubung langsung dengan
  > layanan pihak ketiga.

- Jeda pada Cooling-Off Vault bersifat komitmen diri (*self-commitment*)
  > dan tidak memblokir transaksi di aplikasi belanja lain.

- Voucer investasi mini pada Habit & Reward Room berupa simulasi konsep,
  > dan PausePay tidak menggantikan layanan bank atau penasihat
  > keuangan.

### **Teknologi atau Tools Pendukung**

> Tools dan teknologi yang digunakan dalam perancangan dan pengembangan
> lanjutan dirangkum pada Tabel 4.

**Tabel 4.** Tools dan teknologi pendukung

| **Kategori**            | **Tools**                                    | **Fungsi**                                                             |
|-------------------------|----------------------------------------------|------------------------------------------------------------------------|
| Desain UI               | Figma                                        | *Wireframe*, *mockup*, *design system*, dan komponen *auto-layout*     |
| Prototyping dan animasi | Figma Prototype (*Smart Animate*), Lottie    | Prototipe interaktif serta animasi timer, dampak finansial, dan maskot |
| Riset dan kolaborasi    | Google Forms, FigJam                         | Survei, *affinity diagram*, sitemap, dan *user flow*                   |
| Evaluasi                | Uji *usability*, SUS, pemeriksa kontras WCAG | Mengukur kemudahan penggunaan dan aksesibilitas                        |
| Pengembangan lanjutan   | Flutter (alternatif: React Native)           | Implementasi dengan arsitektur *feature-first* (Lampiran 1)            |

## **Skenario Penggunaan Produk**

> Navigasi utama PausePay terdiri atas empat menu sesuai sitemap pada
> Gambar 1. Skenario utama berikut menggambarkan alur penggunaan fitur
> Cooling-Off Vault sebagaimana ditunjukkan pada Gambar 2.

<img src="media/image3.png" style="width:5.70866in;height:3.62144in"
alt="flow.png" />

**Gambar 2.** Alur pengguna (*user flow*) pada Cooling-Off Vault

1.  Pengguna melihat barang diskon di aplikasi belanja, lalu membuka
    Cooling-Off Vault dari menu navigasi.

2.  Pengguna memasukkan tautan produk atau mengunggah foto, kemudian
    mengisi harga barang.

3.  Kalkulator menampilkan harga dalam jam kerja, misalnya "barang ini
    setara 12 jam kerja kamu", berdasarkan penghasilan per jam yang
    diatur pengguna.

4.  Animasi visual dampak keuangan memperlihatkan perubahan saldo aman
    dan sisa limit PayLater jika barang dibeli.

5.  Timer hitung mundur 15 menit berjalan dengan animasi yang
    menenangkan, maskot memberi dorongan singkat, dan tombol beli belum
    aktif.

6.  Setelah timer selesai, pengguna memilih membatalkan atau menyimpan
    barang ke *wishlist*, atau tetap melanjutkan pembelian.

7.  Jika membatalkan, pengguna memperoleh poin hemat dan maskot bereaksi
    senang. Jika tetap membeli, pengeluaran dicatat bersama label emosi
    tanpa penghakiman.

8.  Data tersebut masuk ke Dashboard sebagai grafik emosi pengeluaran
    dan status kesehatan keuangan.

> Pada modul lain, alur penggunaan berjalan sebagai berikut. **Dashboard
> Utama** menjadi layar awal yang menampilkan saldo aman, sisa limit
> PayLater, grafik emosi bulanan, dan maskot yang ekspresinya mengikuti
> status kesehatan keuangan. **PayLater Hub** merekap tagihan dari
> berbagai platform dalam satu daftar dan menampilkannya pada kalender
> dengan pengingat sebelum jatuh tempo. **Habit & Reward Room**
> menampilkan pencapaian harian ketika pengguna berhasil menahan diri,
> lalu memungkinkan poin hemat ditukar menjadi voucer investasi mini.
> Wireframe dan *mockup* layar dilampirkan pada bagian Lampiran.

## **Rencana Pengembangan Desain**

- **Jangka pendek:** menyelesaikan *mockup high-fidelity* dan prototipe
  interaktif seluruh modul, melakukan uji *usability* dengan pengguna
  Generasi Z, serta menyempurnakan aksesibilitas seperti kontras warna,
  ukuran teks, dan opsi mengurangi animasi.

- **Jangka menengah:** mengembangkan *minimum viable product*
  menggunakan Flutter dengan struktur *clean architecture* berbasis
  *feature-first* (Lampiran 1) untuk modul dashboard, cooling_off, dan
  paylater_tracker, kemudian menambahkan modul Habit & Reward Room
  sebagai fitur tersendiri.

- **Jangka panjang:** menghadirkan fitur berbagi tautan produk langsung
  dari aplikasi belanja ke PausePay, *insight* berdasarkan pola emosi
  pengeluaran, tantangan hemat bersama teman, serta kerja sama dengan
  penyedia produk investasi mini yang berizin.

> Dengan rencana tersebut, PausePay memiliki jalur pengembangan yang
> jelas dari prototipe desain menuju produk yang dapat digunakan secara
> nyata.

# **BAB III** 

**KESIMPULAN**

Belanja impulsif yang dipicu FOMO dan diskon, ditambah kemudahan
PayLater, menjadi masalah emosional dan finansial yang nyata bagi
Generasi Z, sementara aplikasi keuangan yang ada belum hadir pada momen
keputusan membeli. Proposal ini menjawab masalah tersebut melalui
PausePay, aplikasi yang berperan sebagai rem darurat belanja impulsif
dan pengontrol PayLater berbasis psikologi perilaku.

Solusi yang dirancang terdiri atas Dashboard Utama, Cooling-Off Vault,
PayLater Hub, dan Habit & Reward Room, dengan fitur unggulan berupa
timer jeda 15 menit, kalkulator jam kerja, rekap tagihan dan kalender
jatuh tempo, serta maskot interaktif. Melalui *micro-interaction*,
*empathy design*, hierarki visual yang bersih, dan gamifikasi, PausePay
diharapkan membantu pengguna menunda keputusan membeli, menghindari
denda, dan membangun kebiasaan finansial yang sehat, sekaligus menjadi
referensi penerapan desain UI/UX berbasis perilaku pada aplikasi
keuangan.

# **DAFTAR PUSTAKA**

Brooke, J. (1996). SUS: A "quick and dirty" usability scale. Dalam P. W.
Jordan, B. Thomas, B. A. Weerdmeester, & I. L. McClelland (Eds.),
*Usability Evaluation in Industry* (hlm. 189–194). London: Taylor &
Francis.

Brown, T. (2009). *Change by Design: How Design Thinking Transforms
Organizations and Inspires Innovation*. New York: HarperBusiness.

Deterding, S., Dixon, D., Khaled, R., & Nacke, L. (2011). From game
design elements to gamefulness: Defining "gamification". *Proceedings of
the 15th International Academic MindTrek Conference* (hlm. 9–15). New
York: ACM.

Kahneman, D. (2011). *Thinking, Fast and Slow*. New York: Farrar, Straus
and Giroux.

Martin, R. C. (2017). *Clean Architecture: A Craftsman's Guide to
Software Structure and Design*. Boston: Prentice Hall.

Nielsen, J. (1994). *Usability Engineering*. San Francisco: Morgan
Kaufmann.

Prelec, D., & Loewenstein, G. (1998). The red and the black: Mental
accounting of savings and debt. *Marketing Science*, 17(1), 4–28.

Thaler, R. H., & Sunstein, C. R. (2008). *Nudge: Improving Decisions
About Health, Wealth, and Happiness*. New Haven: Yale University Press.

W3C. (2018). *Web Content Accessibility Guidelines (WCAG) 2.1*.
https://www.w3.org/TR/WCAG21/

# **LAMPIRAN**

**Lampiran 1. Struktur Kodingan Aplikasi (Clean Architecture /
Feature-First)**

Struktur folder berikut disiapkan agar mudah dibaca dan siap
dikembangkan menggunakan Flutter atau React Native. Setiap fitur
dipisahkan menjadi tiga lapisan: *data* (model dan layanan API),
*domain* (aturan bisnis), dan *presentation* (tampilan UI).

> lib/
>
> ├── core/
>
> │ ├── constants/ \# Warna tema, ukuran font, dan aset gambar
>
> │ ├── network/ \# Konfigurasi koneksi API dan interceptor
>
> │ └── utils/ \# Helper fungsi (kalkulator jam kerja, format rupiah)
>
> │
>
> ├── features/
>
> │ ├── dashboard/
>
> │ │ ├── data/ \# Model data pengeluaran & API service
>
> │ │ ├── domain/ \# Aturan bisnis & logic saldo aman
>
> │ │ └── presentation/# Tampilan UI dashboard & widget grafik
>
> │ │
>
> │ ├── cooling_off/
>
> │ │ ├── data/ \# Model barang impian
>
> │ │ ├── domain/ \# Logic timer & perhitungan nilai jam kerja
>
> │ │ └── presentation/# Layar pop-up cooling off & animasi interaktif
>
> │ │
>
> │ └── paylater_tracker/
>
> │ ├── data/ \# Data tagihan PayLater
>
> │ ├── domain/ \# Logic kalkulasi tanggal jatuh tempo
>
> │ └── presentation/# Layar kalender & rekap tagihan
>
> │
>
> └── main.dart \# Inisialisasi aplikasi & alur navigasi utama

**Lampiran 2. Wireframe dan Mockup Layar**

<img src="media/image4.jpeg" style="width:4.69167in;height:2.55833in" />
