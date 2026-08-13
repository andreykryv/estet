"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { CloseIcon, TelegramIcon, ViberIcon, ArrowUpRight } from "./icons";

type ServiceModalProps = {
  isOpen: boolean;
  serviceTitle: string;
  onClose: () => void;
};

export function ServiceModal({ isOpen, serviceTitle, onClose }: ServiceModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const requestTitle = `Расчет стоимости услуги: ${serviceTitle || "Кузовные работы"}`;

  return (
    <dialog
      ref={dialogRef}
      className="case-dialog service-modal-dialog"
      aria-labelledby="service-modal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="case-dialog-panel service-modal-panel">
        <button
          className="case-dialog-close"
          type="button"
          aria-label="Закрыть окно"
          onClick={onClose}
        >
          <CloseIcon />
        </button>

        <header className="service-modal-head">
          <span className="case-dialog-kicker">Заявка на расчет</span>
          <h3 id="service-modal-title" className="service-modal-subject">
            {requestTitle}
          </h3>
          <p className="service-modal-desc">
            Тема заявки уже подставлена. Выберите удобный мессенджер — мастер ответит в течение 10–15 минут и уточнит детали для расчета.
          </p>
        </header>

        <div className="service-modal-badge">
          <span>🎁 Bonus</span>
          <strong>Бесплатная полировка фар или мойка — при заказе ремонта сегодня</strong>
        </div>

        <div className="service-modal-actions">
          <a
            className="button service-modal-btn service-modal-tg"
            href={site.telegramUrl}
            target="_blank"
            rel="noreferrer"
          >
            <TelegramIcon /> Написать в Telegram
          </a>
          <a
            className="button service-modal-btn service-modal-viber"
            href={site.viberUrl}
          >
            <ViberIcon /> Написать в Viber
          </a>
        </div>

        <div className="service-modal-footer">
          <div className="service-modal-call">
            <small>Или позвоните напрямую мастеру:</small>
            <a href={site.phones[0].href}>
              <strong>{site.phones[0].label}</strong> <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
