snapshot_date: "2026-08-02"

object:
  name:
    value: "ЭстетАвтоПлюс"
    status: "НАБЛЮДАЕТСЯ"
    source_ids: ["U1", "W1"]
  object_type:
    value: "автосервис кузовного ремонта и покраски"
    status: "ПОДТВЕРЖДЕНО"
    source_ids: ["W1", "W4"]
  identification_confidence:
    value: "high"
    status: "ОЦЕНКА"
    source_ids: ["W1", "W4", "W5"]

identity:
  legal_name:
    value: "Общество с ограниченной ответственностью «ЭстетАвтоПлюс»"
    status: "ПОДТВЕРЖДЕНО"
    source_ids: ["W4", "W5", "W6", "W7"]
  short_legal_name:
    value: "ООО «ЭстетАвтоПлюс»"
    status: "ПОДТВЕРЖДЕНО"
    source_ids: ["W4", "W5"]
  unp:
    value: "193914733"
    status: "ПОДТВЕРЖДЕНО"
    source_ids: ["W4", "W5", "W6", "W7"]
  registration_date:
    value: "2025-10-06"
    status: "КОНФЛИКТ"
    source_ids: ["W5", "W6", "W7"]
  registration_date_alternatives:
    value:
      - "2025-10-05"
      - "2025-10-07"
    status: "КОНФЛИКТ"
    source_ids: ["W6", "W7"]
  legal_status:
    value: "действующее"
    status: "ПОДТВЕРЖДЕНО"
    source_ids: ["W5", "W6", "W7"]
  oked:
    value:
      code: "45200"
      name: "Техническое обслуживание и ремонт автомобилей"
    status: "ПОДТВЕРЖДЕНО"
    source_ids: ["W4"]
  predecessor_or_previous_brand:
    value: "ЦельАвто"
    status: "КОНФЛИКТ"
    source_ids: ["W2", "W10", "W11", "W12"]
  continuity_with_previous_brand:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: ["W2", "W5", "W10"]

offer:
  core_services:
    value:
      - "покраска автомобилей"
      - "кузовной ремонт"
      - "сварочные работы"
    status: "НАБЛЮДАЕТСЯ"
    source_ids: ["W1"]
  additional_observed_services:
    value:
      - "вытягивание вмятин"
      - "замена кузовных деталей"
      - "помощь в приобретении запчастей"
    status: "НАБЛЮДАЕТСЯ"
    source_ids: ["W2"]
  claimed_services:
    value:
      - "кузовной ремонт китайских автомобилей"
      - "работа со страховыми случаями"
      - "помощь в приобретении запчастей"
    status: "ЗАЯВЛЕНО"
    source_ids: ["W3"]
  public_price_list:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  service_timing:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []

business_model:
  primary:
    value: "оказание ремонтных услуг владельцам автомобилей"
    status: "ОЦЕНКА"
    source_ids: ["W1", "W2"]
  insurance_work:
    value: "возможна работа по страховым случаям"
    status: "ЗАЯВЛЕНО"
    source_ids: ["W3", "W11"]
  revenue_mechanism:
    value: "оплата работ и, возможно, приобретённых запчастей"
    status: "ОЦЕНКА"
    source_ids: ["W2", "W3"]

geography:
  country:
    value: "Беларусь"
    status: "ПОДТВЕРЖДЕНО"
    source_ids: ["W1", "W4"]
  city:
    value: "Минск"
    status: "ПОДТВЕРЖДЕНО"
    source_ids: ["W1", "W4"]
  operating_address:
    value: "Минск, ул. Максима Горецкого, 95, корп. 3"
    status: "ПОДТВЕРЖДЕНО"
    source_ids: ["W1", "W8"]
  legal_address:
    value: "Минск, ул. Пономаренко, 35А, пом. 208"
    status: "ПОДТВЕРЖДЕНО"
    source_ids: ["W5", "W7"]
  service_area:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []

audiences_raw:
  vehicle_owners:
    value: "владельцы легковых автомобилей"
    status: "НАБЛЮДАЕТСЯ"
    source_ids: ["W1"]
  vehicle_types:
    value:
      - "отечественные автомобили"
      - "импортные автомобили"
      - "китайские автомобили"
    status: "ЗАЯВЛЕНО"
    source_ids: ["W1", "W3"]
  use_cases:
    value:
      - "повреждения после ДТП"
      - "покраска и восстановление покрытия"
      - "ремонт вмятин и кузовных деталей"
      - "страховые случаи"
    status: "НАБЛЮДАЕТСЯ"
    source_ids: ["W1", "W2", "W3"]

commercial_terms:
  prices:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  estimate_method:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  prepayment:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  payment_methods:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  warranty:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  claims_policy:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  insurance_documents:
    value: "исторически заявлялись акты выполненных работ"
    status: "КОНФЛИКТ"
    source_ids: ["W2", "W11"]

sales_and_service:
  primary_cta:
    value: "телефонный звонок"
    status: "НАБЛЮДАЕТСЯ"
    source_ids: ["W1"]
  secondary_cta:
    value: "построить маршрут и посетить сервис"
    status: "НАБЛЮДАЕТСЯ"
    source_ids: ["W1"]
  opening_hours:
    value: "ежедневно 09:00–19:00"
    status: "ПОДТВЕРЖДЕНО"
    source_ids: ["W1", "W8"]
  appointment_required:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  delivery:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  support_channels:
    value:
      - "телефон"
      - "личное обращение"
    status: "НАБЛЮДАЕТСЯ"
    source_ids: ["W1"]

