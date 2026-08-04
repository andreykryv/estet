import Image from "next/image";
import { Header } from "@/components/Header";
import { HeroBeforeAfter } from "@/components/HeroBeforeAfter";
import { CasesGallery } from "@/components/CasesGallery";
import { PhotoEstimate } from "@/components/PhotoEstimate";
import { MobileCTA } from "@/components/MobileCTA";
import { MotionController } from "@/components/MotionController";
import { site } from "@/content/site";
import { ProcessIcon } from "@/components/icons";

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

const trustItems = [
  {
    code: "ЭКСПЕРТИЗА",
    value: "КУЗОВНОЙ ПРОФИЛЬ",
    text: "Основная специализация центра — кузовной ремонт, покраска и восстановление автомобилей после ДТП."
  },
  {
    code: "ОСНАЩЕНИЕ",
    value: "КУЗОВНЫЕ СИСТЕМЫ",
    text: "В перечень работ входят сварочные операции, замена, восстановление и точная подгонка кузовных элементов."
  },
  {
    code: "ГАРАНТИЯ",
    value: "УСЛОВИЯ ПО ЗАКАЗУ",
    text: "Объём работ, сроки и применимые гарантийные условия фиксируются для конкретного автомобиля."
  },
  {
    code: "КАЧЕСТВО",
    value: "ИТОГОВАЯ ПРОВЕРКА",
    text: "Автомобиль проходит итоговую проверку сборки, сопряжений и качества покрытия перед передачей владельцу."
  }
] as const;

const teamRoles = [
  {
    code: "01",
    title: "МАСТЕР-ПРИЁМЩИК",
    image: "/images/team/specialist-1.webp",
    alt: "Мастер-приёмщик центра кузовного ремонта",
    text: "Фиксирует повреждения, согласовывает смету и остаётся на связи во время ремонта."
  },
  {
    code: "02",
    title: "СПЕЦИАЛИСТ ПО ДЕФЕКТОВКЕ",
    image: "/images/team/specialist-2.webp",
    alt: "Специалист по дефектовке автомобиля",
    text: "Разбирает автомобиль, выявляет скрытые повреждения и уточняет объём работ."
  },
  {
    code: "03",
    title: "КУЗОВНОЙ МАСТЕР",
    image: "/images/team/specialist-3.webp",
    alt: "Кузовной мастер центра",
    text: "Восстанавливает геометрию, форму деталей и правильные кузовные зазоры."
  }
] as const;

const questions = [
  {
    question: "Можно ли оценить стоимость ремонта по фотографиям?",
    answer: "По фотографиям можно определить вероятный сценарий ремонта и подготовиться к осмотру. Точная стоимость формируется после очной дефектовки и проверки скрытых повреждений."
  },
  {
    question: "Какие фотографии лучше отправить?",
    answer: "Нужны общий вид автомобиля, крупный план повреждения и несколько ракурсов с расстояния. Если деталь смещена, добавьте фото зазоров и мест крепления."
  },
  {
    question: "Сколько времени занимает кузовной ремонт?",
    answer: "Срок зависит от объёма разборки, наличия деталей, сложности восстановления и технологии окраски. Конкретный график согласуется после дефектовки автомобиля."
  },
  {
    question: "Обязательно ли менять повреждённую деталь?",
    answer: "Нет. Решение принимается по состоянию металла, геометрии, креплений и требованиям безопасности. Если деталь можно качественно восстановить, мастер предложит этот вариант."
  },
  {
    question: "Можно ли приехать без предварительной записи?",
    answer: "Перед визитом лучше позвонить и согласовать время осмотра. Так мастер сможет принять автомобиль без лишнего ожидания и уделить дефектовке достаточно времени."
  },
  {
    question: "Как подтверждаются объём работ и гарантийные условия?",
    answer: "Перечень операций, сроки, материалы и применимые гарантийные условия фиксируются для конкретного заказа после согласования результатов осмотра."
  }
] as const;

const schema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: site.brand,
  legalName: site.legalName,
  description: "Кузовной ремонт, покраска и восстановление автомобилей после ДТП в Минске.",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.streetAddress,
    addressLocality: site.city,
    addressCountry: "BY"
  },
  telephone: site.phone.label,
  openingHours: "Mo-Su 09:00-19:00",
  areaServed: "Минск",
  sameAs: [site.yandexMapsUrl]
};

