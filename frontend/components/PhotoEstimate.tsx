"use client";

import Image from "next/image";
import { useState } from "react";
import type { ChangeEvent, MouseEvent, ReactNode } from "react";
import { site } from "@/content/site";

const MAX_FILES = 8;
const TELEGRAM_URL = process.env.NEXT_PUBLIC_TELEGRAM_URL?.trim() ?? "";
const VIBER_URL = process.env.NEXT_PUBLIC_VIBER_URL?.trim() ?? "";

function PhotoIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7.5h3.2l1.3-2h7l1.3 2H20v11H4v-11Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="12" cy="13" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m3.8 11.3 15.9-6.2c.8-.3 1.5.2 1.2 1.5l-2.7 12.8c-.2.9-.8 1.1-1.5.7l-4.2-3.1-2 1.9c-.2.2-.4.4-.8.4l.3-4.3 7.9-7.1c.3-.3-.1-.5-.5-.2L7.7 13.8l-4.1-1.3c-.9-.3-.9-.9.2-1.2Z" fill="currentColor" />
    </svg>
  );
}

function ViberIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.5c5 0 8.5 3.2 8.5 7.6 0 2.9-1.6 5.4-4.2 6.7l.7 3-3.4-2.1c-.5.1-1 .1-1.6.1-5 0-8.5-3.2-8.5-7.7S7 3.5 12 3.5Z" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" />
      <path d="M9 7.9c.2-.2.5-.3.8-.1l1.2 1.6c.2.3.2.6 0 .8l-.6.6c.7 1.4 1.8 2.5 3.2 3.2l.6-.6c.2-.2.6-.2.8 0l1.6 1.2c.3.2.3.6.1.8l-.7.8c-.4.4-1 .6-1.5.4-3.7-1.1-6.6-4-7.7-7.7-.2-.6 0-1.2.4-1.5l.8-.7Z" fill="currentColor" />
      <path d="M13.1 7.2c2 .3 3.5 1.8 3.8 3.8M13.2 9.2c.9.2 1.5.8 1.7 1.7" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.2 4.5 9.7 8 8.2 9.7c1.3 2.7 3.4 4.8 6.1 6.1l1.7-1.5 3.5 2.5-.8 2.7c-.2.7-.9 1.1-1.6 1-7.1-1-12.6-6.5-13.6-13.6-.1-.7.3-1.4 1-1.6l2.7-.8Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type MessengerLinkProps = {
  href: string;
  className: string;
  label: string;
  children: ReactNode;
};

function MessengerLink({ href, className, label, children }: MessengerLinkProps) {
  function preventMissingLink(event: MouseEvent<HTMLAnchorElement>) {
    if (!href) event.preventDefault();
  }

  return (
    <a
      className={`booking-cta ${className}${href ? "" : " is-disabled"}`}
      href={href || "#"}
      target={href ? "_blank" : undefined}
      rel={href ? "noreferrer" : undefined}
      aria-label={label}
      aria-disabled={!href}
      tabIndex={href ? 0 : -1}
      title={href ? undefined : "Добавьте ссылку в переменные окружения проекта"}
      onClick={preventMissingLink}
    >
      {children}
    </a>
  );
}

