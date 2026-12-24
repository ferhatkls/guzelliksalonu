# Lavéra • Salon taslağı

Lavera-Demo.html dosyası Chrome’da çevrimdışı açılır. Web yayını için dist klasörünü kullanın ve sunucuda sayfa yollarını index.html'e yönlendirin. Demo arama motoru dizinine kapalıdır.

npm ci ile kurun. npm run dev ile geliştirin. Yerel sunucu açıkken npm test ile Chrome akışını çalıştırın. npm run demo hem dist hem taşınabilir HTML üretir.

## Araştırma

Dokuz profilin herkese açık tanıtımları incelendi. Facebook tüm gönderileri göstermedi. İşletme adı ve konumla eşleşen dış kaynaklar aşağıda işaretlendi. Kayıtlarda eksik bilgi olması, hizmetin verilmediği anlamına gelmez.

- [Nükhet](https://www.facebook.com/Nukhetkuaforveguzelliksalonu/) — Saç, cilt, kaş, makyaj, manikür, pedikür ve epilasyon [işletme kaydı](https://iyifirma.com/nukhet-kuafor-guzellik-salonu-buyukcekmece/).
- [Tilia Plus](https://www.facebook.com/tiliaplus/) — Cilt ve kirpik bakımı, saç odaklı uygulamalar [paylaşımlar](https://www.beautynailhairsalons.com/TR/Istanbul/1549000478554206/Tilia-Plus-G%C3%BCzellik-Salonu).
- [Redlinex](https://www.facebook.com/gulsenredlinex/) — Kuaför ve güzellik, ayrıca [gelin saçı ve makyaj](https://dugun.com/gelin-saci-ve-makyaji/ankara/redlinex-kuafor-ve-guzellik-salonu).
- [Espira](https://www.facebook.com/profile.php?id=61576615796798) — Gelin hizmetleri ve kuaför, ayrıca [saç ve makyaj kategorisi](https://aidugun.com/gelin-saci-ve-makyaji/ankara/espira-kuafor-gelinlik-ve-guzellik-merkezi-3954).
- [Serap Duman](https://www.facebook.com/serapdumanY/) — Saç tasarımı ve özel gün paketleri. [Paylaşımlar](https://www.salons10.org/TR/Bornova/1742263605789096/Serapduman%26sa%C3%A7Tasar%C4%B1m-g%C3%BCzellik-merkezi) kaş, manikür, pedikür ve saç bakımına da değiniyor.
- [Ten](https://www.facebook.com/profile.php?id=100063701671876) — Manikür, pedikür, kalıcı oje, kaş, kirpik, ağda ve makyaj.
- [Sun Time](https://www.facebook.com/profile.php?id=100063520749776) — Lazer epilasyon, cilt bakımı, solaryum ve saç mezoterapisi.
- [Gülce](https://www.facebook.com/gulce318/) — Lazer ve iğneli epilasyon, cilt bakımı, kalıcı makyaj ve kavitasyon.
- [Ulviye](https://www.facebook.com/ulviyeguzellik/) — Profil açıklaması sınırlı. [Rehber](https://kuaforler.net/isletme/guzellik-salonu/antalya/konyaalti/ulviye-guzellik-salonu/) saç, cilt, makyaj ve tırnak bakımı sayıyor. Metin genel olduğu için düşük güven.

Saç tasarımı, cilt bakımı ve makyaj başlıklarının her biri Ulviye kaydı dahil edildiğinde beş işletmeye ulaşıyor. Bu tahmini çoğunluk, doğrulanmış hizmet envanteri değildir. Saç tedavisini kuaförlük, kalıcı makyajı günlük makyaj saymadık. Kaş ve kirpik makyajla ilişkili örnek alt işlemlerdir. Epilasyon, tırnak ve gelin paketleri işletmeye göre eklenebilir.

## Tasarım notları

- [mistretta.ch](https://mistretta.ch/) — Hizmetleri ayrı başlıklarda sunma ve fotoğraf kullanımı.
- [marcoambrosisalon.com](https://marcoambrosisalon.com/) — Öncesi ve sonrası örnekleri, WhatsApp danışma akışı.
- [ilcolorista.salon](https://ilcolorista.salon/) — Saç rengi odaklı görsel seri ve menü.
- [venetianspa.ca](https://venetianspa.ca/) — Geniş görsel, kısa başlık, ayrı hizmet sayfaları ve randevu vurgusu.
- [santorakuafor.com](https://santorakuafor.com/) — Türkçe hizmet adları, şubeler ve iletişim.
- [yasemintuzun.com](https://yasemintuzun.com/) — Türkçe hizmet anlatımı ve sosyal medya bölümü.
- [ayguzellik.com](https://ayguzellik.com/) — Yerel salon dili ve WhatsApp çağrısı.
- [meltemozdemir.com](https://meltemozdemir.com/) — Uygulama açıklamaları ve ayrıntı bağlantıları.

src/salon.ts içindeki marka, şehir, saat ve hizmetleri işletmeyle teyit edin. WhatsApp için phone alanına ülke koduyla numara girin. Saat seçenekleri ve pazar kontrolü src/Booking.tsx içinde. Galata ve saatler örnektir. Görseller temsili olup gerçek iş örneği değildir.

## Görseller

Yerleşik ImageGen ile oluşturuldu.

- public/hero.png — Ultra wide 2:1 full bleed photographic image for luxury hair and beauty salon. Vogue beauty editorial photographed on warm analog film. Right side ONLY, very close portrait of an elegant 30 year old Turkish woman in a black high-neck silk blouse, in three-quarter profile facing left with her head gently tilted back and eyes closed, serene, luminous skin with real texture, subtle bronzed makeup, small sculptural gold ear hoop. Luxurious voluminous wavy glossy chestnut hair cascading along right edge with individual flyaways catching late afternoon light. Her face centered at x=71%, eyes at y=43%, chin at y=73%. Left 50 percent empty dark warm mocha taupe plaster wall with soft diagonal window shadows. Dramatic directional warm sunlight across her cheekbones, deep shadows. Restrained cinematic, intimate, tactile, authentic high-end haircare campaign. No writing or logos.
- public/studio.png — Square photographic contact sheet with exactly FOUR equal square photographs in a precise 2x2 grid, edge to edge with zero gutters, no borders, no text. Luxury Turkish beauty salon brand editorial campaign. All four frames beautifully coordinated cinematic analog film photography in rich warm chocolate brown, ivory, bronze and honey sunlight, tactile natural textures, deep shadows. TOP LEFT close back view glossy long loose wavy chestnut hair with caramel balayage falling over a black silk blouse, luxurious waves fill frame. TOP RIGHT intimate side close-up adult woman lying down comfortably receiving facial skincare, eyes closed, white towel headband, cream being applied to cheek with flat fan brush, fully clothed in white spa robe. BOTTOM LEFT macro beauty detail crop on one closed eye of adult brunette Turkish model with long lifted lashes, groomed brow, freckles and soft champagne eyeshadow, side lighting. BOTTOM RIGHT exquisite empty boutique beauty salon interior in Istanbul, warm minimalist architecture, wall of tall arched brass framed mirrors, terracotta beige plaster, walnut wood and cream salon chairs, olive tree, sunlight falling across the floor. Authentic high end photography. No logos, no lettering.

## İlk temas önerisi

Merhaba, salonunuzun hizmetlerini ve çalışmalarını müşterilerinize tanıtabileceğiniz örnek bir internet sitesi hazırladık. Taslakta ziyaretçiler hizmetleri inceleyip randevu mesajı hazırlayabiliyor. Salonunuzun adı ve fotoğraflarıyla kişiselleştirebiliriz. Önizlemeyi sizinle paylaşmamızı ister misiniz?
## Yeni sürüm

Ana sayfa ve dokuz iç sayfa içerir. GSAP ScrollTrigger, SplitText ve Lenis kaydırma hareketini yönetir. Sistem hareket azaltma ayarında sabit sahneler normal akışa geçer. Sosyal galeri elle kaydırılabilir.

- Önizleme için Lavera-Demo.html dosyasını Chrome’da açın.
- npm run demo ile siteyi ve tek dosyalık demoyu yeniden üretin.
- npm test yerel sunucuda hareket azaltma ve gezinmeyi sınar. node check.mjs ve node routes.mjs çevrimdışı demoda kaydırma ve form kontrollerini çalıştırır.
- src/salon.ts içindeki instagram alanına kullanıcı adını @ olmadan, phone alanına ülke kodlu numarayı girin. Sosyal görseller yereldir. Otomatik Instagram senkronizasyonu yoktur.
- İletişim ve randevu bilgileri sunucuya kaydedilmez. Numara tanımlandığında hazırlanan mesaj WhatsApp’a aktarılır. Kullanıcı gönderimi orada tamamlar.
- Galata ve Nişantaşı, müşteri yorumları, fiyat ve uygulama sürecine ilişkin metinler temsili içeriktir. Gerçek şubeler için src/Home.tsx, src/main.tsx ve src/More.tsx metinlerini de güncelleyin.
- İlk iki görselin dağıtım dosyaları public/0.webp – public/4.webp, ek dokuz görsel public/5.webp – public/13.webp olarak paketlendi.

Ek fotoğraflar için yerleşik ImageGen istemi

Square contact sheet 3 by 3 precise equal square photographic panels edge to edge no gaps no borders no text, nine unique photographs. Luxurious boutique beauty salon editorial campaign Istanbul, coherent rich warm caramel, ivory, terracotta plaster, bronze and walnut palette. Cinematic late afternoon window light, soft analog film grain, deep shadows, authentic Vogue detail photos. Top row left: elegant adult woman's graceful fingers with glossy burgundy oval short manicure and thin gold rings resting on cream satin. Top center: beautiful empty boutique hair salon interior arched brass mirrors cream chairs olive tree light walnut. Top right: closeup adult Turkish bride with elegant low brunette chignon and pearl earrings from back wearing white high neckline dress. Middle left: closeup tactile still life of two unlabelled amber skincare bottles on travertine in long shadows. Middle center: close side profile adult Turkish woman eyes closed receiving champagne eye makeup with brush. Middle right: macro of adult female fingers with subtle french manicure against mocha background. Bottom left: elegant salon washbasin chair in warm plaster alcove, sunlight from left. Bottom center: closeup of silky long caramel blonde balayage waves seen from behind dark suit jacket. Bottom right: still life of neatly rolled ivory towels with olive sprig on a wooden shelf. All people dressed, no typography anywhere, photorealistic. 3 rows 3 columns.
