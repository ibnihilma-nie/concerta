// Jadwal pilihan. Tanggal menggunakan waktu lokal tempat acara.
// [ID tur, MM-DD, kota, negara/wilayah, venue, jam lokal bila ada]
const tours = {
  sk: ['Stray Kids', 'RUN IT', 0, 'https://www.livenation.com/artist/K8vZ9179Vpf/stray-kids-events'],
  ae: ['aespa', 'SYNK : COMPLæXITY', 1, 'https://www.livenation.com/artist/K8vZ917QQn7/aespa-events'],
  ex: ['EXO-KASE', 'Silent City', 2, 'https://weverse.io/exo/notice/41161'],
  kt: ['KATSEYE', 'The Wildworld Tour', 3, 'https://www.ticketmaster.com/katseye-tickets/artist/3259344'],
  bb: ['BIGBANG', '2027 World Tour', 4, 'https://www.ticketmaster.com/bigbang-tickets/artist/4624626'],
  ty: ['TAEYEON', 'F.L.Y.', 5, 'https://weverse.io/girlsgeneration/notice/41090'],
  ta: ['TAEYEON', 'F.L.Y.', 5, 'https://weverse.io/taeyeon/notice/41617'],
  en: ['ENHYPEN', 'Blood Saga', 0, 'https://weverse.io/enhypen/notice/35099'],
  bt: ['BTS', 'ARIRANG', 2, 'https://www.livenation.com/artist/K8vZ917KpXV/bts-events']
};
const shows = [
  ['ex','01-30','Jakarta','Indonesia','Beach City International Stadium, Ancol','19.00'],
  ['ae','01-16','London','Inggris','The O2'],
  ['sk','01-16','Bangkok','Thailand','Impact Arena, Muang Thong Thani'],
  ['ty','01-15','Seoul','Korea Selatan','KSPO Dome','19.00'],
  ['bt','02-20','Sydney','Australia','Accor Stadium'],
  ['kt','01-29','Pasay','Filipina','SM Mall of Asia Arena','20.00'],
  ['en','02-19','Osaka','Jepang','Kyocera Dome Osaka','18.00'],
  ['bb','03-13','Inglewood','Amerika Serikat','SoFi Stadium','19.00'],
  ['ae','01-14','Manchester','Inggris','AO Arena'],
  ['ty','01-16','Seoul','Korea Selatan','KSPO Dome','17.00'],
  ['ty','01-17','Seoul','Korea Selatan','KSPO Dome','17.00'],
  ['sk','01-17','Bangkok','Thailand','Impact Arena, Muang Thong Thani'],
  ['ae','01-19','Amsterdam','Belanda','Ziggo Dome'],
  ['ae','01-22','Stockholm','Swedia','Avicii Arena'],
  ['ae','01-24','Kopenhagen','Denmark','Royal Arena'],
  ['ae','01-26','Berlin','Jerman','Uber Arena'],
  ['ae','01-29','Milan','Italia','Unipol Dome'],
  ['kt','01-30','Pasay','Filipina','SM Mall of Asia Arena','20.00'],
  ['ae','01-31','Barcelona','Spanyol','Palau Sant Jordi'],
  ['ae','02-02','Paris','Prancis','Accor Arena'],
  ['en','02-06','Fukuoka','Jepang','Mizuho PayPay Dome','17.00'],
  ['en','02-07','Fukuoka','Jepang','Mizuho PayPay Dome','16.00'],
  ['kt','02-07','Cebu City','Filipina','SM Seaside Cebu Arena','19.00'],
  ['bt','02-10','Melbourne','Australia','Marvel Stadium'],
  ['bt','02-12','Melbourne','Australia','Marvel Stadium'],
  ['bt','02-13','Melbourne','Australia','Marvel Stadium'],
  ['en','02-20','Osaka','Jepang','Kyocera Dome Osaka','16.00'],
  ['bb','02-20','Parañaque','Filipina','SMDC Festival Grounds','19.00'],
  ['bt','02-21','Sydney','Australia','Accor Stadium'],
  ['ta','02-27','Bangkok','Thailand','Impact Arena','18.00'],
  ['bt','03-04','Hong Kong','Hong Kong','Kai Tak Stadium'],
  ['bt','03-06','Hong Kong','Hong Kong','Kai Tak Stadium'],
  ['sk','03-06','Singapura','Singapura','Singapore Indoor Stadium'],
  ['sk','03-07','Singapura','Singapura','Singapore Indoor Stadium'],
  ['bt','03-07','Hong Kong','Hong Kong','Kai Tak Stadium'],
  ['bt','03-13','Bulacan','Filipina','Philippine Sports Stadium'],
  ['bt','03-14','Bulacan','Filipina','Philippine Sports Stadium'],
  ['bt','03-16','Bulacan','Filipina','Philippine Sports Stadium'],
  ['sk','05-16','Seattle','Amerika Serikat','Lumen Field'],
  ['sk','05-19','Vancouver','Kanada','BC Place'],
  ['sk','05-22','Santa Clara','Amerika Serikat',"Levi’s Stadium"],
  ['sk','05-25','San Diego','Amerika Serikat','Petco Park'],
  ['sk','05-29','Inglewood','Amerika Serikat','SoFi Stadium'],
  ['sk','06-03','Arlington','Amerika Serikat','AT&T Stadium'],
  ['sk','06-05','Houston','Amerika Serikat','Reliant Stadium'],
  ['sk','06-08','Atlanta','Amerika Serikat','Mercedes-Benz Stadium'],
  ['sk','06-11','Miami','Amerika Serikat','Hard Rock Stadium'],
  ['sk','06-14','Orlando','Amerika Serikat','Camping World Stadium'],
  ['sk','06-18','Chicago','Amerika Serikat','Soldier Field'],
  ['sk','06-19','Chicago','Amerika Serikat','Soldier Field'],
  ['sk','06-22','Baltimore','Amerika Serikat','M&T Bank Stadium'],
  ['sk','06-25','Toronto','Kanada','Rogers Stadium'],
  ['sk','06-29','East Rutherford','Amerika Serikat','MetLife Stadium'],
  ['sk','07-09','Nanterre','Prancis','Plenitude Arena'],
  ['sk','07-10','Nanterre','Prancis','Plenitude Arena'],
  ['sk','07-13','London','Inggris','Tottenham Hotspur Stadium'],
  ['sk','07-14','London','Inggris','Tottenham Hotspur Stadium'],
  ['sk','07-17','Munich','Jerman','Allianz Arena'],
  ['sk','07-18','Munich','Jerman','Allianz Arena'],
  ['sk','07-21','Wina','Austria','Ernst-Happel-Stadion'],
  ['sk','07-24','Barcelona','Spanyol','Estadi Olímpic Lluís Companys'],
  ['sk','07-27','Arnhem','Belanda','GelreDome'],
  ['sk','07-28','Arnhem','Belanda','GelreDome'],
  ['sk','07-31','Milan','Italia','Stadio San Siro']
].map(([key, day, city, country, venue, time]) => {
  const [artist, tour, photo, link] = tours[key];
  const date = '2027-' + day;
  return {id: key + date, artist, tour, photo, link, city, country, venue, date, time};
});

