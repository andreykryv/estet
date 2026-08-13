"use client";

import Image from "next/image";
import { useState } from "react";
import { ServiceModal } from "./ServiceModal";

type Service = {
  readonly title: string;
  readonly requestTitle: string;
  readonly text: string;
  readonly image: string;
  readonly alt: string;
};

export function ServiceCalcCTA() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className="services-section-calc-button"
        type="button"
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
      >
        <span>Рассчитать стоимость</span>
        <span className="services-section-calc-arrow" aria-hidden="true">→</span>
      </button>
      <ServiceModal
        isOpen={isOpen}
        serviceTitle="Кузовные работы"
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}

export function ServicesGrid({ services }: { services: readonly Service[] }) {
  return (
    <div className="service-grid">
      {services.map((service, index) => (
        <article className="service-card" key={service.title} data-reveal>
          <span className="service-card-index">0{index + 1}</span>
          <span className="service-card-image">
            <Image
              src={service.image}
              alt={service.alt}
              fill
              sizes="(max-width: 760px) 100vw, (max-width: 1120px) 50vw, 33vw"
            />
          </span>
          <span className="service-card-copy">
            <span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </span>
          </span>
        </article>
      ))}
    </div>
  );
}
