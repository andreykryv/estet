"use client";

import Image from "next/image";
import { TelegramIcon, ViberIcon } from "./icons";
import { site } from "@/content/site";

function StatusIcons() {
  return (
    <span className="chat-status-icons" aria-hidden="true">
      <i className="chat-signal"><b /><b /><b /><b /></i>
      <i className="chat-wifi" />
      <i className="chat-battery"><b /></i>
    </span>
  );
}

function ChatHeader({ time }: { time: string }) {
  return (
    <>
      <div className="chat-status"><span>{time}</span><StatusIcons /></div>
      <div className="chat-header">
        <span className="chat-back" aria-hidden="true">‹</span>
        <span className="chat-avatar"><img className="paint-point-logo" src="/images/estet-auto-plus-logo.svg" alt="" /></span>
        <span className="chat-contact"><strong>ЭстетАвтоПлюс</strong><small>в сети</small></span>
        <span className="chat-header-actions" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M6.8 3.5 9.6 3l2 4.7-1.8 1.5a14.3 14.3 0 0 0 5 5l1.5-1.8 4.7 2-.5 2.8c-.2 1.2-1.3 2-2.5 1.9C11 18.3 5.7 13 4.9 6c-.1-1.2.7-2.3 1.9-2.5Z" /></svg>
          <span>•••</span>
        </span>
      </div>
    </>
  );
}

function DamagePhoto() {
  return (
    <div className="chat-damage-photo" aria-label="Фото повреждённого крыла">
      <Image src="/images/k1/tg-damage.webp" alt="Вмятина на крыле и царапины на бампере автомобиля" fill sizes="250px" />
    </div>
  );
}

function BubbleTime({ children }: { children: React.ReactNode }) {
  return <span className="chat-bubble-time">{children}</span>;
}

export function PhotoEstimate() {
  return (
    <div className="photo-estimate-card">
      <div className="photo-estimate-copy" data-reveal>
        <span className="photo-estimate-kicker">— РАСЧЕТ СТОИМОСТИ</span>
        <h2>
          Пришлите фото повреждений<br className="estimate-title-break" />
          в удобный мессенджер —<br className="estimate-title-break" />
          <span>назовем приблизительную<br className="estimate-title-break" />
          цену и зафиксируем<br className="estimate-title-break" />
          за вами подарок</span>
        </h2>
        <p>
          Сделайте 2–3 кадра авто с разных ракурсов — общий план и крупный план. Мастер изучит повреждения, ответит в течение 10–15 минут и назовет стоимость ремонта.
        </p>

        <div className="photo-estimate-bonus">
          <span aria-hidden="true">🎁</span>
          <div>
            <strong>Ваш бонус при расчете сегодня:</strong>
            <p>Бесплатная полировка фар или мойка кузова при заказе ремонта.</p>
          </div>
        </div>

        <div className="photo-estimate-actions" aria-label="Связаться с ЭстетАвтоПлюс">
          <a className="button photo-button-telegram" href={site.telegramUrl} target="_blank" rel="noreferrer">
            <TelegramIcon /> Написать в Telegram
          </a>
          <a className="button photo-button-viber" href={site.viberUrl}>
            <ViberIcon /> Написать в Viber
          </a>
        </div>

      

        <div className="photo-estimate-callout">
          <span className="photo-estimate-call-icon" aria-hidden="true">☎</span>
          <div>
            <strong>Предпочитаете обсудить голосом?</strong>
            <p>Позвоните напрямую старшему мастеру: <a href={site.phones[0].href}>{site.phones[0].label}</a></p>
            <small>Ответим на вопросы, сориентируем по свободной дате и приему авто.</small>
          </div>
        </div>
      </div>

      <div className="chat-showcase" data-reveal aria-label="Пример переписки клиента с мастером">
        <article className="chat-phone chat-phone-first" aria-label="Клиент отправляет фото повреждения">
          <div className="chat-phone-shell">
            <div className="chat-side-button chat-side-button-a" />
            <div className="chat-side-button chat-side-button-b" />
            <div className="chat-notch" />
            <div className="chat-screen">
              <ChatHeader time="13:04" />
              <div className="chat-body">
                <div className="chat-day">Сегодня</div>
                <div className="chat-bubble chat-bubble-out chat-bubble-photo">
                  <DamagePhoto />
                  <span>Добрый день! Подскажите, можно восстановить крыло и бампер без замены?</span>
                  <BubbleTime>13:07 <b className="chat-read">✓✓</b></BubbleTime>
                </div>
                <div className="chat-bubble chat-bubble-in">
                  Здравствуйте! Да, похоже, крыло можно вытянуть, а бампер восстановить и покрасить. Нужны еще общий план и фото зазора возле фары.
                  <BubbleTime>13:11</BubbleTime>
                </div>
                <div className="chat-bubble chat-bubble-in chat-bubble-price">
                  <small>ПРЕДВАРИТЕЛЬНАЯ ОЦЕНКА</small>
                  <strong>650–750 BYN</strong>
                  <span>Материалы включены · ориентировочно 3 дня</span>
                  <BubbleTime>13:12</BubbleTime>
                </div>
              </div>
              <div className="chat-compose"><span className="chat-emoji">☺</span><span className="chat-input">Сообщение</span><span className="chat-clip">⌕</span><span className="chat-mic">●</span></div>
            </div>
          </div>
        </article>

        <article className="chat-phone chat-phone-second" aria-label="Продолжение переписки и запись на ремонт">
          <div className="chat-phone-shell">
            <div className="chat-side-button chat-side-button-a" />
            <div className="chat-side-button chat-side-button-b" />
            <div className="chat-notch" />
            <div className="chat-screen">
              <ChatHeader time="13:18" />
              <div className="chat-body">
                <div className="chat-day">Сегодня</div>
                <div className="chat-bubble chat-bubble-in">
                  Посмотрели дополнительные фото. Предварительная цена остается в диапазоне 650–750 BYN. Точную подтвердим после короткой дефектовки.
                  <BubbleTime>13:18</BubbleTime>
                </div>
                <div className="chat-bubble chat-bubble-out">
                  Хорошо. Когда можно подъехать на осмотр?
                  <BubbleTime>13:20 <b className="chat-read">✓✓</b></BubbleTime>
                </div>
                <div className="chat-bubble chat-bubble-in">
                  Есть окно завтра в 15:30. Осмотр займет около 20 минут, сразу назовем точную сумму и срок.
                  <BubbleTime>13:21</BubbleTime>
                </div>
                <div className="chat-bubble chat-bubble-out chat-bubble-short">
                  Запишите, пожалуйста 👍
                  <BubbleTime>13:22 <b className="chat-read">✓✓</b></BubbleTime>
                </div>
              </div>
              <div className="chat-compose"><span className="chat-emoji">☺</span><span className="chat-input">Сообщение</span><span className="chat-clip">⌕</span><span className="chat-mic">●</span></div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
