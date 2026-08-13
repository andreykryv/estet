import Image from "next/image";

const reportStages = [
  {
    badge: "01 · ДЕФЕКТОВКА",
    title: "Показываем, что нашли",
    text: "Осмотрели автомобиль на подъемнике. Нашли деформацию усилителя порога и смещение крепления.",
    image: "/images/k1/tg-inspection.webp",
    alt: "Осмотр и дефектовка кузова автомобиля",
    time: "14:12",
    caption: "Фото со стороны задней арки — повреждение видно после разборки.",
    customer: "Понял, согласовываю. Сколько это добавит по сроку?",
    customerTime: "14:16",
    followTime: "14:18",
    follow: "Около одного рабочего дня. Начинаем после вашего подтверждения."
  },
  {
    badge: "02 · ФОТООТЧЕТ",
    title: "Показываем, как ремонтируем",
    text: "Порог выставлен по контрольным точкам. Сейчас провариваем соединение и проверяем геометрию.",
    image: "/images/k1/tg-welding.webp",
    alt: "Кузовные и сварочные работы в процессе ремонта",
    time: "14:47",
    caption: "Сварка завершена на 70%. Шов будет зачищен и герметизирован.",
    customer: "Спасибо, вижу. Антикор после сварки тоже нанесете?",
    customerTime: "14:51",
    followTime: "14:53",
    follow: "Да. Сначала грунт, затем герметик и защитный состав по заводской схеме."
  },
  {
    badge: "03 · ПОКРАСКА",
    title: "Показываем результат до выдачи",
    text: "Окраска завершена. Цвет попал в тон, поверхность ровная. Переходим к сушке и сборке.",
    image: "/images/k1/tg-paint.webp",
    alt: "Покраска кузова автомобиля в камере",
    time: "14:56",
    caption: "Свежий слой после нанесения лака — без пыли и перепада по оттенку.",
    customer: "Отлично выглядит! Когда можно забирать?",
    customerTime: "15:02",
    followTime: "15:04",
    follow: "Завтра после 17:00. Перед выдачей пришлем итоговые фото и позвоним."
  }
] as const;

function TelegramStatus({ time }: { time: string }) {
  return (
    <div className="reports-tg-status" aria-hidden="true">
      <span>{time}</span>
      <span className="reports-tg-status-icons">
        <i className="reports-tg-signal"><b /><b /><b /><b /></i>
        <i className="reports-tg-wifi" />
        <i className="reports-tg-battery"><b /></i>
      </span>
    </div>
  );
}

function TelegramHeader() {
  return (
    <div className="reports-tg-header">
      <span className="reports-tg-back" aria-hidden="true">‹</span>
      <span className="reports-tg-avatar"><img className="paint-point-logo" src="/images/estet-auto-plus-logo.svg" alt="" /></span>
      <span className="reports-tg-contact">
        <strong>ЭстетАвтоПлюс</strong>
        <small>в сети</small>
      </span>
      <span className="reports-tg-actions" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M6.8 3.5 9.6 3l2 4.7-1.8 1.5a14.3 14.3 0 0 0 5 5l1.5-1.8 4.7 2-.5 2.8c-.2 1.2-1.3 2-2.5 1.9C11 18.3 5.7 13 4.9 6c-.1-1.2.7-2.3 1.9-2.5Z" /></svg>
        <svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 4 4" /></svg>
        <i>•••</i>
      </span>
    </div>
  );
}

export function ReportsShowcase() {
  return (
    <section className="section section-ink reports-section" id="reports">
      <div className="shell">
        <div className="reports-heading" data-reveal>
          <p className="section-eyebrow"><span>— ПРОЗРАЧНЫЙ СЕРВИС</span></p>
          <h2>Держим вас в курсе на каждом этапе ремонта</h2>
          <p>
            Отправляем фото и видео процесса прямо в ваш мессенджер — от дефектовки на подъемнике до выгона авто из покрасочной камеры. Вы всегда знаете, на какой стадии ваша машина.
          </p>
        </div>

        <div className="reports-grid">
          {reportStages.map((stage, index) => (
            <article className={`reports-phone-card ${index === 1 ? "featured" : ""}`} key={stage.badge} data-reveal>
              <div className="reports-phone-shell">
                <div className="reports-phone-side reports-phone-side-a" aria-hidden="true" />
                <div className="reports-phone-side reports-phone-side-b" aria-hidden="true" />
                <div className="reports-phone-island" aria-hidden="true"><i /></div>

                <div className="reports-phone-screen">
                  <TelegramStatus time={index === 0 ? "14:11" : index === 1 ? "14:46" : "14:55"} />
                  <TelegramHeader />

                  <div className="reports-tg-body">
                    <span className="reports-tg-day">Сегодня</span>

                    <div className="reports-tg-message reports-tg-message-in">
                      <span className="reports-tg-stage">{stage.badge}</span>
                      <strong>{stage.title}</strong>
                      <p>{stage.text}</p>
                      <small>{stage.time}</small>
                    </div>

                    <div className="reports-tg-media reports-tg-message-in">
                      <div className="reports-tg-media-image">
                        <Image src={stage.image} alt={stage.alt} fill sizes="(max-width: 760px) 82vw, 320px" />
                      </div>
                      <span>{stage.caption}</span>
                      <small>{stage.time}</small>
                    </div>

                    <div className="reports-tg-message reports-tg-message-out">
                      <p>{stage.customer}</p>
                      <small>{stage.customerTime} <b>✓✓</b></small>
                    </div>

                    <div className="reports-tg-message reports-tg-message-in reports-tg-message-short">
                      <p>{stage.follow}</p>
                      <small>{stage.followTime}</small>
                    </div>
                  </div>

                  <div className="reports-tg-compose">
                    <span className="reports-tg-emoji" aria-hidden="true">☺</span>
                    <span>Сообщение</span>
                    <span className="reports-tg-attach" aria-hidden="true">⌕</span>
                    <i aria-hidden="true" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="reports-trust-banner" data-reveal>
          <span>ФОТООТЧЕТЫ В МЕССЕНДЖЕР</span>
          <p>Каждая ключевая операция подтверждается фото или видео — вы видите, что происходит с автомобилем, и не остаетесь в неизвестности.</p>
        </div>
      </div>
    </section>
  );
}
