/* ====== EDIT DATA UNDANGAN DI SINI SAJA ======
   Tanda "← CEK" = bagian yang harus Anda samakan dengan data asli Anda. */
const CONFIG = {
  groom: {
    name: "Billy",
    full: "Ertin Brilliyan",
    parents: "Putra dari Bapak Eroh Sahadat dan Ibu Satini\nSumbang Banteran Rt 01/02"
  },
  bride: {
    name: "Febi",
    full: "Febi Dwi Mukminatin",                                  // ← CEK
    parents: "Putri dari Bapak Didit dan Ibu Sri Haryani (Rames)\nKarang Klesem Jl Gunung Tugel Rt 02/07"   // ← CEK
  },
  initials: "B & F",
  weddingDate: "2026-12-26T08:00:00+07:00",   // countdown menuju hari resepsi pertama
  dateText: "26-27 . 12 . 2026",
  events: [
    {
      id: "akad", title: "Akad Nikah",
      note: "Telah melaksanakan akad pada",
      date: "Sabtu, 08 Agustus 2026",
      place: "KUA Karang Klesem, Kec.Purwokerto Selatan",                                // ← CEK
      address: "Jl. Sri Rahayu No.445-446, Windusara, Karangklesem, Kec. Purwokerto Selatan",   // ← CEK
      maps: "https://maps.app.goo.gl/uo1VNS6UAvwLFqsC6?g_st=iw"   // ← CEK
    },
    {
      id: "resepsi", title: "Resepsi Pernikahan",
      date: "Sabtu, 26 Desember 2026\nAhad, 27 Desember 2026",
      place: "Rumah Febi",                            // ← CEK
      address: "Jl. Gunung Tugel, Karangklesem, Kec. Purwokerto Selatan",       // ← CEK
      maps: "https://maps.apple.com/place?coordinate=-7.455636,109.242070&name=Lokasi%20Febi%20Dwi&map=explore"  // ← CEK
    }
  ],
  images: {
    cover: "assets/images/couple.png",
    couple: "assets/images/couple.png",
    closing: "assets/images/couple_ortu.png",
    gallery: [
      "assets/images/gallery-1.jpg", "assets/images/gallery-2.jpg", "assets/images/gallery-3.jpg",
      "assets/images/gallery-4.jpg", "assets/images/gallery-5.jpg", "assets/images/gallery-6.jpg"
    ]
  },
  ayat: {
    arab: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
    terjemah: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antara kamu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.",
    sumber: "QS. Ar-Rum : 21"
  },
  story: [
    { year: "2021", title: "First Meet", text: "Kami bertemu pertama kali di sebuah kajian kampus. Obrolan singkat yang tak disangka menjadi awal segalanya.", photo: "" },
    { year: "2022", title: "Relationship", text: "Setelah saling mengenal, kami memutuskan berkomitmen untuk tumbuh bersama dalam ikhtiar yang baik.", photo: "" },
    { year: "2024", title: "Engagement", text: "Dengan restu kedua keluarga, kami melangkah ke tahap lamaran dalam acara sederhana yang penuh haru.", photo: "" },
    { year: "2026", title: "Forever Together", text: "Dengan izin Allah, kami melangkah ke jenjang pernikahan dan memulai perjalanan baru.", photo: "" }
  ],
  /* logo: taruh PNG di assets/images/bank/ (boleh dikosongkan: logo: "") */
  gifts: [
    { bank: "Bank BCA", logo: "assets/images/bank/bca.png", number: "0462845799", name: "Febi Dwi M" },
    { bank: "Bank BNI", logo: "assets/images/bank/bni.png", number: "0597034325", name: "Didit kristianto" }  // ← CEK
  ],
  giftAddress: "Jl. Gunung Tugel, Karangklesem, Kec. Purwokerto Selatan\n (Febi, +62 857-2728-0525)",   // ← CEK
  dua: "Ya Allah, berkahilah pernikahan kedua mempelai, satukan mereka dalam kebaikan, dan karuniakan keluarga yang sakinah, mawaddah, wa rahmah. Aamiin.",
  supabase: { url: "https://uqojgabsvsnjgwsvbdcg.supabase.co", key: "sb_publishable_J81319MuB6IkSB0V9BIjbw_meXqrtrV" },
  blockedWords: ["judi", "slot", "togel", "casino", "bokep", "porno"],
  music: "assets/music/wedding-song.mp3?v=3",
  musicStart: 30,
};
