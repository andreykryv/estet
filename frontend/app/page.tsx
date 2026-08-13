import Image from "next/image";
import { HeroBeforeAfter } from "@/components/HeroBeforeAfter";
import { CasesGallery } from "@/components/CasesGallery";
import { PhotoEstimate } from "@/components/PhotoEstimate";
import { ReportsShowcase } from "@/components/ReportsShowcase";
import { ServiceCalcCTA, ServicesGrid } from "@/components/ServicesGrid";
import { FAQ } from "@/components/FAQ";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { MotionController } from "@/components/MotionController";
import { ArrowUpRight } from "@/components/icons";
import { site } from "@/content/site";

const teamItems = [
  {
    index: "01",
    name: "Сергей",
    role: "Руководитель и оценщик",
    text: "Приёмка автомобилей, дефектовка, расчёт работ и финальный контроль качества.",
    experience: "12 лет"
  },
  {
    index: "02",
    name: "Максим Ковалёв",
    role: "Кузовщик-рихтовщик",
    text: "Восстановление геометрии кузова, ремонт панелей и силовых элементов.",
    experience: "9 лет"
  },
  {
    index: "03",
    name: "Алексей Мороз",
    role: "Автомаляр-колорист",
    text: "Подготовка поверхностей, подбор оттенка и локальная либо полная окраска.",
    experience: "11 лет"
  },
  {
    index: "04",
    name: "Дмитрий Савицкий",
    role: "Арматурщик-сборщик",
    text: "Разборка, сборка, регулировка зазоров и точная подгонка кузовных деталей.",
    experience: "7 лет"
  },
  {
    index: "05",
    name: "Петя Барбоскин",
    role: "Арматрщик-сборщик",
    text: "Разборка, сборка, регулировка зазоров и точная подгонка кузовных деталей.",
    experience: "9 лет"
  }
 
] as const;

const schema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: site.brand,
  sameAs: [site.yandexMapsUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: "ул. Максима Горецкого, 95, корп. 3",
    addressLocality: "Минск",
    addressCountry: "BY"
  },
  telephone: site.phones[0].label,
  areaServed: "Минск"
};

function SectionTitle({ eyebrow, children, className = "" }: { eyebrow: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`section-title ${className}`.trim()} data-reveal>
      <p className="section-eyebrow"><span>{eyebrow}</span></p>
      <h2>{children}</h2>
    </div>
  );
}

function BrandInline() {
  return <span className="brand-inline" aria-label="ЭстетАвтоПлюс"><span>Эстет</span><b>АвтоПлюс</b></span>;
}

