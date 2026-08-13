import Image from "next/image";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h14M14 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const benefits = [
  {
    title: "ФИКСИРОВАННАЯ СМЕТА",
    text: "Цена ремонта фиксируется в договоре и не вырастет в процессе работ."
  },
  {
    title: "100% СОВПАДЕНИЕ ЦВЕТА",
    text: "Собственная технология подбора краски и профессиональная покрасочная камера."
  },
  {
    title: "ГАРАНТИЯ ДО 2 ЛЕТ",
    text: "Фиксируем гарантию на работы и материалы в договоре."
  }
] as const;

export function HeroBeforeAfter() {
  return (
    <section className="hero hero-reference-coded" id="top" aria-labelledby="hero-title">
      <figure className="hero-reference-photo" aria-hidden="true">
        <Image
          src="/images/hero/reference-paint-booth.webp"
          alt=""
          fill
          priority
          quality={94}
          sizes="100vw"
        />
      </figure>
      <div className="hero-reference-wash" aria-hidden="true" />

      <div className="hero-reference-main">
        <h1 id="hero-title">
          <span><strong>Кузовной ремонт и покраска авто:</strong></span>
          <span>узнайте стоимость по фото</span>
          <span><strong>за 15 минут</strong> без поездок в сервис.</span>
        </h1>

        <p>
          Выполняем ремонт любой сложности под ключ.<br />
          Фиксируем цену в договоре — никаких скрытых платежей и доплат в процессе работы.
        </p>

        <a className="hero-reference-primary" href="#estimate">
          <span>УЗНАТЬ СТОИМОСТЬ ПО ФОТО + Подарок</span>
          <Arrow />
        </a>

        <div className="hero-reference-offer">
          <Image
            className="hero-reference-gift"
            src="/images/hero/gift-3d.png"
            alt=""
            width={56}
            height={56}
          />
          <div>
            <small>Ваш бонус: </small>
            <strong>Такси до дома — за наш счёт</strong>
            <span>при сдаче автомобиля в ремонт</span>
          </div>
        </div>
      </div>

      <div className="hero-reference-benefits" aria-label="Преимущества сервиса">
        {benefits.map((benefit) => (
          <article key={benefit.title}>
            <h2><i aria-hidden="true" />{benefit.title}</h2>
            <p>{benefit.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
