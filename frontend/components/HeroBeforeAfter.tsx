import Image from "next/image";

function Arrow() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true">
      <path d="M3 9h11M10 5l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function HeroBeforeAfter() {
  return (
    <section className="hero hero-reference-coded" id="top" aria-labelledby="hero-title">
      <figure className="hero-reference-photo" aria-hidden="true">
        <Image
          src="/images/hero/garage-cars-reference.webp"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
        />
      </figure>

      <div className="hero-reference-copy">
        <div className="hero-reference-main">
          <div className="hero-reference-kicker" aria-label="Минск, кузовной центр, Garage 01">
            <i />
            <span>МИНСК</span>
            <span>КУЗОВНОЙ ЦЕНТР</span>
            <span>GARAGE 01</span>
          </div>

          <h1 id="hero-title">
            <span className="hero-title-accent">Технологичный</span>
            <span>кузовной ремонт</span>
            <span>и покраска авто</span>
            <span>в Минске под ключ</span>
          </h1>

          <p>
            Точно восстанавливаем геометрию кузова,<br />
            подбираем цвет 1:1 и фиксируем стоимость<br />
            в договоре до начала работ. Рассчитаем<br />
            стоимость ремонта по фото за 15 минут.
          </p>

          <div className="hero-reference-actions">
            <a className="hero-reference-primary" href="#estimate">
              РАССЧИТАТЬ СТОИМОСТЬ ПО ФОТО <Arrow />
            </a>
            <a className="hero-reference-secondary" href="#process">
              КАК МЫ РАБОТАЕМ <Arrow />
            </a>
          </div>
        </div>

        <dl className="hero-reference-stats">
          <div>
            <dt>100%</dt>
            <dd>ПОПАДАНИЕ<br />В ЦВЕТ</dd>
          </div>
          <div>
            <dt>12</dt>
            <dd>ОФИЦИАЛЬНАЯ<br />ГАРАНТИЯ<br />МЕСЯЦЕВ</dd>
          </div>
          <div>
            <dt>1200+</dt>
            <dd>ВОССТАНОВЛЕННЫХ<br />АВТО</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
