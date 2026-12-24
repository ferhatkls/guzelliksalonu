import { useLayoutEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });
export function useScroll(path: string) {
  useLayoutEffect(() => {
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const header = document.querySelector("header")!;
    const update = () => header.classList.toggle("solid", scrollY > 40);
    update();
    window.addEventListener("scroll", update);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion:no-preference)", () => {
      const lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: false });
      lenis.on("scroll", () => ScrollTrigger.update());
      return () => lenis.destroy();
    });
    return () => {
      media.revert();
      window.removeEventListener("scroll", update);
    };
  }, [path]);
}
export function useMovement() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    let live = true;
    document.fonts.ready.then(() => {
      if (!live) return;
      media.add("(prefers-reduced-motion:no-preference)", () => {
        const timeline = (
          trigger: string | Element,
          start = "top top",
          end = "bottom bottom",
        ) =>
          gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger,
              start,
              end,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        timeline(".start")
          .to(".back", { scale: 1.1, duration: 1 }, 0)
          .to(".copy,.down", { yPercent: -65, opacity: 0, duration: 0.68 }, 0)
          .to(".blinds b", { scaleX: 1, stagger: 0.012, duration: 0.35 }, 0);
        timeline(".story", "top bottom", "top top").from(".story", {
          borderTopLeftRadius: "50vw",
          borderTopRightRadius: "50vw",
        });
        timeline(".story", "top 44%", "top -55%")
          .from(
            ".window",
            {
              clipPath: "inset(42% 42% 0% 42% round 50vw 50vw 0 0)",
              scale: 0.68,
              duration: 1,
            },
            0,
          )
          .from(".window .photo", { scale: 1.4, duration: 1 }, 0);
        gsap.utils.toArray<HTMLElement>(".letters").forEach((h) => {
          const split = SplitText.create(h, {
            type: "words,chars",
            tag: "span",
          });
          const stage = h.closest(".float,.story");
          const tl = stage
            ? timeline(
                stage,
                stage.matches(".story") ? "top -16%" : "top 46%",
                stage.matches(".story") ? "top -59%" : "top -14%",
              )
            : timeline(h, "top 97%", "top 58%");
          gsap.set(split.chars, { opacity: 0, yPercent: 33 });
          tl.to(split.chars, { opacity: 1, yPercent: 0, stagger: 0.045 });
        });
        gsap.utils
          .toArray<SVGElement>('.pin svg[aria-hidden="true"][width="56"]')
          .forEach((icon) => {
            timeline(icon.closest("section")!, "top 95%", "top 28%").fromTo(
              icon,
              { opacity: 0, scale: 0.5, rotation: -18 },
              { opacity: 1, scale: 1, rotation: 0 },
            );
          });
        gsap.set(".menu a", { opacity: 0, x: -42 });
        timeline(".menu", "top 82%", "top 8%").to(".menu a", {
          opacity: 1,
          x: 0,
          stagger: 0.12,
        });
        ScrollTrigger.create({
          trigger: ".menu",
          start: "top top",
          end: "bottom bottom",
          onUpdate: (t) => {
            window.dispatchEvent(
              new CustomEvent("service", {
                detail: Math.min(3, Math.floor(t.progress * 4)),
              }),
            );
          },
        });
        for (const selector of [".details", ".quotes"]) {
          const tl = timeline(selector);
          tl.to(
            selector + " i",
            { xPercent: 35, yPercent: -22, duration: 5 },
            0,
          );
          gsap.utils
            .toArray<HTMLElement>(selector + " .card")
            .forEach((card, i) => {
              const photo = selector === ".details";
              const x = [9, 72, 25, 58][i];
              gsap.set(card, { left: x + "%", xPercent: -x });
              tl.fromTo(
                card,
                { y: () => innerHeight, rotation: i % 2 ? 5 : -5 },
                {
                  y: () =>
                    photo
                      ? innerHeight * 0.52 - card.offsetHeight / 2
                      : innerHeight * 0.43 - card.offsetHeight / 2,
                  rotation: photo ? (i - 1.5) * 6 : 0,
                  duration: 1.12 - i * 0.064,
                },
                0.25 + i * 0.77,
              );
              if (photo)
                tl.to(
                  card,
                  { left: 39 + i * 8 + "%", xPercent: -50, duration: 0.65 },
                  1.38 + i * 0.77,
                );
              tl.to(
                card,
                {
                  y: () => -card.offsetHeight - 100,
                  duration: 0.84 + i * 0.04,
                },
                photo ? 4.5 + i * 0.18 : 1.74 + i * 0.77,
              );
            });
        }
        timeline(".invite", "top bottom", "bottom top").fromTo(
          ".invite .photo",
          { yPercent: -10, scale: 1.14 },
          { yPercent: 10, scale: 1.01 },
        );
        timeline(".invite", "top 85%", "top 10%").from(".invite", {
          clipPath: "inset(10% 14% round 4vw)",
        });
        const rail = document.querySelector<HTMLElement>(".rail")!;
        const strip = rail.firstElementChild as HTMLElement;
        let drag = 0,
          ignoreClick = false;
        const prevent = (e: MouseEvent) => {
          if (ignoreClick) {
            e.preventDefault();
            e.stopPropagation();
            ignoreClick = false;
          }
        };
        const track = timeline(".social").to(strip, {
          x: () => -(strip.scrollWidth - rail.clientWidth),
        });
        const start = (e: PointerEvent) => {
          ignoreClick = false;
          drag = e.clientX;
        };
        const end = (e: PointerEvent) => {
          const dx = drag - e.clientX;
          if (Math.abs(dx) < 35) return;
          ignoreClick = true;
          const t = track.scrollTrigger!;
          const progress = gsap.utils.clamp(
            0,
            1,
            t.progress + (dx / (strip.scrollWidth - rail.clientWidth)) * 1.5,
          );
          window.scrollTo(0, t.start + progress * (t.end - t.start));
        };
        rail.addEventListener("click", prevent, true);
        rail.addEventListener("pointerdown", start);
        rail.addEventListener("pointerup", end);
        gsap.set(".strip a", { clipPath: "inset(0 100% 0 0)" });
        timeline(".social", "top 70%", "top 5%")
          .to(".strip a", { clipPath: "inset(0 0% 0 0)", stagger: 0.045 })
          .from(".socialFoot", { y: 30, opacity: 0 }, 0.25);
        gsap.set(".contact form>*", {
          clipPath: "inset(0 100% 0 0)",
          opacity: 0.2,
        });
        timeline(".contact", "top 95%", "top 4%").to(".contact form>*", {
          clipPath: "inset(0 0% 0 0)",
          opacity: 1,
          stagger: 0.07,
        });
        gsap.set("footer>*", { y: 16, opacity: 0 });
        timeline("footer", "top bottom", "bottom 105%")
          .from("footer", { y: 70 })
          .to("footer>*", { y: 0, opacity: 1, stagger: 0.08 }, 0);
        ScrollTrigger.refresh();
        return () => {
          rail.removeEventListener("click", prevent, true);
          rail.removeEventListener("pointerdown", start);
          rail.removeEventListener("pointerup", end);
        };
      });
    });
    return () => {
      live = false;
      media.revert();
    };
  }, []);
}
