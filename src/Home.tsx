import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { salon, services, covers, photos } from "./salon";
import { Contact } from "./Contact";
import { useMovement } from "./movement";

export function Photo({ index }: { index: number }) {
  return (
    <span role="img" aria-label={photos[index]} className={"photo p" + index} />
  );
}
export function ServiceList() {
  return (
    <div className="grid">
      {services.map((s, i) => (
        <Link key={s.id} to={"/hizmetler/" + s.id}>
          <div className="frame">
            <Photo index={covers[i]} />
          </div>
          <div className="caption">
            {s.name}
            <ArrowUpRight />
          </div>
        </Link>
      ))}
    </div>
  );
}
function Menu() {
  const [active, set] = useState(0);
  useEffect(() => {
    const sync = (e: Event) => set((e as CustomEvent).detail);
    window.addEventListener("service", sync);
    return () => window.removeEventListener("service", sync);
  }, []);
  return (
    <section className="stage menu">
      <div className="pin">
        <div>
          <small>Hizmetlerimiz</small>
          {services.map((s, i) => (
            <Link
              key={s.id}
              className={active === i ? "chosen" : ""}
              to={"/hizmetler/" + s.id}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") set(i);
              }}
              onFocus={() => set(i)}
            >
              <sup>0{i + 1}</sup>
              {s.name}
              <ArrowUpRight />
            </Link>
          ))}
          <Link className="all" to="/hizmetler">
            Tüm hizmetleri incele <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="preview" data-active={active}>
          {covers.map((v, i) => (
            <button
              key={v}
              aria-label="Sonraki hizmet fotoğrafı"
              onClick={() => set((i + 1) % covers.length)}
              tabIndex={-1}
              className={i === active ? "current" : ""}
            >
              <Photo index={v} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
const reviews = [
  [
    "İpek",
    "Saçımı evde nasıl şekillendirdiğimi sordular. İlk kez bir kesimden sonra sabahları sadece tarayıp çıkabiliyorum.",
  ],
  [
    "Defne",
    "İki renk arasında kaldım. İkisini de tırnağımda deneyip gün ışığında bakmak çok işe yaradı.",
  ],
  [
    "Aslı",
    "Bakım boyunca her adımı bana anlattılar. En sevdiğim kısmı o sessiz maske molasıydı.",
  ],
  [
    "Ece",
    "Düğünümde çillerim görünsün istiyordum. Fotoğraflara baktığımda en çok buna seviniyorum.",
  ],
];
function Motif() {
  return (
    <svg
      aria-hidden="true"
      width="56"
      height="30"
      viewBox="-30 -15 60 30"
      fill="none"
      stroke="currentColor"
      style={{ strokeWidth: 0.8 }}
    >
      {[-16, 0, 16].map((x) => (
        <path
          key={x}
          transform={"translate(" + x + " 0)"}
          d="M0 -12 Q0 -2 10 0 Q0 2 0 12 Q0 2 -10 0 Q0 -2 0 -12Z M0 -6 Q-9 0 0 6 Q9 0 0 -6Z"
        />
      ))}
    </svg>
  );
}
function Floating({ quotes = false }) {
  return (
    <section className={"stage float " + (quotes ? "quotes" : "details")}>
      <div className="pin">
        <div className="center">
          <Motif />
          <i aria-hidden="true">L</i>
          <small>{quotes ? "Örnek müşteri yorumları" : "Lavéra"}</small>
          <h2 className="letters">
            {quotes ? "Misafirlerimizin" : "Her detayda"}
            <br />
            <em>{quotes ? "kaleminden." : "keyif."}</em>
          </h2>
          {!quotes && (
            <p>
              Güneşin aynaya vurduğu o köşe, saçınıza değen ılık havlu, ojeyi
              seçerken verilen küçük bir mola. Bazen en güzel anlar aralarda
              saklı.
            </p>
          )}
        </div>
        {[6, 8, 11, 13].map((id, i) => (
          <div className="arch card" key={id}>
            {quotes ? (
              <blockquote>
                “{reviews[i][1]}”<strong>{reviews[i][0]}</strong>
              </blockquote>
            ) : (
              <Photo index={id} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
function Social() {
  return (
    <section className="stage social">
      <div className="pin">
        <small>Instagram</small>
        <h2 className="letters">
          Salondan <em>kareler.</em>
        </h2>
        <div className="rail">
          <div className="strip">
            {[7, 10, 12, 9, 5, 3, 1, 0, 8, 2].map((v) => (
              <Link key={v} to={"/galeri?foto=" + v}>
                <Photo index={v} />
                <span>
                  {photos[v]} <ArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
        <div className="socialFoot">
          {salon.instagram ? (
            <a href={"https://instagram.com/" + salon.instagram}>
              @{salon.instagram}
            </a>
          ) : (
            <span>Lavéra</span>
          )}
          <Link className="pill" to="/galeri">
            Galeriyi Aç <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function Home() {
  useMovement();
  return (
    <>
      <section className="start">
        <div className="hero">
          <div className="back">
            <Photo index={4} />
          </div>
          <div className="blinds">
            {Array.from({ length: 52 }, (_, i) => (
              <b key={i} />
            ))}
          </div>
          <div className="copy">
            <small>Kuaför & Güzellik Salonu</small>
            <h1>
              Kendinize
              <br />
              <em>bir an ayırın.</em>
            </h1>
            <Link className="pill" to="/randevu">
              Randevu Al <ArrowUpRight />
            </Link>
          </div>
          <button
            className="down"
            onClick={() =>
              document.querySelector(".story")?.scrollIntoView({
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            Aşağı Kaydır <ArrowDown />
          </button>
        </div>
      </section>
      <section className="story">
        <div className="pin">
          <small>Lavéra İstanbul</small>
          <Motif />
          <div className="arch window">
            <Photo index={3} />
          </div>
          <h2 className="letters">
            Size ayrılan <em>zaman.</em>
          </h2>
          <p>
            Galata’da ilk aynayı asarken aklımızda tek bir şey vardı. Kapıdan
            giren herkesin acele etmeden kendine vakit ayırabileceği bir salon.
          </p>
          <Link to="/salon">
            Hikâyemiz <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <Menu />
      <Floating />
      <section className="invite">
        <Photo index={3} />
        <div>
          <small>Galata & Nişantaşı</small>
          <h2 className="letters">
            İçeri <em>buyurun.</em>
          </h2>
          <Link className="pill" to="/salon">
            Salonu Keşfet <ArrowUpRight />
          </Link>
        </div>
      </section>
      <Social />
      <Floating quotes />
      <Contact />
    </>
  );
}
