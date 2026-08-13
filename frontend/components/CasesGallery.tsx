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
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedCase && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedCase]);

  function closeDetails() {
    const dialog = dialogRef.current;

    if (dialog?.open) {
      dialog.close();
      return;
    }

    setSelectedCase(null);
  }

  return (
    <>
      <div className="portfolio-grid" data-reveal>
        {visibleCases.map((item, index) => (
          <article className="portfolio-card" key={item.id}>
            <div className="portfolio-comparison">
              <figure className="portfolio-shot">
                <Image
                  src={item.before}
                  alt={`${item.title}: исходный этап процесса`}
                  fill
                  priority={index === 0}
                  quality={90}
                  sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 25vw"
                />
                <figcaption>ДО</figcaption>
              </figure>

              <figure className="portfolio-shot">
                <Image
                  src={item.after}
                  alt={`${item.title}: следующий этап или результат`}
                  fill
                  priority={index === 0}
                  quality={90}
                  sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 25vw"
                />
                <figcaption>ПОСЛЕ</figcaption>
              </figure>
            </div>

            <div className="portfolio-card-copy">
              <div>
                <h3>{item.title}</h3>
                <p>{item.area}</p>
              </div>
              <button
                className="portfolio-details-button"
                type="button"
                aria-haspopup="dialog"
                aria-controls="case-details-dialog"
                onClick={() => setSelectedCase(item)}
              >
                Подробнее
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {cases.length > INITIAL_VISIBLE_CASES && (
        <div className="portfolio-more" data-reveal>
          <button
            className="button button-secondary"
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((current) => !current)}
          >
            {showAll ? "Скрыть" : "Смотреть больше"}
          </button>
        </div>
      )}

      <dialog
        id="case-details-dialog"
        className="case-dialog"
        ref={dialogRef}
        aria-labelledby="case-dialog-title"
        aria-describedby="case-dialog-summary"
        onClose={() => setSelectedCase(null)}
        onCancel={(event) => {
          event.preventDefault();
          closeDetails();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDetails();
        }}
      >
        {selectedCase && (
          <div className="case-dialog-panel">
            <button
              className="case-dialog-close"
              type="button"
              aria-label="Закрыть подробный просмотр"
              onClick={closeDetails}
            >
              <span aria-hidden="true">×</span>
            </button>

            <header className="case-dialog-head">
              <span className="case-dialog-kicker">До / После</span>
              <h3 id="case-dialog-title">{selectedCase.title}</h3>
              <p className="case-dialog-area">{selectedCase.area}</p>
              <p id="case-dialog-summary">{selectedCase.summary}</p>
            </header>

            <div className="case-dialog-comparison">
              <figure className="case-dialog-shot">
                <Image
                  src={selectedCase.before}
                  alt={`${selectedCase.title}: исходный этап процесса`}
                  fill
                  quality={90}
                  sizes="(max-width: 760px) 92vw, 45vw"
                />
                <figcaption>ДО</figcaption>
              </figure>

              <figure className="case-dialog-shot">
                <Image
                  src={selectedCase.after}
                  alt={`${selectedCase.title}: следующий этап или результат`}
                  fill
                  quality={90}
                  sizes="(max-width: 760px) 92vw, 45vw"
                />
                <figcaption>ПОСЛЕ</figcaption>
              </figure>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
