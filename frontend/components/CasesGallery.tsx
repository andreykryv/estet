"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type CaseItem = {
  readonly id: string;
  readonly title: string;
  readonly area: string;
  readonly summary: string;
  readonly before: string;
  readonly after: string;
};

type CasesGalleryProps = {
  cases: readonly CaseItem[];
};

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function CasesGallery({ cases }: CasesGalleryProps) {
  const [selectedCase, setSelectedCase] = useState<CaseItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selectedCase && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [selectedCase]);

  function closeDialog() {
    if (dialogRef.current?.open) dialogRef.current.close();
    setSelectedCase(null);
  }

  return (
    <>
      <div className="case-catalog" id="cases-catalog">
        {cases.map((item, index) => (
          <article className="case-card" key={item.id} data-reveal>
            <button type="button" className="case-card-button" onClick={() => setSelectedCase(item)} aria-label={`Открыть проект ${item.title}`}>
              <div className="case-card-images">
                <figure>
                  <Image src={item.before} alt={`${item.title} до восстановления`} fill priority={index === 0} sizes="(max-width: 760px) 50vw, 25vw" />
                  <figcaption>ДО</figcaption>
                </figure>
                <figure>
                  <Image src={item.after} alt={`${item.title} после восстановления`} fill priority={index === 0} sizes="(max-width: 760px) 50vw, 25vw" />
                  <figcaption>ПОСЛЕ</figcaption>
                </figure>
              </div>
              <div className="case-card-copy">
                <span>ТИП ПОВРЕЖДЕНИЯ</span>
                <h3>{item.area}</h3>
                <p>{item.title}</p>
                <b>СМОТРЕТЬ ПРОЕКТ <Arrow /></b>
              </div>
            </button>
          </article>
        ))}
      </div>

      <div className="case-more" data-reveal>
        <a className="button button-outline" href="#cases-catalog">СМОТРЕТЬ ВСЕ ПРОЕКТЫ</a>
      </div>

      <dialog
        className="case-dialog"
        ref={dialogRef}
        onClose={() => setSelectedCase(null)}
        onCancel={(event) => {
          event.preventDefault();
          closeDialog();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
      >
        {selectedCase && (
          <div className="case-dialog-panel">
            <button className="case-dialog-close" type="button" aria-label="Закрыть" onClick={closeDialog}>×</button>
            <header>
              <span>ОТЧЁТ О ВОССТАНОВЛЕНИИ</span>
              <h3>{selectedCase.title}</h3>
              <p>{selectedCase.area}</p>
              <strong>{selectedCase.summary}</strong>
            </header>
            <div className="case-dialog-grid">
              <figure>
                <Image src={selectedCase.before} alt={`${selectedCase.title} до восстановления`} fill sizes="(max-width: 760px) 92vw, 45vw" />
                <figcaption><span>01</span> ДО</figcaption>
              </figure>
              <figure>
                <Image src={selectedCase.after} alt={`${selectedCase.title} после восстановления`} fill sizes="(max-width: 760px) 92vw, 45vw" />
                <figcaption><span>02</span> ПОСЛЕ</figcaption>
              </figure>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
