import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { salon, services } from "./salon";

export function Booking() {
  const [params] = useSearchParams();
  const [message, set] = useState("");
  const [copied, copy] = useState(false);
  const today = new Date().toLocaleDateString("sv-SE");
  return (
    <section className="wrap split">
      <div>
        <small>{salon.name}</small>
        <h1>
          Randevu <em>alın.</em>
        </h1>
        <p>
          Size uygun günü seçin. Randevunuz salonumuzun onayıyla kesinleşir.
        </p>
        {!salon.phone && (
          <p>Örnek randevu akışı. Mesajınız yalnızca bu ekranda hazırlanır.</p>
        )}
      </div>
      <form
        onChange={() => {
          set("");
          copy(false);
        }}
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const date = String(data.get("date")).split("-").reverse().join(".");
          set(
            "Merhaba, ben " +
              String(data.get("name")).trim() +
              ". " +
              String(data.get("branch")) +
              " şubenizde " +
              date +
              " tarihinde " +
              data.get("time") +
              " için " +
              data.get("service") +
              " randevusu almak istiyorum. Uygun saatiniz var mı?",
          );
        }}
      >
        <label>
          Adınız
          <input
            name="name"
            autoComplete="given-name"
            required
            pattern=".*\S.*"
          />
        </label>
        <label>
          Şube
          <select name="branch">
            {salon.branches.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label>
          Hizmet
          <select
            name="service"
            defaultValue={
              services.find((s) => s.id === params.get("hizmet"))?.name
            }
          >
            {services.map((s) => (
              <option key={s.id}>{s.name}</option>
            ))}
          </select>
        </label>
        <label>
          Tarih
          <input
            name="date"
            type="date"
            min={today}
            required
            onChange={(e) =>
              e.target.setCustomValidity(
                e.target.valueAsDate?.getUTCDay() === 0
                  ? "Pazar günü kapalıyız."
                  : "",
              )
            }
          />
        </label>
        <label>
          Saat tercihi
          <select name="time">
            <option>09.00 – 12.00</option>
            <option>12.00 – 15.00</option>
            <option>15.00 – 19.00</option>
          </select>
        </label>
        {message ? (
          <div aria-live="polite">
            <p>{message}</p>
            {salon.phone ? (
              <a
                className="pill"
                href={
                  "https://wa.me/" +
                  salon.phone +
                  "?text=" +
                  encodeURIComponent(message)
                }
              >
                WhatsApp’a Geç <ArrowUpRight />
              </a>
            ) : (
              <button
                type="button"
                className="pill"
                onClick={async () => {
                  await navigator.clipboard.writeText(message);
                  copy(true);
                }}
              >
                {copied ? "Kopyalandı" : "Mesajı Kopyala"}
              </button>
            )}
          </div>
        ) : (
          <button className="pill">
            Mesajı Hazırla <ArrowUpRight />
          </button>
        )}
      </form>
    </section>
  );
}
