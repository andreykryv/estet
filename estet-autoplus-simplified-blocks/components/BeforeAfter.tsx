"use client";

import Image from "next/image";
import { useState } from "react";

type BeforeAfterProps = {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  eyebrow?: string;
  title?: string;
  initialPosition?: number;
  priority?: boolean;
  showCaption?: boolean;
};

export function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  eyebrow = "Реальная работа",
  title = "Сравните состояние автомобиля до и после ремонта",
  initialPosition = 52,
  priority = false,
  showCaption = true
}: BeforeAfterProps) {
  const [position, setPosition] = useState(initialPosition);

  return (
    <div
      className="before-after"
      style={{ "--split": `${position}%` } as React.CSSProperties}
    >
      <div className="ba-layer ba-before">
        <Image
          src={beforeSrc}
          alt={beforeAlt}
          fill
          priority={priority}
          quality={100}
          sizes="
            (max-width: 560px) 100vw,
            (max-width: 900px) 90vw,
            (max-width: 1400px) 50vw,
            600px
          "
        />

        <span>до</span>
      </div>

      <div className="ba-layer ba-after">
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          priority={priority}
          quality={100}
          sizes="
            (max-width: 560px) 100vw,
            (max-width: 900px) 90vw,
            (max-width: 1400px) 50vw,
            600px
          "
        />

        <span>после</span>
      </div>

      <div className="ba-divider" aria-hidden="true">
        <i />
      </div>

      <input
        type="range"
        min="8"
        max="92"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label="Сравнить фотографии до и после"
      />

      {showCaption && (
        <div className="ba-caption">
          <small>{eyebrow}</small>
          <strong>{title}</strong>
        </div>
      )}
    </div>
  );
}