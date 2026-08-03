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

const INITIAL_VISIBLE_CASES = 4;

export function CasesGallery({ cases }: CasesGalleryProps) {
  const [showAll, setShowAll] = useState(false);
  const [selectedCase, setSelectedCase] = useState<CaseItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const visibleCases = showAll ? cases : cases.slice(0, INITIAL_VISIBLE_CASES);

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
        {visibleCases.map((item, index) => (
          <article className="case-card" key={item.id} data-reveal>
            <button type="button" className="case-card-button" onClick={() => setSelectedCase(item)} aria-label={`Открыть кейс ${item.title}`}>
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
                <span>РАБОТА {String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.area}</p>
                <i aria-hidden="true">↗</i>
              </div>
            </button>
          </article>
        ))}
      </div>

      {cases.length > INITIAL_VISIBLE_CASES && (
        <div className="case-more" data-reveal>
          <button className="button button-outline" type="button" aria-expanded={showAll} onClick={() => setShowAll((current) => !current)}>
            {showAll ? "Скрыть дополнительные кейсы" : "Открыть полный каталог работ"}
          </button>
        </div>
      )}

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