export function PhotoEstimate() {
  const [files, setFiles] = useState<File[]>([]);
  const [fileStatus, setFileStatus] = useState("");

  async function handleFilesChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(event.currentTarget.files ?? []).slice(0, MAX_FILES);
    setFiles(selectedFiles);

    if (!selectedFiles.length) {
      setFileStatus("");
      return;
    }

    const shareData = {
      files: selectedFiles,
      title: "Фото повреждения автомобиля",
      text: "Фото для предварительной оценки в ESTET AUTOPLUS"
    };

    if (typeof navigator !== "undefined" && navigator.share && (!navigator.canShare || navigator.canShare(shareData))) {
      try {
        await navigator.share(shareData);
        setFileStatus("Фотографии переданы в выбранное приложение.");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          setFileStatus("Отправка отменена. Можно выбрать Telegram или Viber.");
          return;
        }
      }
    }

    setFileStatus("Фотографии выбраны. Отправьте их через Telegram или Viber.");
  }

  return (
    <div className="booking-module" data-reveal>
      <div className="booking-copy">
        <div className="booking-meta">
          <span>ЗАПИСЬ НА РЕМОНТ</span>
          <b>ПРЕДВАРИТЕЛЬНАЯ ОЦЕНКА / 04</b>
        </div>

        <h2>
          УЗНАЙТЕ <em>ПРЕДВАРИТЕЛЬНУЮ СТОИМОСТЬ РЕМОНТА</em> ДО ВИЗИТА — ПРИШЛИТЕ ФОТО ПОВРЕЖДЕНИЙ
        </h2>

        <p className="booking-lead">
          Сделайте общий кадр, крупный план и несколько ракурсов. Антон изучит повреждение, подскажет возможный способ ремонта и скажет, нужен ли осмотр.
        </p>

        <ul className="booking-photo-guide" aria-label="Какие фотографии нужны">
          <li><span>01</span><b>Общий вид автомобиля</b></li>
          <li><span>02</span><b>Повреждение крупным планом</b></li>
          <li><span>03</span><b>Зазоры и места крепления</b></li>
        </ul>

        <div className="booking-cta-row" aria-label="Способы отправить фотографии">
          <div className="booking-photo-action">
            <input
              id="damage-photos"
              name="photos"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
              multiple
              onChange={handleFilesChange}
            />
            <label className="booking-cta booking-cta-primary" htmlFor="damage-photos">
              <PhotoIcon />
              <span>{files.length ? `Выбрано: ${files.length}` : "Отправить фото"}</span>
            </label>
          </div>

          <MessengerLink href={TELEGRAM_URL} className="booking-cta-telegram" label="Открыть Telegram">
            <TelegramIcon />
            <span>В Telegram</span>
          </MessengerLink>

          <MessengerLink href={VIBER_URL} className="booking-cta-viber" label="Открыть Viber">
            <ViberIcon />
            <span>В Viber</span>
          </MessengerLink>
        </div>

        {fileStatus && (
          <p className="booking-file-note" role="status" aria-live="polite">
            {fileStatus}
          </p>
        )}

        <div className="booking-direct">
          <PhoneIcon />
          <span>Удобнее обсудить голосом?</span>
          <a href={site.phone.href}>{site.phone.label}</a>
          <small>{site.hours}</small>
        </div>
      </div>

      <div className="booking-phone-stage" aria-label="Пример консультации по фотографиям">
        <div className="booking-phone">
          <div className="booking-phone-screen">
            <div className="phone-statusbar">
              <b>13:04</b>
              <span>● ● ●</span>
            </div>

            <header className="phone-chat-head">
              <button type="button" tabIndex={-1} aria-hidden="true">‹</button>
              <div>
                <strong>ESTET AUTOPLUS</strong>
                <small>центр восстановления</small>
              </div>
              <span>EA+</span>
            </header>

            <div className="phone-chat-day">Сегодня</div>

            <div className="phone-chat" role="log" aria-label="Переписка с клиентом">
              <article className="phone-message is-client">
                <p>Здравствуйте. На парковке задели правый бок: дверь и порог заметно вмяты, детали держатся на месте. Прикладываю фото. Можно предварительно оценить ремонт?</p>
                <figure>
                  <Image src="/images/cases/jaguar-fpace-before.webp" alt="Автомобиль с повреждённой правой боковиной до кузовного ремонта" fill sizes="280px" />
                </figure>
                <time>12:46</time>
              </article>

              <article className="phone-message is-service">
                <p>Добрый день. Фото получили, спасибо. Для предварительной оценки информации достаточно.</p>
                <time>12:48 ✓✓</time>
              </article>

              <article className="phone-message is-service">
                <p>Оптимальный сценарий — сохранить заводские детали: восстановить форму крыла, отремонтировать бампер и крепления, затем подготовить и окрасить повреждённые элементы.</p>
                <time>12:49 ✓✓</time>
              </article>

              <article className="phone-message is-service">
                <p>Чтобы точно определить объём работ, приглашаем вас на осмотр автомобиля в нашем сервисе. Когда вам будет удобно приехать?</p>
                <time>12:50 ✓✓</time>
              </article>
            </div>

            <div className="phone-chat-input" aria-hidden="true">
              <span>＋</span>
              <p>Сообщение</p>
              <b>↗</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
