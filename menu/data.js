// ============================================================
//  DATA MENU SARASA NUSA  —  edit harga & menu di file ini
// ============================================================
//  Format setiap menu (satu baris):
//  ['KODE','Nama Menu','Deskripsi','HARGA','Alergen','TANDA'],
//
//  HARGA  : dalam ribuan, tanpa K. Contoh '45' = 45K.
//           Dua pilihan: '45 / 55' (lalu tulis 'Ayam / Sapi' atau
//           'Hot / Iced' di kolom ke-8, lihat contoh Rice Bowl & Teh).
//  Alergen: pisahkan dengan koma, contoh 'Gluten, Susu'. Kosong = ''.
//  TANDA  : S = Signature, P = Pedas, A = Rekomendasi anak.
//           Gabung pakai +, contoh S+A. Tidak ada tanda = ''.
//           Pedas level 3 = 'ppp'.
//
//  ATURAN PENTING
//  - Setiap teks diapit tanda petik satu ' ... '
//  - Setiap baris menu diakhiri koma ,  (kecuali menu terakhir
//    dalam satu kategori, yang diakhiri ]]} atau ]],)
//  - Jangan pakai tanda petik satu di dalam teks (tulis "Jum'at"
//    sebagai Jumat).
//  - Menghapus menu: hapus satu baris penuh.
//  - Menambah menu: salin satu baris, ubah isinya.
//  Kalau setelah disimpan menu jadi kosong/putih, berarti ada
//  koma atau petik yang salah. Kembalikan lewat History, atau
//  minta Claude memperbaiki.
// ============================================================

