/* =========================================================
   SATU-SATUNYA TEMPAT CUSTOM DATA UNDANGAN
   Ganti teks [PLACEHOLDER] dan URL/foto sesuai kebutuhan.
   Tanggal acara gunakan format ISO: YYYY-MM-DDTHH:mm:ss+07:00
   ========================================================= */
/* ---------------------------------------------------------
   RSVP — URL Web App Google Apps Script (berakhiran /exec).
   Kosong = sistem RSVP belum aktif (form menampilkan pesan
   "belum dikonfigurasi" dan TIDAK berpura-pura berhasil).
   Hanya URL publik Web App yang boleh di sini; jangan pernah
   menaruh API key / credential rahasia di file ini.
   --------------------------------------------------------- */
const RSVP_API_URL = "https://script.google.com/macros/s/AKfycbzEbvalcbEJs2jDjkPXYXPzKiG6p52VDUS03IhgqVzldwZYgzwnReZwwGZSb-OoJi68/exec";

window.WEDDING_CONFIG = {
  couple: {
    groom: { nickname: "Abel Tan", fullName: "Muhammad Abel Tan Togar Islami", parents: "Putra dari Bapak Hendra Kusuma & Ibu Leni Marlina", photo: "assets/photos/foto-pria-placeholder.svg", alt: "Foto Abel Tan", instagram: "" },
    bride: { nickname: "Hikmanis", fullName: "Hikmanis Suprian", parents: "Putri dari Bapak Suprian & Ibu Nurlaili", photo: "assets/photos/foto-wanita-placeholder.svg", alt: "Foto Hikmanis", instagram: "" }
  },
  event: {
    dateLabel: "Minggu, 3 Januari 2027",
    dateISO: "2027-01-03T08:00:00+07:00",
    akad: { dateLabel: "Minggu, 3 Januari 2027", time: "Pukul 08.00 WIB", startISO: "2027-01-03T08:00:00+07:00", endISO: "2027-01-03T09:30:00+07:00", venue: "Rumah Bapak Suprian (Acek)", address: "Jalan Sultan Muhammad Mansyur Lr. Sungai Itam No. 1266 RT. 015 RW. 005 Kel. Bukit Lama Kec. Ilir Barat I Kota Palembang" },
    reception: { dateLabel: "Minggu, 3 Januari 2027", time: "Pukul 10.00 WIB", startISO: "2027-01-03T10:00:00+07:00", endISO: "2027-01-03T13:00:00+07:00", venue: "Rumah Bapak Suprian (Acek)", address: "Jalan Sultan Muhammad Mansyur Lr. Sungai Itam No. 1266 RT. 015 RW. 005 Kel. Bukit Lama Kec. Ilir Barat I Kota Palembang" },
    locationName: "Kalawashnclean",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kalawashnclean",
    mapsEmbedUrl: "https://www.google.com/maps?q=Kalawashnclean&output=embed"
  },
  copy: {
    title: "Undangan Pernikahan Abel Tan & Hikmanis",
    hashtag: "#ABELongToHikmanis",
    description: "Dengan penuh kebahagiaan, kami mengundang Anda untuk hadir di hari istimewa kami.",
    opening: "Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan pernikahan kami.",
    quote: "Seperti halnya sebuah Bahtera, ia pasti memiliki tujuan dan tempat untuk berlabuh",
    quoteSource: "",
    closing: "Jika undangan digital ini tiba di layar ponselmu, terima kasih telah meluangkan waktu untuk membacanya, dan untuk semua pertanyaan perihal “Kapan? Kapan? dan Kapan?” semoga ini menjadi jawabannya.",
    thankYou: "Sekali lagi, terima kasih untuk semua doa-doa baik yang menyertai dalam perjalanan ini.\nSemoga segala hal baik selalu mengiringi kita.\n\nSalam terhangat yang selalu berbahagia,",
    signature: "Hikmanis Suprian & Abel Tan"
  },
  story: {
    enabled: true,
    moments: [
      { date: "", title: "Awal", text: "Jika semuanya diceritakan mungkin akan terlalu panjang. Semoga kamu berkenan membacanya.\n\nAwal cerita ini bermula di suatu tempat di pinggiran kota yang memiliki ceritanya tersendiri untuk kami berdua. Kami dipertemukan di satu Sekolah Menengah Atas yang sama. Bukan hanya itu, kami berdua juga ada dalam satu kelas yang sama. Seperti halnya awal pertemuan, selalu diawali dengan saling melihat satu sama lain dan saling melempar senyum, namun segan untuk bertegur sapa.", illustration: "assets/illustrations/tint/14_awal_senyum.webp" },
      { date: "", title: "20", text: "20 adalah angka di mana kami berdua merayakan hal-hal kecil di dalam hidup. Merayakan sedikit demi sedikit kehidupan di sela-sela kemungkinan. Entah 20 keberapa sudah kami lewati, namun yang selalu ada di ingatan kala itu, 20 adalah angka kami memulai menuliskan cerita dalam perjalanan ini.\n\nBukan hanya itu, lagu [[Jangan Cintai Aku Apa Adanya|https://www.youtube.com/watch?v=FbR03ErNy6A]] milik Tulus juga jadi salah satu lagu yang selalu terputar saat 20 itu tiba, walaupun kami berdua juga memiliki lagu andalan kami masing-masing. Sebab, kami tidak terlalu paham dengan Teh Hijau.", illustration: "assets/illustrations/tint/15_angka_20.webp" },
      { date: "", title: "Kapital yang Menemui Titik", text: "Setiap awal kalimat selalu diawali dengan huruf kapital yang menemui titik, untuk tempat berhenti. Begitu juga dengan perjalanan ini. Kami tidak membayangkan bagaimana kami bisa sampai pada titik ini, semua berjalan selaras dengan semestinya.\n\nMungkin ada beberapa hal dalam hidup yang kadang tidak sesuai, namun bagi kami itulah yang membuat kami berdua menjadi sesuai, sebab ketidaksempurnaan itulah yang menyempurnakan. Pada hari yang sudah ditentukan, kami memutuskan akan mengucap janji kepada-Nya untuk menjadi sepasang yang senantiasa dipenuhi rasa cinta, rasa kasih, rasa sayang, berkah, dan ridho-Nya.", illustration: "assets/illustrations/tint/16_kapital_titik.webp" }
    ]
  },
  gallery: [
    { src: "assets/photos/prewed-1.webp", alt: "Foto prewedding 1", pos: "50% 28%" },
    { src: "assets/photos/prewed-2.webp", alt: "Foto prewedding 2", pos: "58% 30%" },
    { src: "assets/photos/prewed-3.webp", alt: "Foto prewedding 3", pos: "45% 40%" }
  ],
  gifts: {
    enabled: true,
    accounts: [
      { bank: "Bank Mandiri", number: "1130012310078", holder: "Hikmanis Suprian" },
      { bank: "Bank BRI", number: "220501008112506", holder: "M Abel Tan Togar Islami" }
    ],
    shippingAddress: "Alamat pengiriman hadiah: Jalan Sultan Muhammad Mansyur Lr. Sungai Itam No. 1266 RT. 015 RW. 005 Kel. Bukit Lama Kec. Ilir Barat I Kota Palembang"
  },
  music: { enabled: true, url: "assets/music/musik-undangan.mp3" },
  backend: {
    /* Jumlah ucapan yang tampil per halaman. URL endpoint ada di RSVP_API_URL (atas file). */
    pageSize: 4
  },
  theme: { ink: "#6B1E27", green: "#2F4A38", accent: "#E8892B", paper: "#E5E6D6", text: "#4A3A38" },
  sections: { story: true, gallery: true, rsvp: true, wishes: true, gifts: true, bottomNav: true, qr: false },
  effects: { boilingLine: true, flowerGrowth: true, parallax: true, petals: true, handwriting: true, easterEgg: true, autoDisableOnLowPower: true },
  seo: { ogImage: "assets/og/og-preview.png", siteUrl: "https://abelongtohikmanis.web.id" }
};
