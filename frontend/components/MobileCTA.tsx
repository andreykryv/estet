import { site } from "@/content/site";
import { TelegramIcon, UploadIcon } from "./icons";

export function MobileCTA() {
  return (
    <div className="mobile-cta" aria-label="Быстрые действия">
      <a href={site.telegramUrl} target="_blank" rel="noreferrer"><TelegramIcon />Telegram</a>
      <a href="#estimate"><UploadIcon />Отправить фото</a>
    </div>
  );
}