trust_evidence:
  yandex_rating:
    value: 4.6
    status: "НАБЛЮДАЕТСЯ"
    source_ids: ["W1", "W2"]
  yandex_ratings_count:
    value: 74
    status: "НАБЛЮДАЕТСЯ"
    source_ids: ["W1", "W2"]
  yandex_reviews_count:
    value: 50
    status: "НАБЛЮДАЕТСЯ"
    source_ids: ["W1", "W2"]
  attribution_to_current_legal_entity:
    value: null
    status: "КОНФЛИКТ"
    source_ids: ["W2", "W5", "W10"]
  physical_workshop:
    value: "помещение с обозначением «Кузовной ремонт»"
    status: "НАБЛЮДАЕТСЯ"
    source_ids: ["W13"]
  certificates:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  partnerships:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []

contacts:
  phone:
    value: "+375 29 108-96-19"
    status: "ПОДТВЕРЖДЕНО"
    source_ids: ["W1", "W4", "W8"]
  email:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: ["W4"]
  messenger_links:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  contact_person:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []

digital_assets:
  yandex_maps:
    value: "https://yandex.by/maps/org/estetavtoplyus/151981486834/"
    status: "ПОДТВЕРЖДЕНО"
    source_ids: ["U1", "W1"]
  egr:
    value: "https://egr.gov.by/egrmobile/information?pan=193914733"
    status: "ПОДТВЕРЖДЕНО"
    source_ids: ["W4"]
  website:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  historical_domain:
    value: "https://покраска-авто.бел/"
    status: "КОНФЛИКТ"
    source_ids: ["W8", "W10", "W14"]
  auto2:
    value: "https://mn.auto2.info/minsk/estetavtoplyus-337668/"
    status: "НАБЛЮДАЕТСЯ"
    source_ids: ["W8"]
  forsage:
    value: "https://forsage.by/service/sto/4248-estetavtoplyus-minsk-card/"
    status: "НАБЛЮДАЕТСЯ"
    source_ids: ["W9"]
  two_gis_current_brand:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: ["W10"]
  instagram:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  tiktok:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  vk:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  telegram:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []

observed_tech:
  website_forms:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: ["W14"]
  online_booking:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  online_payment:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  analytics:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: ["W14"]
  crm:
    value: null
    status: "НЕИЗВЕСТНО"
    source_ids: []
  map_actions:
    value:
      - "показать телефон"
      - "построить маршрут"
      - "просмотр отзывов"
      - "просмотр фотографий"
    status: "НАБЛЮДАЕТСЯ"
    source_ids: ["W1"]

sources:
  user_sources: ["U1"]
  web_sources:
    - "W1"
    - "W2"
    - "W3"
    - "W4"
    - "W5"
    - "W6"
    - "W7"
    - "W8"
    - "W9"
    - "W10"
    - "W11"
    - "W12"
    - "W13"
    - "W14"

unknowns:
  - field: "continuity_with_celavto"
    impact: "нельзя корректно атрибутировать старые отзывы, стаж и кейсы"
    status: "НЕИЗВЕСТНО"
    source_ids: ["W2", "W5", "W10"]
  - field: "prices"
    impact: "невозможно определить ценовой сегмент"
    status: "НЕИЗВЕСТНО"
    source_ids: []
  - field: "payment_methods"
    impact: "неполные коммерческие условия"
    status: "НЕИЗВЕСТНО"
    source_ids: []
  - field: "warranty"
    impact: "невозможно оценить обязательства по качеству"
    status: "НЕИЗВЕСТНО"
    source_ids: []
  - field: "insurance_process"
    impact: "заявление о страховых случаях нельзя использовать без проверки"
    status: "НЕИЗВЕСТНО"
    source_ids: ["W3", "W11"]
  - field: "official_website_and_socials"
    impact: "цифровой контур исследован не полностью"
    status: "НЕИЗВЕСТНО"
    source_ids: ["W14"]
  - field: "team_and_capacity"
    impact: "невозможно оценить реальные сроки и пропускную способность"
    status: "НЕИЗВЕСТНО"
    source_ids: []

conflicts:
  - field: "registration_date"
    versions:
      - value: "2025-10-05"
        source_ids: ["W7"]
      - value: "2025-10-06"
        source_ids: ["W5", "W6"]
      - value: "2025-10-07"
        source_ids: ["W6"]
    resolution: null
  - field: "brand_history"
    versions:
      - value: "текущая карточка ЭстетАвтоПлюс"
        source_ids: ["W1"]
      - value: "отзывы и активы ЦельАвто"
        source_ids: ["W2", "W10", "W11", "W12"]
    resolution: null
  - field: "operating_building_number"
    versions:
      - value: "95, корпус 3"
        source_ids: ["W1", "W8"]
      - value: "95, корпус 2"
        source_ids: ["W10"]
    resolution: null
  - field: "historical_domain_ownership"
    versions:
      - value: "указан у ЦельАвто"
        source_ids: ["W10"]
      - value: "указан агрегатором рядом с ЭстетАвтоПлюс"
        source_ids: ["W8"]
    resolution: null