"use client";

import Image from "next/image";
import { FormEvent, useRef, useState } from "react";
import { site } from "@/content/site";

const MAX_FILES = 8;
const API_ROOT = process.env.NEXT_PUBLIC_API_URL ?? "/api";

type SubmitState = "idle" | "sending" | "success" | "error";

function UploadMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14v5h14v-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function PhotoEstimate() {
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!files.length) {
      setSubmitState("error");
      setMessage("Добавьте хотя бы одну фотографию повреждения.");
      fileRef.current?.focus();
      return;
    }

    setSubmitState("sending");
    setMessage("Передаём данные в центр восстановления…");

    const form = event.currentTarget;
    const data = new FormData(form);
    data.delete("photos");
    files.forEach((file) => data.append("photos[]", file));
    data.set("source", "website-premium-motorsport");
    data.set("consent", "true");

    try {
      const response = await fetch(`${API_ROOT}/estimate`, {
        method: "POST",
        body: data
      });
      const payload = await response.json().catch(() => null) as { message?: string } | null;

      if (!response.ok) {
        throw new Error(payload?.message || "Сервер не принял заявку.");
      }

      setSubmitState("success");
      setMessage(payload?.message || "Фотографии получены. Мы свяжемся с вами для уточнения деталей.");
      formRef.current?.reset();
      setFiles([]);
    } catch (error) {
      setSubmitState("error");
      setMessage(error instanceof Error ? error.message : "Не удалось отправить заявку. Позвоните нам напрямую.");
    }
  }

  return (
    <div className="estimate-module">
      <div className="estimate-visual" data-reveal>
        <div className="estimate-visual-head">
          <span>REMOTE DIAGNOSTICS</span>
          <b>PHOTO INTAKE / 01</b>
        </div>
        <div className="estimate-image-stack">
          <figure className="estimate-image estimate-image-main">
            <Image src={site.cases[1].before} alt="Повреждение автомобиля для предварительной оценки" fill sizes="(max-width: 900px) 100vw, 42vw" />
            <figcaption>INPUT FRAME / DAMAGE VIEW</figcaption>
          </figure>
          <figure className="estimate-image estimate-image-detail">
            <Image src={site.cases[3].before} alt="Крупный план повреждения кузовной панели" fill sizes="180px" />
            <figcaption>DETAIL 02</figcaption>
          </figure>
        </div>
        <div className="estimate-instructions">
          <span>01 Общий вид</span>
          <span>02 Крупный план</span>
          <span>03 Несколько ракурсов</span>
        </div>
      </div>

      <form className="estimate-form" ref={formRef} onSubmit={handleSubmit} data-reveal>
        <div className="section-label">
          <span>BOOK SERVICE</span>
          <i>GARAGE 01</i>
        </div>
        <h2>Отправьте фото повреждения</h2>
        <p className="estimate-lead">Получим исходные данные, определим возможный сценарий ремонта и согласуем осмотр. Финальная стоимость подтверждается после дефектовки.</p>

        <label className="field">
          <span>Контакт для связи *</span>
          <input name="contact" type="text" required maxLength={120} placeholder="Телефон или мессенджер" autoComplete="tel" />
        </label>

        <label className="field">
          <span>Автомобиль</span>
          <input name="vehicle" type="text" maxLength={160} placeholder="Марка, модель, год" autoComplete="off" />
        </label>

        <label className="field field-textarea">
          <span>Что произошло</span>
          <textarea name="comment" maxLength={2000} rows={4} placeholder="Кратко опишите повреждение и удобное время для связи" />
        </label>

        <div className="upload-zone">
          <input
            ref={fileRef}
            id="damage-photos"
            name="photos"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
            multiple
            required
            onChange={(event) => setFiles(Array.from(event.currentTarget.files ?? []).slice(0, MAX_FILES))}
          />
          <label htmlFor="damage-photos">
            <UploadMark />
            <span>
              <strong>{files.length ? `${files.length} фото выбрано` : "Добавить фотографии"}</strong>
              <small>JPG, PNG, WebP, HEIC · до {MAX_FILES} файлов</small>
            </span>
            <b>SELECT</b>
          </label>
        </div>

        <label className="consent-field">
          <input name="consent" type="checkbox" required value="true" />
          <span>Согласен на обработку контактных данных для ответа на обращение.</span>
        </label>
        <input className="honeypot" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <button className="button button-primary estimate-submit" type="submit" disabled={submitState === "sending"}>
          {submitState === "sending" ? "Передаём данные…" : "Отправить в GARAGE 01"}
        </button>

        {message && (
          <p className={`estimate-status is-${submitState}`} role="status" aria-live="polite">{message}</p>
        )}

        <div className="estimate-direct">
          <span>DIRECT CONTACT</span>
          <a href={site.phone.href}>{site.phone.label}</a>
        </div>
      </form>
    </div>
  );
}