export default function Home() {
  return (
    <>
      <MotionController />
      <Header />

      <main>
        <HeroBeforeAfter />

 <section className="section cases-section" id="cases">
          <div className="shell">
            <div className="section-heading archive-heading" data-reveal>
              <span className="section-kicker">РЕАЛЬНЫЕ ПРОЕКТЫ</span>
              <h2>ПОКАЗЫВАЕМ, ЧТО БЫЛО ПОВРЕЖДЕНО — И КАК ВОССТАНОВИЛИ АВТОМОБИЛЬ</h2>
            </div>

          

            <CasesGallery cases={site.cases} />
          </div>
        </section>
          
 <section className="section services-section" id="services">
          <div className="shell">
            <div className="section-heading split-heading services-heading" data-reveal>
              <div>
                <span className="section-kicker">УСЛУГИ ЦЕНТРА</span>
                <h2>ОТ ВМЯТИНЫ ДО ВОССТАНОВЛЕНИЯ ПОСЛЕ ДТП</h2>
              </div>
              <div className="heading-aside">
                <p>Выполняем кузовные и малярные работы в одном центре. После осмотра определим технологию, состав работ и предварительный срок ремонта.</p>
                <a className="button button-primary" href="#estimate">ОЦЕНИТЬ ПОВРЕЖДЕНИЕ <Arrow /></a>
              </div>
            </div>

            <div className="services-grid">
              {site.services.map((service, index) => (
                <article className="service-card" key={service.code} data-reveal>
                  <a href="#estimate" aria-label={`${service.title}: подробнее об услуге`}>
                    <figure>
                      <Image src={service.image} alt={service.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
                      <figcaption>{String(index + 1).padStart(2, "0")} / {service.code}</figcaption>
                    </figure>
                    <div className="service-card-copy">
                      <h3>{service.title}</h3>
                      <p>{service.text}</p>
                      <span>ПОДРОБНЕЕ ОБ УСЛУГЕ <Arrow /></span>
                    </div>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>


<section className="section process-section" id="process">
          <div className="shell">
            <div className="section-heading process-heading" data-reveal>
              <span className="section-kicker">ЭТАПЫ ВОССТАНОВЛЕНИЯ / 03</span>
              <h2>5 ЭТАПОВ, НА КОТОРЫХ ВЫ КОНТРОЛИРУЕТЕ РЕМОНТ</h2>
              <p>Фиксируем повреждения, согласовываем стоимость и показываем результат на ключевых этапах работы.</p>
            </div>

            <ol className="process-track">
              {site.process.map((step, index) => (
                <li key={step.code} data-reveal>
                  <div className="process-node"><span>{String(index + 1).padStart(2, "0")}</span></div>
                  <div className="process-card">
                    <div className="process-card-top">
                      <i>{step.code}</i>
                      <ProcessIcon className="process-card-icon" step={index + 1} />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>



        <section className="section estimate-section" id="estimate">
          <div className="shell">
            <PhotoEstimate />
          </div>
        </section>

        <section className="section team-section" id="team">
          <div className="shell">
            <div className="simple-block-heading" data-reveal>
              <span className="section-kicker">КОМАНДА ЦЕНТРА / 05</span>
              <h2 className="simple-block-title">НАША КОМАНДА</h2>
              <p className="simple-block-lead">Автомобиль проходит через трёх специалистов. Каждый отвечает за свой этап — от первичного осмотра до окраски.</p>
            </div>

            <div className="team-cards">
              {teamRoles.map((role) => (
                <article key={role.code} data-reveal>
                  <figure className="team-photo">
                    <Image src={role.image} alt={role.alt} fill sizes="(max-width: 760px) 100vw, 25vw" />
                    <figcaption>{role.code}</figcaption>
                  </figure>
                  <div className="team-card-copy">
                    <h3>{role.title}</h3>
                    <p>{role.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section trust-section" id="trust">
          <div className="shell">
            <div className="trust-top" data-reveal>
              <div>
                <span className="section-kicker">КОНТРОЛЬ КАЧЕСТВА / 06</span>
                <h2>Контроль вместо громких обещаний</h2>
              </div>
              <a className="rating-panel" href={site.yandexMapsUrl} target="_blank" rel="noreferrer">
                <span>ЯНДЕКС КАРТЫ</span>
                <strong>{site.rating.value}</strong>
                <p>{site.rating.ratings} · {site.rating.reviews}</p>
                <small>{site.snapshotLabel}</small>
              </a>
            </div>

            <div className="trust-grid">
              {trustItems.map((item, index) => (
                <article key={item.code} data-reveal>
                  <span>{String(index + 1).padStart(2, "0")} / {item.code}</span>
                  <h3>{item.value}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section questions-section" id="questions">
          <div className="shell">
            <div className="simple-block-heading" data-reveal>
              <span className="section-kicker">ЧАСТЫЕ ВОПРОСЫ / 07</span>
              <h2 className="simple-block-title questions-title">Вопросы</h2>
            </div>

            <div className="questions-list">
              {questions.map((item) => (
                <details key={item.question} data-reveal>
                  <summary>
                    <strong>{item.question}</strong>
                    <i aria-hidden="true" />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section contacts-section" id="contacts">
          <div className="shell">
            <div className="contact-pitbox">
              <div className="contact-pitbox-head" data-reveal>
                <span>КОНТАКТЫ ЦЕНТРА / 08</span>
                <h2>Привезите автомобиль в центр восстановления</h2>
              </div>

              <div className="contact-map" data-reveal>
                <iframe
                  title="ЭстетАвтоПлюс на карте"
                  loading="lazy"
                  src="https://yandex.ru/map-widget/v1/?mode=search&text=%D0%9C%D0%B8%D0%BD%D1%81%D0%BA%2C%20%D1%83%D0%BB.%20%D0%9C%D0%B0%D0%BA%D1%81%D0%B8%D0%BC%D0%B0%20%D0%93%D0%BE%D1%80%D0%B5%D1%86%D0%BA%D0%BE%D0%B3%D0%BE%2C%2095%2C%20%D0%BA%D0%BE%D1%80%D0%BF.%203&z=16"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="contact-map-label">
                  <span>53,88° с. ш. / 27,43° в. д.</span>
                  <strong>ЦЕНТР 01 — МИНСК</strong>
                </div>
              </div>

              <div className="contact-pitbox-grid">
                <article className="contact-location" data-reveal>
                  <div className="contact-card-head">
                    <span>01 / АДРЕС</span>
                    <small>{site.hours}</small>
                  </div>
                  <h3>{site.address}</h3>
                  <a href={site.yandexMapsUrl} target="_blank" rel="noreferrer">Построить маршрут <Arrow /></a>
                </article>
                <article className="contact-phone" data-reveal>
                  <div className="contact-card-head">
                    <span>02 / ТЕЛЕФОН</span>
                    <small>Звонок перед визитом</small>
                  </div>
                  <h3><a href={site.phone.href}>{site.phone.label}</a></h3>
                  <a href={site.phone.href}>Позвонить в центр <Arrow /></a>
                </article>
                <article className="contact-book" data-reveal>
                  <div className="contact-card-head">
                    <span>03 / ЗАПИСЬ НА РЕМОНТ</span>
                    <small>Предварительная оценка</small>
                  </div>
                  <h3>Начните с фотографий повреждения</h3>
                  <a className="button button-primary" href="#estimate">Отправить фото <Arrow /></a>
                </article>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-grid">
          <div className="footer-brand">
            <span className="brand-mark" aria-hidden="true"><i /><b>EA+</b></span>
            <div><strong>ESTET AUTOPLUS</strong><small>ЦЕНТР ВОССТАНОВЛЕНИЯ КУЗОВА</small></div>
          </div>
          <nav>
            <a href="#cases">До / после</a>
            <a href="#services">Услуги</a>
            <a href="#process">Процесс</a>
            <a href="#estimate">Оценка</a>
            <a href="#team">Команда</a>
            <a href="#trust">Контроль</a>
            <a href="#questions">Вопросы</a>
            <a href="#contacts">Контакты</a>
          </nav>
          <div className="footer-contact">
            <a href={site.phone.href}>{site.phone.label}</a>
            <span>{site.streetAddress}</span>
          </div>
          <small>© 2026 {site.legalName}. Стоимость и сроки ремонта подтверждаются после осмотра и дефектовки.</small>
        </div>
      </footer>

      <MobileCTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
