import { Dir } from "fs";
import Image from "next/image";

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

const heroStats = [
  { value: "100%", label: "попадание в цвет" },
  { value: "12", label: "Официальная гарантия" },
  { value: "1200", label: "восстановленных авто" }
] as const;

export function HeroBeforeAfter() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-copy-panel">
          <div className="hero-kicker">
            <i />
            <span>МИНСК</span>
            <b>·</b>
            <span>КУЗОВНОЙ ЦЕНТР</span>
            <b>·</b>
            <span>GARAGE 01</span>
          </div>

          <h1 className="hero-brand" id="hero-title" aria-label="Estet Autoplus">
            <strong>Технологичный</strong>
            <span> кузовной ремонт и покраска авто в</span>
            <strong>Минске</strong>
            <span> под ключ
            </span>
          </h1>

          <p className="hero-lead">
           Точно восстанавливаем геометрию кузова, подбираем цвет 1:1 и фиксируем стоимость в договоре до начала работ. Рассчитаем стоимость ремонта по фото за 15 минут.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#estimate">
              Рассчитать стоимость по фото <Arrow />
            </a>
            <a className="button hero-button-secondary" href="#process">
              Как мы работаем <Arrow />
            </a>
          </div>

          <dl className="hero-stats" aria-label="Структура сайта">
            {heroStats.map((item) => (
              <div key={item.label}>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="hero-visual">
          <Image
            src="/images/hero/estet-garage-main.png"
            alt="Фасад центра кузовной реставрации Эстет Автоплюс с зонами приёма и выдачи автомобилей"
            fill
            priority
            quality={96}
            sizes="(max-width: 1100px) 100vw, 54vw"
          />
          <div className="hero-visual-shade" aria-hidden="true" />
          <figcaption>
            <span>ESTET AUTOPLUS / MINSK</span>
            <b>BODY RESTORATION CENTER</b>
          </figcaption>
        </figure>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span>SCROLL TO INSPECT</span>
        <i />
      </div>
    </section>
  );
}
