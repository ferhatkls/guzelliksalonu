import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  HashRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
  useParams,
} from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "./style.css";
import "./design.css";
import { useScroll } from "./movement";
import { Contact } from "./Contact";
import { covers } from "./salon";
import { More } from "./More";
import { Home, ServiceList, Photo } from "./Home";
import { Booking } from "./Booking";
import { salon, pages, photos, services } from "./salon";

function Logo() {
  return (
    <Link className="logo" to="/">
      {salon.name}
    </Link>
  );
}
function Book({ id = "" }) {
  return (
    <Link className="pill" to={"/randevu" + (id ? "?hizmet=" + id : "")}>
      Randevu Al <ArrowUpRight size={18} />
    </Link>
  );
}
function Header() {
  const [open, toggle] = useState(false);
  return (
    <header
      className={open ? "open" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <Logo />
      <nav>
        {Object.entries(pages).map(([url, title]) => (
          <NavLink key={url} onClick={() => toggle(false)} to={url}>
            {title}
          </NavLink>
        ))}
      </nav>
      <Book />
      <button
        className="toggle"
        aria-label="Menü"
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Gallery() {
  const [current, set] = useState(0);
  const search = useLocation().search;
  useEffect(() => {
    const q = new URLSearchParams(search).get("foto");
    if (q && photos[Number(q)]) {
      set(Number(q));
      dialog.current?.showModal();
    }
  }, [search]);
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <section className="wrap">
      <small>{salon.name}</small>
      <h1>Galeri</h1>
      <div className="grid">
        {photos.map((alt, i) => (
          <button
            className="frame"
            key={alt}
            onClick={() => {
              set(i);
              dialog.current?.showModal();
            }}
          >
            <Photo index={i} />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={photos[current]}
        onClick={() => dialog.current?.close()}
      >
        <Photo index={current} />
        <span className="legend">{photos[current]}</span>
        <button className="circle" aria-label="Kapat">
          <X />
        </button>
      </dialog>
    </section>
  );
}
function Detail({ page }: { page: "salon" | "iletisim" | "hizmet" }) {
  const { id } = useParams();
  const index = services.findIndex((s) => s.id === id);
  const service = services[index];
  if (page === "hizmet" && !service) return <Missing />;
  return (
    <section className="wrap split">
      <div className="frame">
        <Photo index={service ? covers[index] : 3} />
      </div>
      <div>
        <small>
          {service ? <Link to="/hizmetler">Tüm Hizmetler</Link> : salon.name}
        </small>
        {service ? (
          <>
            <h1>{service.name}</h1>
            <p>{service.body}</p>
            {service.items.map((item) => (
              <div className="row" key={item}>
                {item}
              </div>
            ))}
          </>
        ) : page === "salon" ? (
          <>
            <h1>Salonumuz</h1>
            <p>
              Galata ve Nişantaşı salonlarımızda her randevu kısa bir sohbetle
              başlıyor. Saçınızı en çok hangi hâliyle seviyorsunuz? Cilt
              bakımında nelerden vazgeçemiyorsunuz?
            </p>
            <p>
              İster küçük bir değişiklik ister özel bir güne hazırlık için
              gelin, uygulamaya başlamadan önce tüm adımları birlikte
              belirliyoruz.
            </p>
          </>
        ) : (
          <>
            <h1>İletişim</h1>
            <p>{salon.city}</p>
            <div className="row">{salon.hours}</div>
            <div className="row">Pazar günleri kapalıyız.</div>
            {salon.phone ? (
              <a href={"tel:+" + salon.phone}>+{salon.phone}</a>
            ) : (
              <p>
                Bu örnek salonda randevu adımlarını deneyebilir ve talebinizi
                önizleyebilirsiniz.
              </p>
            )}
          </>
        )}
        <Book id={id} />
      </div>
    </section>
  );
}
function Missing() {
  return (
    <section className="wrap">
      <h1>Sayfa bulunamadı</h1>
      <Link to="/">Ana sayfaya dön</Link>
    </section>
  );
}
function Site() {
  const { pathname } = useLocation();
  useScroll(pathname);
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title =
      (pages[pathname as keyof typeof pages] ??
        services.find((s) => pathname.endsWith("/" + s.id))?.name ??
        "Randevu") +
      " | " +
      salon.name;
  }, [pathname]);
  return (
    <div className={pathname === "/" ? "home" : ""}>
      <Header key={"nav" + pathname} />
      <main key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/salon" element={<Detail page="salon" />} />
          <Route
            path="/hizmetler"
            element={
              <section className="wrap">
                <small>{salon.name}</small>
                <h1>Hizmetlerimiz</h1>
                <ServiceList />
              </section>
            }
          />
          <Route path="/hizmetler/:id" element={<Detail page="hizmet" />} />
          <Route path="/galeri" element={<Gallery />} />
          <Route path="/iletisim" element={<Detail page="iletisim" />} />
          <Route path="/randevu" element={<Booking />} />
          <Route path="*" element={<Missing />} />
        </Routes>
        {pathname !== "/" && <More path={pathname} />}
        {pathname === "/iletisim" && <Contact />}
      </main>
      <footer>
        <Logo />
        <aside>
          {Object.entries(pages).map(([url, title]) => (
            <Link key={url} to={url}>
              {title}
            </Link>
          ))}
        </aside>
        <aside>
          Galata · Nişantaşı<span>{salon.hours}</span>
          <span>© Lavéra · Örnek salon</span>
        </aside>
        <Book />
      </footer>
    </div>
  );
}
const Router = location.protocol === "file:" ? HashRouter : BrowserRouter;
createRoot(document.getElementById("root")!).render(
  <Router>
    <Site />
  </Router>,
);
