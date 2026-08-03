import { site } from "@/content/site";

export function MobileCTA() {
  return (
    <div className="mobile-cta" aria-label="Быстрые действия">
      <a href={site.phone.href}>Позвонить</a>
      <a href="#estimate">Отправить фото</a>
    </div>
  );
}
