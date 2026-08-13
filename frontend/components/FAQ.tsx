"use client";

import { useState } from "react";
import { site } from "@/content/site";

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {site.faq.map((item, index) => {
        const isOpen = open === index;
        return (
          <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={item.question}>
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : index)}>
              <span>{item.question}</span><i>{isOpen ? "−" : "+"}</i>
            </button>
            <div className="faq-answer" aria-hidden={!isOpen}><p>{item.answer}</p></div>
          </div>
        );
      })}
    </div>
  );
}
