"use client";

import { useEffect, useRef, useState } from "react";

type Testimonial = { name: string; src: string; poster: string };

function messageFrom(error: unknown) {
  return error instanceof Error ? error.message : "Could not send your message.";
}

export function HomeEnhancements() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const playerRef = useRef<HTMLVideoElement>(null);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);
  const [testimonial, setTestimonial] = useState<Testimonial | null>(null);

  useEffect(() => {
    async function submit(event: Event) {
      const form = event.target;
      if (
        !(form instanceof HTMLFormElement) ||
        !form.matches("[data-qf], [data-gate], [data-review-form]")
      ) return;

      event.preventDefault();
      event.stopImmediatePropagation();
      if (form.dataset.sending === "1") return;

      const button = form.querySelector<HTMLButtonElement>('[type="submit"]');
      const note = form.querySelector<HTMLElement>(
        "[data-qf-note], .review-form__note, [data-gate-note]",
      );
      const original = note?.textContent ?? "";
      const data = new FormData(form);
      data.set("_form", form.id || (form.matches("[data-review-form]") ? "video-review" : "website-form"));
      data.set("_page", location.pathname);
      if (form.dataset.title) data.set("_title", form.dataset.title);

      form.dataset.sending = "1";
      if (button) button.disabled = true;
      if (note) note.textContent = "Sending…";
      try {
        const response = await fetch("/form/submit.php", {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
          credentials: "same-origin",
        });
        const result = await response.json();
        if (!response.ok || !result.ok) {
          throw new Error(result.message || "Could not send your message.");
        }
        form.reset();
        form.classList.add("is-sent");
        if (note) note.textContent = result.message;
        if (form.matches("[data-gate]")) {
          const done = form.querySelector<HTMLElement>("[data-gate-done]");
          if (done) done.hidden = false;
          const message = form.querySelector<HTMLElement>("[data-gate-msg]");
          if (message) message.textContent = "Thanks for your interest.";
          if (note) note.textContent = "We received your request. This resource is not available for download yet.";
        }
      } catch (error) {
        form.classList.remove("is-sent");
        if (note) note.textContent = messageFrom(error) || original;
      } finally {
        form.dataset.sending = "0";
        if (button) button.disabled = false;
      }
    }

    function openTestimonial(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest<HTMLButtonElement>(".person__play");
      if (!button) return;
      const card = button.closest(".person--video");
      const source = card?.querySelector<HTMLSourceElement>("video source");
      if (!source) return;

      returnFocusRef.current = button;
      setTestimonial({
        name: card?.querySelector("figcaption b")?.textContent || "Partner",
        src: source.src,
        poster: card?.querySelector<HTMLVideoElement>("video")?.poster || "",
      });
      dialogRef.current?.showModal();
      requestAnimationFrame(() => { void playerRef.current?.play().catch(() => {}); });
    }

    document.addEventListener("submit", submit, true);
    document.addEventListener("click", openTestimonial);
    return () => {
      document.removeEventListener("submit", submit, true);
      document.removeEventListener("click", openTestimonial);
    };
  }, []);

  useEffect(() => {
    const selector = [
      "[data-fade]", "[data-hero-in]", ".nav > .nav__brand", ".nav > .nav__right",
      ".dhero__art > *", ".svc-stage", ".svc-hero .logos", ".simple-hero .logos",
    ].join(",");
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        const timer = setTimeout(() => {
          timers.delete(timer);
          if (!element.isConnected) return;
          const rect = element.getBoundingClientRect();
          if (rect.bottom <= 0 || rect.top >= innerHeight || getComputedStyle(element).visibility === "hidden") {
            observer.observe(element);
            return;
          }
          if (Number(getComputedStyle(element).opacity) < 0.98) {
            element.style.setProperty("opacity", "1", "important");
            element.style.removeProperty("transform");
          }
        }, 1800);
        timers.add(timer);
      }
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.01 });
    document.querySelectorAll(selector).forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="testimonial-modal"
      aria-label="Video testimonial"
      onClick={(event) => { if (event.target === dialogRef.current) dialogRef.current.close(); }}
      onClose={() => {
        playerRef.current?.pause();
        setTestimonial(null);
        returnFocusRef.current?.focus();
      }}
    >
      <div className="testimonial-modal__inner">
        <button className="testimonial-modal__close" type="button" aria-label="Close video" onClick={() => dialogRef.current?.close()}>×</button>
        <video ref={playerRef} controls playsInline preload="none" src={testimonial?.src} poster={testimonial?.poster} aria-label={testimonial ? `Video testimonial from ${testimonial.name}` : undefined} />
        <p className="testimonial-modal__name">{testimonial?.name}</p>
      </div>
    </dialog>
  );
}
