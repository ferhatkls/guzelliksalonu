import { Link } from "react-router-dom";
import { Photo } from "./Home";
import { services } from "./salon";
const tips = [
  [
    "Rengi gün ışığında seçiyoruz.",
    "Önce saçınızın mevcut tonuna ve daha önce yapılan işlemlere bakıyoruz. Birkaç örnek tutam üzerinden yüz çevresindeki açıklığı seçiyoruz. Kesimin ardından evde kullanabileceğiniz fırça hareketini gösteriyoruz.",
    "Saçımı yıkamadan gelebilir miyim?",
    "Evet. Saçınızın doğal dokusunu görebilmemiz için yoğun şekillendirici sürmeden gelmeniz yeterli.",
    12,
  ],
  [
    "Önce form, sonra renk.",
    "Uzunluğu günlük alışkanlıklarınıza göre ayarlıyoruz. Törpü ve bakımın ardından seçtiğiniz tonu tek tırnak üzerinde deniyoruz. Son adımda tırnak çevresine bakım yağı uyguluyoruz.",
    "Mevcut kalıcı ojemi çıkarmalı mıyım?",
    "Çıkarmayı salonda planlayabiliriz. Ek süre ayırabilmemiz için randevu mesajınızda belirtin.",
    10,
  ],
  [
    "Bakımın ilk adımı.",
    "Cildinizde kullandığınız ürünleri ve kaçındığınız içerikleri konuşuyoruz. Nazik bir temizliğin ardından ihtiyaca uygun bir maske seçiyor ve nemlendiriciyle bitiriyoruz.",
    "Yanımda ürün getirmeli miyim?",
    "Ürünlerin fotoğrafı yeterli. Özellikle hassasiyet yaşadığınız içerikleri önceden belirtin.",
    8,
  ],
  [
    "Prova için bir gün seçin.",
    "Kıyafetinizin tonu ve günün ışığı makyaj seçimini değiştirir. Önce göz çevresinde tonları deniyor, ardından kaş formu ve kirpik yoğunluğunu birlikte değerlendiriyoruz.",
    "Özel gün hazırlığı için ne getirmeliyim?",
    "Kıyafetinizin fotoğrafı, varsa saç aksesuarınız ve beğendiğiniz birkaç makyaj örneğiyle gelebilirsiniz.",
    9,
  ],
] as const;
const extras: Record<string, [string, string, number]> = {
  "/salon": [
    "İki semt, aynı özen.",
    "Galata’da gün ışığına bakan aynalar, Nişantaşı’nda iç avluya açılan bakım odaları… Her iki salonda da randevunuza kısa bir görüşmeyle başlıyoruz. Bakım sırasında sessizlik isterseniz bize söylemeniz yeterli.",
    11,
  ],
  "/galeri": [
    "Bir kareden yola çıkalım.",
    "Sevdiğiniz rengi ya da dokuyu anlatmak için galeriden bir fotoğraf seçin. Randevunuzda bu görünümü kendi saçınıza veya tırnak yapınıza nasıl uyarlayabileceğimizi konuşalım.",
    7,
  ],
  "/iletisim": [
    "Nişantaşı şubesi",
    "Avrupa Yakası’ndaki ikinci salonumuzda saç, tırnak, cilt ve makyaj randevuları alabilirsiniz. İletişim formunda gelmek istediğiniz şubeyi seçin. Pazar günleri iki salonumuz da kapalı.",
    6,
  ],
  "/randevu": [
    "Gelmeden önce.",
    "Birden fazla işlem düşünüyorsanız mesajınıza ekleyin. Ekibimiz işlemlerin sırasını ve toplam süreyi planlayıp sizinle paylaşır. Özel bir güne hazırlanıyorsanız hazır olmanız gereken saati de belirtin.",
    13,
  ],
  "/hizmetler": [
    "Nereden başlamalı?",
    "Bir davet için saç ve makyajı birlikte planlayabilir ya da yalnızca kısa bir bakım molası verebilirsiniz. Hangi uygulamayı seçmeniz gerektiğinden emin değilseniz bize yazın.",
    9,
  ],
};
export function More({ path }: { path: string }) {
  const i = services.findIndex((s) => path === "/hizmetler/" + s.id);
  const tip = tips[i];
  if (!tip && !extras[path]) return null;
  const [heading, body, photo] = tip
    ? ([tip[0], tip[1], tip[4]] as const)
    : extras[path];
  const next = services[(i + 1) % 4];
  return (
    <>
      <section className="branch">
        <div>
          <small>{tip ? "Uygulama adımları" : "Lavéra"}</small>
          <h2>{heading}</h2>
          <p>{body}</p>
          {tip ? (
            <Link className="pill" to={"/hizmetler/" + next.id}>
              Sıradaki hizmet · {next.name} ↗
            </Link>
          ) : (
            <Link
              className="pill"
              to={path === "/hizmetler" ? "/iletisim" : "/hizmetler"}
            >
              {path === "/hizmetler" ? "Bize Yazın" : "Hizmetleri Keşfedin"} ↗
            </Link>
          )}
        </div>
        <div className="frame arch">
          <Photo index={photo} />
        </div>
      </section>
      <section className="wrap faq">
        <h2>
          Sık sorulan <em>sorular.</em>
        </h2>
        {[
          ...(tip ? [[tip[2], tip[3]]] : []),
          [
            "Ücret ve süreyi nasıl öğrenebilirim?",
            "Seçtiğiniz uygulamayı ve varsa önceki işlemleri belirtin. Ekibimiz randevunuzu kesinleştirmeden önce süre ve ücret bilgisini paylaşır.",
          ],
          [
            "Randevumu nasıl değiştirebilirim?",
            "Randevunuzu oluşturduğunuz şubeye adınızı, mevcut tarihinizi ve yeni gün tercihinizi iletin.",
          ],
          [
            "Hangi günler açıksınız?",
            "Pazartesiden cumartesiye 09.00–19.00 arasında hizmet veriyoruz.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