var S='s',P='p',A='a';
// [kode, nama, deskripsi, harga, alergen, tanda]  tanda: s=signature, p=pedas (pp/ppp = level), a=rekomendasi anak
var CATS=[
 {id:'signature',t:'Signature',e:'Hidangan andalan Sarasa',img:'signature',sig:1,items:[
  ['S01','Ayam Nangtung','Ayam utuh bumbu kuning, dipanggang berdiri · untuk 2–4 orang','135','',S,'Nangtung artinya berdiri: ayam “menyambut” tamu seperti tuan rumah Sunda.'],
  ['S02','Roti Abon Gulung','Roti gulung lembut berisi abon ayam, manis gurih','15','',S+A,'Teman ngopi klasik ala kopitiam.'],
  ['S03','Ayam Cheetoz','Ayam goreng bertabur remah jagung bakar','45','',S,'Kriuk sampai suapan terakhir.'],
  ['S04','Telaga Biru','Green apple, orange, lemon & apel','120','',S,'Hijau di dasar, bening di permukaan, seperti laguna Raja Ampat.']]},
 {id:'roti',t:'Roti & Telur',e:'Ritual pagi kopitiam',img:'roti',items:[
  ['R01','Roti Kukus Sarikaya','Roti dikukus lembut, olesan selai sarikaya','19','Gluten, Susu, Telur',A],
  ['R02','Roti Kukus Keju','Roti dikukus lembut, taburan keju','19','Gluten, Susu',A],
  ['R03','Roti Kukus Gula Merah','Roti dikukus lembut, gula merah','19','Gluten, Susu',A],
  ['R04','Roti Panggang Sarikaya','Roti dipanggang garing, olesan selai sarikaya','22','Gluten, Susu, Telur',''],
  ['R05','Roti Panggang Keju','Roti dipanggang garing, taburan keju','22','Gluten, Susu',''],
  ['R06','Roti Panggang Gula Merah','Roti dipanggang garing, gula merah','22','Gluten, Susu',''],
  ['R07','Roti Panggang Bandung Sarikaya','Roti jumbo dipanggang garing, olesan selai sarikaya','35','Gluten, Susu',S],
  ['R08','Roti Panggang Bandung Keju','Roti jumbo dipanggang garing, taburan keju','35','Gluten, Susu',''],
  ['R09','Roti Panggang Bandung Gula Merah','Roti jumbo dipanggang garing, gula merah','35','Gluten, Susu',''],
  ['R10','Tambahan Telur','Tambahan telur ayam untuk pelengkap roti','10','Telur','']],
  story:['Sarikaya hijau','Selai sarikaya dibuat dari telur, santan dan gula, tanpa buah srikaya sama sekali. Tradisinya sering dikaitkan dengan juru masak perantau Hainan di kopitiam. Versi kami hijau dari daun pandan segar, diaduk perlahan setiap pagi.']},
 {id:'pembuka',t:'Pembuka',e:'Teman ngopi',img:'pembuka',items:[
  ['P01','Bala-Bala','Bakwan sayur kol & wortel, digoreng renyah','20','Gluten',''],
  ['P02','Singkong Goreng Keju','Singkong goreng merekah berbumbu bawang gurih, tabur keju','25','Susu',A],
  ['P03','Pisang Goreng','Pisang raja berbalut adonan tepung, renyah di luar, legit di dalam','25','Gluten',A],
  ['P04','Pisang Sale','Pisang tanduk dengan keju & susu kental manis','35','Susu',''],
  ['P05','Ubi Bakar Sarasa','Ubi Cilembu dipanggang dengan permukaan karamel, disajikan dalam claypot','40','Susu, Telur',S+A],
  ['P06','Pisang Epe','Pisang kepok dibakar & dipipihkan, siram gula aren, tabur keju','35','Susu',''],
  ['P07','Pisang Kukus','Pisang tanduk dikukus dalam daun pisang','20','','']],
  story:['Pisang epe dari Pantai Losari','Pisang kepok setengah matang dibakar, lalu dijepit (epe) sampai pipih dan disiram gula merah cair. Dulu ia dijajakan di gerobak sepanjang Pantai Losari, Makassar, teman menunggu matahari terbenam.']},
 {id:'ayam',t:'Aneka Ayam',e:'Dari kandang ke bara',img:'ayam',items:[
  ['A01','Ayam Bakakak','Ayam kampung utuh berbumbu kuning rempah, pilih bakar atau goreng · untuk 2–4 orang','125','',''],
  ['A02','Ayam Goreng Lengkuas','Ayam diungkep bumbu kuning berempah, taburan lengkuas goreng','35','',''],
  ['A03','Ayam Kremes','Ayam diungkep bumbu kuning berempah, digoreng dengan kremesan renyah','35','',A],
  ['A04','Ayam Tangkap Aceh','Ayam pejantan berbumbu rempah, digoreng bersama daun pandan, daun jeruk, daun kunyit & cabai','35','',''],
  ['A05','Ayam Goreng Serundeng','Ayam diungkep bumbu kuning berempah, taburan serundeng kelapa','35','',''],
  ['A06','Ayam Rica','Ayam diungkep bumbu kuning, disiram sambal rica pedas khas Manado','35','','']],
  story:['Pabetot bakakak','Di pernikahan adat Sunda, kedua mempelai saling menarik ayam bakakak. Siapa yang mendapat bagian lebih besar, konon dialah yang akan lebih banyak rezekinya.']},
 {id:'bakaran',t:'Bakaran',e:'Sate & bakaran',img:'bakaran',items:[
  ['B01','Sate Maranggi','Daging sapi has dalam dimarinasi bumbu rempah, kecap & nanas, dibakar','50','Kedelai',S],
  ['B02','Sate Lilit Ayam','Ayam cincang & kelapa parut berbumbu rempah, dililit di batang sereh lalu dibakar','40','',''],
  ['B03','Sate Taichan','Fillet ayam bakar tanpa bumbu kacang, sambal rawit pedas','35','',P],
  ['B04','Bakar Batu Papua','Sirloin sapi, jagung, ubi & talas dimasak dalam daun pisang, saus BBQ & sambal matah · untuk 2–4 orang','200','Kedelai, Gluten, Kerang, Wijen',S]],
  story:['Bakar batu, pesta syukur','Saat panen, pernikahan, atau dua kampung berdamai, warga pegunungan tengah Papua memanaskan batu sampai membara, lalu menyusunnya di lubang tanah bersama ubi dan daging, ditutup sayur dan daun. Berjam-jam kemudian semuanya matang oleh panas batu, dibuka, dan dimakan bersama. Di Sarasa dagingnya sapi, disajikan dalam satu wadah untuk dibagi.']},
 {id:'iga',t:'Aneka Iga',e:'Makanan utama · iga sapi',img:'iga',items:[
  ['I01','Iga Garang Asam','Iga sapi dalam kuah asam pedas belimbing wuluh berempah','85','',''],
  ['I02','Iga Manado','Iga sapi berbumbu rempah hangat khas Manado, kentang, wortel & emping','75','',P],
  ['I03','Iga Asam Pedas','Iga sapi dalam kuah kuning asam pedas berempah','85','',P],
  ['I04','Iga Bakar Sarasa','Iga sapi berbumbu rempah, dibakar dengan olesan kecap manis','120','Kedelai, Gluten, Kerang','']]},
 {id:'soto',t:'Soto, Sop & Kuah',e:'Kuah Nusantara',img:'soto',items:[
  ['U01','Soto Ayam','Kuah kuning berempah dengan ayam suwir, soun, tauge, kol & telur, pelengkap emping','40','Telur',A],
  ['U02','Soto Betawi','Daging sapi dalam kuah santan susu berempah, kentang, tomat & emping','45','Susu',''],
  ['U03','Soto Tangkar','Iga tulang sapi dalam kuah santan kuning berempah khas Betawi','90','',''],
  ['U04','Sop Buntut','Buntut sapi kuah bening berempah hangat, kentang, wortel & emping','90','',A],
  ['U05','Rawon','Daging sapi kuah hitam kluwek berempah, tauge, telur asin & kerupuk udang','50','Telur, Udang',''],
  ['U06','Ikan Kuah Kuning','Ikan kakap dalam kuah kuning asam segar berempah khas Timur · untuk 2–4 orang','120','Ikan',S],
  ['U07','Ikan Kuah Terang','Ikan dalam kuah bening segar dengan tomat, kemangi & daun jeruk','110','Ikan',''],
  ['U08','Papeda','Bubur sagu khas Papua, teman makan kuah kuning','15','','']],
  story:['Soto tangkar, iga untuk rakyat','Di zaman kolonial, daging sapi hanya untuk tuan tanah. Warga Betawi mengolah iganya, atau tangkar, menjadi soto bersantan yang kini justru dicari.']},
 {id:'timur',t:'Dari Timur',e:'Manado, Maluku & Papua',img:'timur',items:[
  ['D01','Cakalang Fufu Sambal Roa','Cakalang asap digoreng, sambal roa','49','Ikan',P],
  ['D02','Cakalang Suwir Kemangi','Cakalang fufu suwir ditumis sambal pedas & kemangi, dengan lalapan','49','Ikan',''],
  ['D03','Ikan Woku','Ikan bumbu woku kuning berempah dengan kemangi & cabai hijau khas Manado','95','Ikan',P],
  ['D04','Cumi Cabai Hijau','Cumi asin ditumis cabai hijau, cabai merah & tomat hijau','55','Cumi, Gluten',P],
  ['D05','Cumi Terong Sarasa','Cumi asin & terong ungu dimasak sambal merah pedas','55','Cumi',P],
  ['D06','Tumis Kangkung Belacan','Kangkung ditumis bumbu terasi & ebi','27','Udang',''],
  ['U09','Paket Papeda Kuah Kuning','Ikan kuah kuning, kangkung & papeda','140','Ikan','']],
  story:['Cakalang fufu, ikan asap Manado','Ikan cakalang dibelah, dijepit bilah bambu, lalu diasapi berjam-jam di atas bara kayu dan sabut kelapa sampai cokelat keemasan. Begitulah nelayan Minahasa menyimpan hasil laut jauh sebelum ada lemari es.']},
 {id:'nasi',t:'Nasi',e:'Dari sawah ke piring',img:'nasi',items:[
  ['N01','Nasi Timbel Sarasa','Nasi dalam daun pisang dengan ayam goreng lengkuas, tahu, tempe, ikan asin & sambal dadak','55','Kedelai, Ikan',''],
  ['N02','Nasi Tutug Oncom','Nasi diaduk oncom & kencur khas Sunda, dengan ayam goreng bumbu kuning','55','Kacang tanah',''],
  ['N03','Nasi Campur Bali','Nasi dengan sate lilit, ayam suwir, urap sayur kelapa & kacang goreng','55','Kacang tanah',''],
  ['N04','Nasi Kari Ayam','Ayam goreng tepung dengan saus kari Jepang, kentang & wortel','57','Gluten, Kedelai',A],
  ['N05','Nasi Daging Cincang Sayur Asin','Daging sapi cincang ditumis sayur asin & cabai, sentuhan minyak wijen','45','Wijen',''],
  ['N06','Nasi Ayam Geprek','Ayam goreng tepung digeprek dengan sambal pedas','45','Gluten',''],
  ['N07','Nasi Campur Manado','Nasi dengan ayam suwir, tumis daun pepaya teri, perkedel jagung, sambal rica & sambal matah','50','Ikan, Gluten, Telur','']],
  story:['Nasi timbel, bekal ke sawah','Nasi dibungkus daun pisang selagi panas, sehingga wangi daunnya meresap ke setiap butir. Dulu dibawa petani Sunda sebagai bekal ke sawah dan perjalanan jauh, dan sampai sekarang menjadi sajian khas rumah makan Sunda.']},
 {id:'nasi-goreng',t:'Nasi Goreng',e:'Dari wajan',img:'nasigoreng',items:[
  ['G01','Nasi Goreng Sarasa','Nasi goreng hitam bumbu spesial Sarasa Nusa dengan cumi & bakso, acar dan kerupuk','50','Cumi',S],
  ['G02','Nasi Goreng Nusantara','Nasi goreng bumbu rempah dengan ayam, bakso & telur, acar dan kerupuk','45','Telur, Kedelai',A],
  ['G03','Nasi Goreng Kampung Teri','Nasi goreng kampung dengan teri & telur, acar dan kerupuk','40','Ikan, Telur',P],
  ['G04','Nasi Goreng Cakalang','Nasi goreng pedas dengan cakalang, acar dan kerupuk','50','Ikan',P],
  ['G05','Nasi Goreng Iga','Nasi goreng dengan daging sapi & telur, sambal cabai hijau, acar dan kerupuk','45','Telur, Kedelai',''],
  ['G06','Nasi Goreng Buntut','Nasi goreng bumbu kari dengan daging sapi & telur, acar dan kerupuk','45','Telur, Kedelai',''],
  ['G07','Nasi Goreng Gila','Nasi goreng kecap pedas dengan ayam, sosis & bakso','45','Kedelai','ppp'],
  ['G08','Nasi Goreng Mawut','Nasi goreng dicampur mie telur, dengan ayam, bakso & telur','45','Gluten, Telur, Kedelai','']],
  story:['Nasi goreng, makanan masa kecil','Barack Obama menyebut nasi goreng sebagai makanan masa kecilnya saat berpidato di Universitas Indonesia, 2010.']},
 {id:'rice-bowl',t:'Rice Bowl',e:'Praktis & mengenyangkan',img:'ricebowl',items:[
  ['W01','Rice Bowl Teriyaki','Pilih ayam atau sapi, saus teriyaki manis gurih, paprika & bawang bombai','45 / 55','Kedelai, Gluten',A,'','Ayam / Sapi'],
  ['W02','Rice Bowl Lada Hitam','Pilih ayam atau sapi, saus lada hitam, paprika & bawang bombai','45 / 55','Kerang, Kedelai','','','Ayam / Sapi'],
  ['W03','Rice Bowl Ayam Matah','Ayam goreng tepung dengan sambal matah Bali segar','45','Gluten',P],
  ['W04','Rice Bowl Mongolian Sapi','Daging sapi saus mongolian pedas manis, kentang & wortel','58','Kerang, Kedelai','']]},
 {id:'mie',t:'Mie, Bihun & Kwetiau',e:'Dari angkloe warmindo',img:'mie',items:[
  ['M01','Bakmi Goreng Jawa','Mie telur goreng bumbu Jawa dengan ayam, bakso & telur, acar dan kerupuk','40','Gluten, Telur, Kedelai',''],
  ['M02','Mie Cakalang','Mie telur tumis pedas dengan cakalang fufu','40','Gluten, Telur, Ikan',P],
  ['M03','Mie Godog Jawa','Mie telur kuah gurih khas Jawa dengan ayam, bakso & telur','40','Gluten, Telur, Kedelai, Kerang',''],
  ['M04','Mie Carbonara Telur Asin','Mie telur saus susu creamy telur asin dengan smoked beef','50','Gluten, Telur, Susu',A],
  ['M05','Bihun Goreng','Bihun goreng dengan ayam, bakso & telur, acar dan kerupuk','40','Telur, Kedelai',''],
  ['M06','Kwetiau Goreng','Kwetiau goreng dengan ayam, bakso, telur & tauge','40','Telur, Kedelai',A]],
  story:['Mie, kwetiau, bihun','Ketiga namanya berasal dari bahasa Hokkien: mī, kué-tiâu dan bí-hún, jejak perantau Tionghoa di dapur Nusantara.']},
 {id:'lain',t:'Lain-Lain',e:'Pelengkap meja',img:'lain',items:[
  ['L01','Tempe Goreng','Tempe berbumbu kuning rempah, digoreng, isi 4','14','Kedelai',''],
  ['L02','Tempe Mendoan','Tempe tipis berbalut adonan tepung berbumbu, digoreng lembut, isi 4','20','Kedelai, Gluten',''],
  ['L03','Tahu Goreng','Tahu goreng, isi 4','15','Kedelai',''],
  ['L04','Tahu Jeletot','Tahu goreng tepung berisi tumisan sayur pedas','29','Kedelai, Gluten',''],
  ['L05','Tahu Lada Garam','Tahu goreng renyah bumbu lada garam','29','Kedelai, Gluten',''],
  ['L06','Perkedel Jagung','Perkedel jagung manis, digoreng renyah, isi 4','20','Gluten, Telur',A],
  ['L07','Nasi Putih','Nasi putih pulen','10','',A]]},
 {id:'es',t:'Es Penyegar',e:'Penyegar siang Bandung',img:'es',items:[
  ['E01','Es Campur','Alpukat, nangka, sagu mutiara & sirup merah dengan santan dan susu, es serut','30','Susu',''],
  ['E02','Es Podeng','Es puter, roti tawar, alpukat, nangka, kelapa muda, ketan & kacang','30','Gluten, Susu, Kacang',A],
  ['E03','Es Manado','Sirsak, nangka, kelapa muda, leci, nata de coco & es krim vanila','35','Susu',''],
  ['E04','Es Cendol','Cendol dengan gula aren, nangka & susu','25','Susu','']],
  story:['Cendol atau dawet?','Di Jawa Tengah dan Jawa Timur, minuman sejenis cendol lebih dikenal dengan nama dawet.']},
 {id:'kopi',t:'Kopi',e:'Dari kebun ke cangkir',img:'kopi',items:[
  ['K01','Kopi Sanger','Kopi khas Aceh dengan susu kental manis','12','Susu',''],
  ['K02','Kopi Susu','Kopi susu dengan perpaduan susu segar & susu kental manis','24','Susu',''],
  ['K03','Kopi Tubruk','Kopi tubruk hitam khas Nusantara','15','',''],
  ['K04','V60 Manual Brew','Kopi arabika diseduh manual dengan V60','30','',''],
  ['K05','Viet Drip','Kopi tetes ala Vietnam dengan susu kental manis','27','Susu',''],
  ['K06','Espresso','Espresso double shot','30','',''],
  ['K07','Americano','Espresso dengan air panas','25','',''],
  ['K08','Long Black','Espresso dituang di atas air panas','25','',''],
  ['K09','Cappuccino','Espresso dengan susu dan busa susu tebal','30','Susu',''],
  ['K10','Kopi Latte','Espresso dengan susu, manis lembut','30','Susu',''],
  ['K11','Kopi Caramel Macchiato','Espresso, susu & saus karamel','35','Susu',''],
  ['K12','Es Kopi Gula Aren','Kopi susu dingin dengan gula aren','30','Susu',''],
  ['K13','Es Kopi Pandan Emas','Kopi susu dingin dengan pandan','32','Susu',''],
  ['K14','Kopi Lemon','Espresso dengan perasan lemon segar','27','','']],
  story:['Sama-sama ngerti','Kisahnya, mahasiswa di warung kopi Banda Aceh minta kopi susu dengan susu sedikit saja. Penjual dan pembeli sama-sama ngerti, lahirlah sanger. Kata kopitiam sendiri gabungan Melayu kopi dan Hokkien tiam: kedai.']},
 {id:'teh',t:'Teh & Non-Kopi',e:'Hangat atau dingin',img:'teh',items:[
  ['T01','Tea','Teh tawar','15 / 17','','','','Hot / Iced'],
  ['T02','Teh O','Teh manis ala kopitiam','18 / 20','','','','Hot / Iced'],
  ['T03','Teh Tarik','Teh susu ditarik hingga berbusa','22 / 25','Susu','','','Hot / Iced'],
  ['T04','Teh Rempah Sarasa','Kayu manis, rempah & gula aren','25','',''],
  ['T05','Lemon Tea','Teh dengan perasan lemon segar','20 / 22','','','','Hot / Iced'],
  ['T06','Lychee Tea','Teh dengan buah leci','25 / 27','','','','Hot / Iced'],
  ['T07','Milo','Minuman cokelat Milo dengan susu','30 / 32','Susu','','','Hot / Iced'],
  ['T08','Babyccino','Susu hangat cokelat dengan marshmallow, tanpa kopi · untuk anak','25','Susu',A]],
  story:['Kenapa teh tarik ditarik?','Teh dituang bolak-balik dari ketinggian supaya berbusa, sekaligus cukup dingin untuk langsung diminum.']},
 {id:'fizzy',t:'Fresh Fizzy',e:'Segar & berbuih · mojito tanpa alkohol',img:'fizzy',items:[
  ['F01','Biru Laut Timur','Soda biru segar dengan lemon, mint & biji selasih','30','',S],
  ['F02','Telang Passion Fruit','Teh bunga telang & soda, markisa segar dituang sendiri','30','',''],
  ['F03','Kalamansi Selasih Soda','Soda jeruk kalamansi dengan biji selasih & sentuhan mint','30','',''],
  ['F04','Kopi Soda Kalamansi','Espresso di atas soda kalamansi','30','',''],
  ['F05','Mojito Lemon','Mojito lemon tanpa alkohol, daun mint & biji selasih','35','',''],
  ['F06','Mojito Leci','Mojito leci tanpa alkohol, daun mint & biji selasih','35','',S]],
  story:['Kenapa biru jadi ungu?','Warna biru bunga telang berasal dari antosianin, pigmen alami yang berubah warna saat bertemu asam. Begitu markisa dituang, birunya berubah ungu. Sejak lama telang dipakai di dapur Asia Tenggara untuk mewarnai nasi dan kue.']},
 {id:'jus',t:'Jus Buah',e:'Segar dari buah',img:'jus',items:[
  ['J01','Jus Strawberry','Jus strawberry','29','',A],
  ['J02','Jus Sirsak','Jus sirsak','29','',''],
  ['J03','Jus Jambu','Jus jambu merah','29','',A],
  ['J04','Jus Nanas','Jus nanas','29','',''],
  ['J05','Jus Kelapa','Jus kelapa muda','29','',''],
  ['J06','Jus Sehat','Jus sayur hijau dengan lemon','29','',''],
  ['J07','Avogatto Sarasa','Alpukat kocok dengan gula aren, es krim vanila & espresso','50','Susu',''],
  ['J08','Es Jeruk','Jeruk peras segar murni','25','',A]]},
 {id:'rempah',t:'Sarasa Rempah',e:'Racikan rempah Nusantara',img:'rempah',feat:[['h01','H01 Rempah Original','Racikan dasar, hangat dan kaya rasa'],['h02','H02 Jahe Lemon + Madu','Segar lemon bertemu hangat jahe'],['h15','H15 Bir Pletok + Madu','Minuman merah khas Betawi, nonalkohol']],items:[
  ['H01','Rempah Original','Minuman jahe rempah hangat dengan gula aren & madu','22','',''],
  ['H02','Rempah Jahe Lemon + Madu','Minuman jahe rempah dengan lemon & madu','25','',''],
  ['H03','Rempah Kencur + Madu','Minuman jahe rempah dengan kencur & madu','25','',''],
  ['H04','Rempah Temulawak + Madu','Minuman jahe rempah dengan temulawak & madu','25','',''],
  ['H05','Rempah Kunyit + Madu','Minuman jahe rempah dengan kunyit & madu','25','',''],
  ['H06','Rempah Kunyit Asem + Madu','Minuman jahe rempah dengan kunyit, asam jawa & madu','27','',''],
  ['H07','Rempah Susu Aren + Madu','Minuman jahe rempah dengan susu, gula aren & madu','25','Susu',''],
  ['H08','Rempah Lemon Susu + Madu','Minuman jahe rempah dengan susu, lemon & madu','27','Susu',''],
  ['H09','Rempah Temulawak Susu','Minuman jahe rempah dengan temulawak & susu','27','Susu',''],
  ['H10','Wedang Uwuh','Wedang rempah khas Yogya, jahe & gula batu','25','',''],
  ['H11','Bandrek','Minuman jahe rempah hangat khas Sunda','25','',''],
  ['H12','Sarabba','Jahe hangat khas Makassar, gula aren & santan','25','Susu',''],
  ['H13','STMJ Rempah','Susu, telur, madu & jahe rempah hangat','34','Telur, Susu',''],
  ['H14','STMJ Pinang','Susu, telur, madu, jahe rempah hangat & pinang','35','Telur, Susu',''],
  ['H15','Bir Pletok Original + Madu','Rempah kayu secang khas Betawi & madu, nonalkohol','25','',''],
  ['H16','Bir Pletok Susu','Rempah kayu secang khas Betawi & susu, nonalkohol','27','Susu',''],
  ['H17','Kopi Jantan Hitam','Kopi hitam dengan jahe rempah & purwoceng','30','',''],
  ['H18','Kopi Jantan Susu','Kopi susu dengan jahe rempah & purwoceng','34','Susu',''],
  ['H19','Kopi Jantan Susu Pinang','Kopi susu dengan jahe rempah, purwoceng & pinang','40','Susu','']],
  story:['Dari kepulauan rempah','Cengkeh dan pala dulu hanya tumbuh di Maluku. Demi rempah inilah pedagang dari Arab, Tiongkok hingga Eropa berlayar ke Nusantara. Di Sarasa Rempah, warisan itu kami racik menjadi minuman hangat dan dingin.']}
];