export default function Home() {
  return (
    <>
      <MotionController />
      <Header />
      <main>
        <HeroBeforeAfter />

        <section className="section section-ink cases-section" id="cases">
          <div className="shell">
            <div className="section-head section-head-full section-heading-stack">
              <SectionTitle eyebrow="— НАШИ РАБОТЫ" className="section-title-one-line">Примеры наших работ по кузовному ремонту </SectionTitle>
              <div className="section-subtitle-block">
                
                <p>Возвращаем заводской вид авто даже после сложных ДТП. Без следов ремонта и расхождения в цвете</p>
              </div>
            </div>
            <CasesGallery cases={site.cases} />
          </div>
        </section>

        <section className="section section-paper services-section" id="services">
          <div className="shell">
            <div className="section-head section-head-split">
              <div>
                <SectionTitle eyebrow="— УСЛУГИ И НАПРАВЛЕНИЯ" className="section-title-compact">
                 Решим любую проблему с кузовом вашего авто 
                </SectionTitle>
                <div className="section-subtitle-block service-section-subtitle">
                  <strong></strong>
                  <p>От точечной царапины до восстановления геометрии после тяжелых ДТП — без поездок по разным сервисам и скрытых наценок.</p>
                </div>
              </div>
              <div className="services-head-action">
                <ServiceCalcCTA />
              </div>
            </div>

            <ServicesGrid services={site.services} />
          </div>
        </section>

        <ReportsShowcase />

        <section className="section section-ink photo-estimate-section" id="estimate">
          <div className="shell">
            <PhotoEstimate />
          </div>
        </section>

        <section className="section section-paper process-section" id="process">
          <div className="shell">
            <div className="section-head section-head-full section-heading-stack">
              <SectionTitle eyebrow="— КАК МЫ РАБОТАЕМ" className="section-title-one-line">От фотографии повреждения до выдачи автомобиля</SectionTitle>
              <p className="section-subtitle">Понятный процесс кузовного ремонта без скрытых платежей, сюрпризов и задержек по срокам.</p>
            </div>

            <ol className="process-list">
              {site.process.map((step, index) => (
                <li className={index === 3 ? "process-card-highlight" : ""} key={step.title} data-reveal>
                  <div className="process-card-head">
                    <span className="process-visual" aria-hidden="true">
                      <Image
                        src={`/images/k1/process/process-${String(index + 1).padStart(2, "0")}.webp`}
                        alt=""
                        width={640}
                        height={640}
                      />
                    </span>
                  </div>
                  <div className="process-copy">
                    <span className="process-feature-slot" aria-hidden="true" />
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section section-ink team-section" id="team">
          <div className="shell">
            <div className="section-head team-section-head">
              <SectionTitle eyebrow="Команда">Наша команда</SectionTitle>
            </div>

            <div className="team-grid">
              {teamItems.map((item) => (
                <article className="team-card" key={item.index} data-reveal>
                  <div className="team-card-image">
                    <Image
                      className="team-avatar-render"
                      src={`/images/team/team-placeholder-${item.index}.webp`}
                      alt=""
                      fill
                      sizes="(max-width: 720px) 100vw, (max-width: 1080px) 33vw, 20vw"
                      aria-hidden="true"
                    />
                    <span className="team-silhouette" aria-hidden="true"><i /><b /></span>
                  </div>
                  <div className="team-card-copy">
                    <div className="team-card-heading">
                      <span className="team-card-index">{item.index}</span>
                      <span className="team-card-role-text">{item.role}</span>
                    </div>
                    <h3>{item.name}</h3>
                    <p>{item.text}</p>
                    <dl>
                      <div>
                        <dt>Опыт</dt>
                        <dd>{item.experience}</dd>
                      </div>
                      <div>
                        <dt>Профиль</dt>
                        <dd>{item.role}</dd>
                      </div>
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-paper reviews-section" id="reviews">
          <div className="shell">
            <div className="section-head section-head-split">
              <SectionTitle eyebrow="Репутация" className="section-title-compact">Оценка клиентов и публичная карточка <BrandInline /></SectionTitle>
             
            </div>

            <div className="review-metrics" data-reveal>
              {site.metrics.map((metric) => (
                <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>
              ))}
            </div>

            <div className="review-grid">
              <blockquote data-reveal>
                <span className="review-stars">★★★★★</span>
                <p>«Качественно, профессионально и оперативно»</p>
                <footer>Публичный отзыв о <BrandInline /> на Яндекс Картах</footer>
              </blockquote>
              <div className="review-policy" data-reveal>
                <span className="section-eyebrow"><span>Фотографии</span></span>
                <h3>Реальные снимки <BrandInline /> — в карточке организации</h3>
                <p>Фотографии на странице услуг используются как тематические иллюстрации. Актуальные снимки мастерской и работ опубликованы на Яндекс Картах.</p>
                <a href={site.yandexMapsUrl} target="_blank" rel="noreferrer">Открыть фото <BrandInline /> <ArrowUpRight /></a>
              </div>
            </div>
            <p className="snapshot-note">{site.snapshotLabel}. Показатели площадки могут изменяться.</p>
          </div>
        </section>

        <section className="section section-ink faq-section" id="faq">
          <div className="shell faq-layout">
            <div className="section-head section-head-full">
              <SectionTitle eyebrow="Вопросы" className="section-title-one-line">Что нужно знать до начала ремонта</SectionTitle>
            </div>
            <div data-reveal><FAQ /></div>
          </div>
        </section>

        <section className="section section-paper contacts-section" id="contacts">
          <div className="shell">
            <div className="section-head section-head-full">
              <SectionTitle eyebrow="Контакты" className="section-title-one-line">Покажите повреждение — определим следующий шаг</SectionTitle>
            </div>

            <div className="contact-center-grid">
              <div className="contact-map" data-reveal>
                <div className="contact-map-head">
                  <div>
                    <span>Как добраться</span>
                    <strong>ул. Максима Горецкого, 95, корп. 3</strong>
                  </div>
                  <a href={site.yandexMapsUrl} target="_blank" rel="noreferrer">Открыть карту <ArrowUpRight /></a>
                </div>

                <div className="contact-map-stage">
                  <iframe
                    title="ЭстетАвтоПлюс на карте"
                    loading="lazy"
                    src="https://yandex.ru/map-widget/v1/?mode=search&text=%D0%9C%D0%B8%D0%BD%D1%81%D0%BA%2C%20%D1%83%D0%BB.%20%D0%9C%D0%B0%D0%BA%D1%81%D0%B8%D0%BC%D0%B0%20%D0%93%D0%BE%D1%80%D0%B5%D1%86%D0%BA%D0%BE%D0%B3%D0%BE%2C%2095%2C%20%D0%BA%D0%BE%D1%80%D0%BF.%203&z=17"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              <article className="contact-minimal" data-reveal>
                <div className="contact-minimal-phone">
                  <span>Связаться с мастером</span>
                  <a href={site.phones[0].href}>
                    <strong>{site.phones[0].label}</strong>
                    <ArrowUpRight />
                  </a>
                  <p>Покажите повреждение до визита — подскажем следующий шаг и согласуем удобное время.</p>
                </div>

                <div className="contact-minimal-item contact-minimal-address">
                  <span>Адрес</span>
                  <strong>ул. Максима Горецкого, 95, корп. 3, Минск</strong>
                  <a href={site.yandexMapsUrl} target="_blank" rel="noreferrer">Построить маршрут <ArrowUpRight /></a>
                </div>

                <div className="contact-minimal-item contact-minimal-hours">
                  <span>Время работы</span>
                  <strong>09:00–19:00</strong>
                  <small>Ежедневно · предварительная запись</small>
                </div>

                <a className="contact-minimal-estimate" href="#estimate">
                  <span>Предварительная оценка</span>
                  <strong>Показать повреждение по фото</strong>
                  <small>Перейти к форме</small>
                  <ArrowUpRight />
                </a>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-inner">
          <div className="footer-brand"><img className="paint-point-logo" src="/images/estet-auto-plus-logo.svg" alt="ЭстетАвтоПлюс" /><strong>ЭСТЕТАВТОПЛЮС</strong></div>
          <nav><a href="#top">Главная</a><a href="#cases">Работы</a><a href="#services">Услуги</a><a href="#estimate">Оценка</a><a href="#process">Процесс</a><a href="#team">Команда</a><a href="#reviews">Отзывы</a><a href="#faq">FAQ</a><a href="#contacts">Контакты</a></nav>
          <small>Кузовной ремонт и покраска · Минск</small>
        </div>
      </footer>
      <MobileCTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