const stories = [
  {
    tag:'Fandom', title:'Kapan kita ikut fanchant?',
    text:[
      'Pernah dengar satu arena meneriakkan nama anggota grup persis di sela musik? Itulah salah satu bentuk fanchant. Penggemar mengisi bagian tertentu dalam lagu dengan seruan yang sudah disepakati.',
      'Coba mulai dari satu lagu. Buka panduan resmi dari artis, dengarkan bagian intro, lalu tandai kapan giliranmu masuk. Putar lagi sambil mengikuti ketukan. Beberapa panduan memberi warna berbeda untuk bagian penggemar.',
      'Kalau belum hafal saat konser, dengarkan dulu orang di sekitarmu. Kamu tetap bisa ikut bernyanyi di bagian favoritmu.'
    ], source:'Panduan fanchant di Weverse', url:'https://weverse.io/hearts2hearts/notice/36879'
  },
  {
    tag:'Kuliner', title:'Mampir ke kedai bunsik',
    text:[
      'Sebelum berangkat ke arena, coba cari tulisan 분식 (bunsik). Di kedai seperti ini kamu bisa menemukan jajanan Korea seperti tteokbokki, gimbap, dan eomuk.',
      'Tteokbokki punya tekstur kenyal dengan saus cabai yang pekat. Gimbap berupa nasi dengan aneka isian yang digulung dalam rumput laut, sedangkan eomuk terbuat dari olahan ikan.',
      'Pergi bersama teman? Coba pesan tteokbokki dan seporsi gimbap untuk dibagi. Kalau punya pantangan makanan, tanyakan dulu bahan isian, saus, dan kaldunya.'
    ], source:'Jajanan Korea di VisitKorea', url:'https://english1.visitkorea.or.kr/enu/FOD/FO_ENG_2_5.jsp'
  },
  {
    tag:'Tradisi', title:'Sehari memakai hanbok di Seoul',
    text:[
      'Sempatkan satu pagi sebelum konser untuk berkeliling kawasan Gyeongbokgung dengan hanbok, pakaian tradisional Korea. Ada tempat penyewaan di sekitar istana dengan beragam pilihan warna dan model.',
      'Mulai dari warna yang kamu suka, lalu coba berjalan dan duduk saat mengecek ukurannya. Pilih sepatu yang nyaman untuk menyusuri halaman istana. Pastikan kamu tahu kapan harus mengembalikan pakaian.',
      'Kalau ingin foto bersama teman, coba berdiri membelakangi kamera agar siluet dan warna hanbok terlihat utuh. Sisakan jalur bagi pengunjung lain.'
    ], source:'Info penyewaan di VisitKorea', url:'https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=351&vcontsId=63312'
  }
];
