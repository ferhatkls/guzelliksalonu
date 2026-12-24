import { useState } from "react";
import { salon, services } from "./salon";
import { ArrowUpRight } from "lucide-react";
export function Contact() {
  const [msg, set] = useState("");
  return (
    <section className="contact">
      <div>
        <small>İletişim</small>
        <h2 className="letters">
          Bize <em>yazın.</em>
        </h2>
        <p>{salon.hours}</p>
      </div>
      <form
        onChange={() => set("")}
        onSubmit={(e) => {
          e.preventDefault();
          const d = new FormData(e.currentTarget);
          set(
            Array.from(d.entries())
              .map(([k, v]) => k + " — " + v)
              .join("\n"),
          );
        }}
      >
        <label>
          Ad soyad
          <input name="Ad" autoComplete="name" required pattern=".*\S.*" />
        </label>
        <label>
          Telefon
          <input
            name="Telefon"
            type="tel"
            autoComplete="tel"
            pattern="[0-9 +]{10,18}"
            required
          />
        </label>
        <label>
          E-posta
          <input name="E-posta" type="email" autoComplete="email" required />
        </label>
        <label>
          Şube
          <select name="Şube">
            {salon.branches.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Hizmet
          <select name="Hizmet">
            {services.map((s) => (
              <option key={s.id}>{s.name}</option>
            ))}
          </select>
        </label>
        <label>
          Mesaj
          <textarea name="Mesaj" required rows={2} />
        </label>
        {msg ? (
          <div role="status">
            <p>{msg}</p>
            {salon.phone ? (
              <a
                className="pill"
                href={
                  "https://wa.me/" +
                  salon.phone +
                  "?text=" +
                  encodeURIComponent(msg)
                }
              >
                WhatsApp ile gönder
              </a>
            ) : (
              <strong>Önizleme hazır. Demo modunda mesaj gönderilmez.</strong>
            )}
          </div>
        ) : (
          <button className="pill">
            {salon.phone ? "Gönder" : "Mesajı Önizle"} <ArrowUpRight />
          </button>
        )}
      </form>
    </section>
  );
}
