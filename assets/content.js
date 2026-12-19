'use strict';

// Localized fields use [English, Azerbaijani, Russian]. Paths are relative to index.html.
// The README describes how to add verified items, media, findings and documents.
window.tradeContent = {
  media: {
    hero: { src: 'assets/photos/hero-truck.jpg', position: 'center 58%', mobilePosition: '70% 50%' },
    roadFreight: { src: 'assets/photos/hero-truck.jpg', position: '78% center' },
    warehouse: { src: 'assets/photos/warehouse.jpg', position: 'center 55%' },
    freight: { src: 'assets/photos/freight.jpg', position: 'center 54%' },
    founder: null // { src: 'assets/photos/founder.jpg', position: 'center', alt: [...] }
  },

  barriers: [
    { icon: 'truck', title: ['High transport costs', 'Yüksək daşınma xərcləri', 'Высокие расходы на перевозку'], text: ['A dedicated shipment can absorb much of the margin on a small order.', 'Ayrıca göndəriş kiçik sifarişdən əldə olunan qazancın böyük hissəsini apara bilər.', 'Отдельная отправка может поглотить значительную часть прибыли от небольшого заказа.'] },
    { icon: 'boxes', title: ['Fragmented cargo volumes', 'Pərakəndə yük həcmləri', 'Небольшие партии груза'], text: ['Small consignments often leave paid vehicle space unused.', 'Kiçik partiyalar daşınma üçün ödənilmiş yerin bir hissəsini boş qoya bilər.', 'Малые партии часто занимают лишь часть оплаченного места в машине.'] },
    { icon: 'file', title: ['Limited export experience', 'Məhdud ixrac təcrübəsi', 'Ограниченный опыт экспорта'], text: ['Quotes, packing rules and paperwork take time to learn and coordinate.', 'Qiymət təkliflərini, qablaşdırma qaydalarını və sənədləri öyrənmək və uzlaşdırmaq vaxt tələb edir.', 'Чтобы разобраться в тарифах, требованиях к упаковке и документах, нужно время.'] },
    { icon: 'chart', title: ['Upfront financial barriers', 'İlkin maliyyə maneələri', 'Высокие стартовые затраты'], text: ['Deposits, handling and brokerage put pressure on working capital.', 'Avans, yükün emalı və broker xidmətləri dövriyyə vəsaitinə təzyiq göstərir.', 'Авансы, обработка грузов и услуги брокера требуют оборотных средств.'] }
  ],

  solution: [
    { icon: 'box', title: ['Individual producers', 'Ayrı-ayrı istehsalçılar', 'Отдельные производители'], text: ['Each producer records the destination, cargo dimensions, readiness date and handling requirements for their order.', 'Hər istehsalçı sifarişin təyinat yerini, yük ölçülərini, hazır olma tarixini və emal tələblərini qeyd edir.', 'Каждый производитель указывает пункт назначения, габариты, дату готовности заказа и требования к обработке.'] },
    { icon: 'boxes', title: ['Cargo consolidation', 'Yüklərin birləşdirilməsi', 'Консолидация грузов'], text: ['Group orders with compatible destinations, delivery windows and cargo requirements at a consolidation point.', 'Təyinat yerləri, çatdırılma vaxtları və yük tələbləri uyğun olan sifarişləri bir məntəqədə birləşdirin.', 'Грузы с совместимыми пунктами назначения, сроками и условиями перевозки объединяют в одном пункте.'] },
    { icon: 'truck', title: ['Shared transport costs', 'Birgə daşınma xərcləri', 'Общие транспортные расходы'], text: ['Compare a group quote with individual bookings, then allocate the freight bill by each shipment’s share of weight or volume.', 'Qrup üçün qiymət təklifini fərdi sifarişlərlə müqayisə edin. Xərci hər yükün çəki və ya həcm payına görə bölüşdürün.', 'Общий тариф сравнивают с отдельными отправками, а расходы распределяют по доле веса или объёма каждого груза.'] },
    { icon: 'globe', title: ['International markets', 'Beynəlxalq bazarlar', 'Международные рынки'], text: ['Send the consolidated load on a planned route and keep each producer’s cargo labels, documents and delivery records identifiable.', 'Birləşdirilmiş yükü planlaşdırılmış marşrutla göndərin. Hər istehsalçının yük nişanlarını, sənədlərini və çatdırılma qeydlərini ayrıca izləyin.', 'Сборный груз отправляют по согласованному маршруту. Маркировка, документы и подтверждение доставки каждого производителя отслеживаются отдельно.'] }
  ],

  origin: { name: ['Baku', 'Bakı', 'Баку'], coords: [49.867, 40.409] },
  routes: [
    {
      id: 'tbilisi', city: ['Tbilisi', 'Tbilisi', 'Тбилиси'], country: ['Georgia', 'Gürcüstan', 'Грузия'],
      coords: [44.793, 41.715], label: [-13, -16, 'end'], bend: -12,
      operational: false, verification: null, distanceKm: 580, costAZN: [900, 1500],
      mode: ['Road freight', 'Avtomobil daşınması', 'Автоперевозка'],
      cargo: ['Boxed dry goods and packaged textiles', 'Qutulanmış quru mallar və qablaşdırılmış tekstil', 'Сухие товары в коробках и упакованный текстиль'],
      opportunity: ['Combine compatible pallets for a shared cross-border road trip with a single intake point in Baku.', 'Uyğun paletləri Bakıda vahid qəbul məntəqəsindən birgə sərhədlərarası reysə yığın.', 'Соберите совместимые палеты в одном пункте приёма в Баку для общей международной автоперевозки.']
    },
    {
      id: 'istanbul', city: ['Istanbul', 'İstanbul', 'Стамбул'], country: ['Türkiye', 'Türkiyə', 'Турция'],
      coords: [28.978, 41.008], label: [-13, 24, 'end'], bend: 32,
      operational: false, verification: null, distanceKm: 2300, costAZN: [2800, 4500],
      mode: ['Road via Georgia', 'Gürcüstan üzərindən avtomobil daşınması', 'Автоперевозка через Грузию'],
      cargo: ['Shelf-stable products and non-hazardous packaged goods', 'Otaq temperaturunda saxlanılan məhsullar və təhlükəsiz qablaşdırılmış mallar', 'Товары длительного хранения и упакованные неопасные грузы'],
      opportunity: ['Try a common dispatch window and compare a shared trailer quote against separate bookings.', 'Vahid göndəriş vaxtı seçin və birgə qoşqu üçün qiyməti ayrıca sifarişlərlə müqayisə edin.', 'Согласуйте общее время отправки и сравните тариф на одну машину с отдельными заказами.']
    },
    {
      id: 'aktau', city: ['Aktau', 'Aktau', 'Актау'], country: ['Kazakhstan', 'Qazaxıstan', 'Казахстан'],
      coords: [51.169, 43.652], label: [14, -9, 'start'], bend: 22,
      operational: false, verification: null, distanceKm: 510, costAZN: [1700, 3000],
      mode: ['Road and Caspian ferry via Alat', 'Ələt üzərindən avtomobil və Xəzər bərəsi', 'Автоперевозка и паром через Алят'],
      cargo: ['Palletized dry goods suitable for ferry handling', 'Bərə daşınmasına uyğun paletlənmiş quru mallar', 'Палетированные сухие грузы, пригодные для паромной перевозки'],
      opportunity: ['Group compatible shipments before terminal intake and compare terminal, ferry and road costs together.', 'Uyğun yükləri terminala qəbuldan əvvəl birləşdirin. Terminal, bərə və avtomobil xərclərini birlikdə müqayisə edin.', 'Сгруппируйте совместимые партии перед приёмом на терминале и сравните суммарные расходы на терминал, паром и автомобиль.']
    }
  ],

  calculator: {
    examples: { weight: { cargo: 250, otherCargo: 250 }, volume: { cargo: 1.2, otherCargo: 1.2 } },
    solo: 480, shared: 1200, producers: 4, handling: 40
  },

  academy: [
    {
      id: 'international-freight', icon: 'globe', photo: 'freight',
      title: ['International freight basics', 'Beynəlxalq yükdaşımaların əsasları', 'Основы международных перевозок'],
      summary: ['Understand transport modes, delivery scope and the information a carrier needs.', 'Nəqliyyat növlərini, çatdırılma şərtlərini və daşıyıcının lazım bildiyi məlumatları öyrənin.', 'Разберитесь в видах транспорта, составе услуг и данных, которые нужны перевозчику.'],
      steps: [
        ['Choose a mode by comparing the delivery window, cargo characteristics, transfers and total cost.', 'Çatdırılma vaxtını, yük xüsusiyyətlərini, köçürmələri və ümumi xərci müqayisə edib nəqliyyat növü seçin.', 'Выбирайте транспорт по срокам, характеристикам груза, перегрузкам и полной стоимости.'],
        ['Give carriers the pickup point, delivery point, cargo dimensions, weight and ready date.', 'Daşıyıcıya yükləmə və çatdırılma ünvanlarını, ölçüləri, çəkini və hazırlıq tarixini bildirin.', 'Сообщите перевозчику адреса забора и доставки, габариты, вес и дату готовности груза.'],
        ['Confirm where the quote starts and ends and who handles terminals, transfers and last-mile delivery.', 'Təklifin haradan başlayıb harada bitdiyini, terminal, köçürmə və son çatdırılmaya kimin cavabdeh olduğunu dəqiqləşdirin.', 'Уточните границы тарифа и ответственность за терминалы, перегрузки и доставку до получателя.']
      ]
    },
    {
      id: 'cargo-consolidation', icon: 'boxes', photo: 'warehouse',
      diagram: 'solution',
      title: ['Cargo consolidation', 'Yüklərin birləşdirilməsi', 'Консолидация грузов'],
      summary: ['Plan a shared load and screen for cargo that can travel together.', 'Birgə yükü planlaşdırın və eyni reysdə daşına bilən malları müəyyən edin.', 'Спланируйте общий рейс и определите, какие грузы совместимы.'],
      steps: [
        ['Group by destination, shipment readiness and compatible handling needs.', 'Yükləri təyinat yeri, hazırlıq vaxtı və emal tələblərinə uyğun qruplaşdırın.', 'Группируйте партии по пункту назначения, дате готовности и требованиям к обработке.'],
        ['Record the number, weight and dimensions of every carton or pallet. Keep each owner’s labels visible.', 'Hər qutu və ya paletin sayını, çəkisini və ölçülərini yazın. Hər sahibin nişanı görünən yerdə olsun.', 'Укажите количество, вес и размеры коробок или палет. Сохраняйте видимой маркировку владельца.'],
        ['Agree on freight allocation, terminal handling and delivery proof before cargo is accepted.', 'Yük qəbul edilməzdən əvvəl xərc bölgüsünü, terminal emalını və çatdırılma təsdiqini razılaşdırın.', 'До приёмки груза согласуйте распределение тарифа, обработку на терминале и подтверждение доставки.']
      ]
    },
    {
      id: 'export-preparation', icon: 'box',
      title: ['Export preparation', 'İxraca hazırlıq', 'Подготовка к экспорту'],
      summary: ['Prepare the order, packaging, labels and handover details.', 'Sifarişi, qablaşdırmanı, etiketləri və təhvil məlumatlarını hazırlayın.', 'Подготовьте заказ, упаковку, маркировку и данные для передачи груза.'],
      steps: [
        ['Check product restrictions and packaging requirements for the destination and mode with your customs broker or carrier.', 'Təyinat ölkəsinin və nəqliyyat növünün məhsul və qablaşdırma tələblərini broker və ya daşıyıcı ilə yoxlayın.', 'Уточните у брокера или перевозчика ограничения по товару и требования к упаковке для выбранной страны и транспорта.'],
        ['Record gross and net weight, outer dimensions, package count and any stacking limits.', 'Brutto və netto çəkini, xarici ölçüləri, bağlama sayını və üst-üstə yığma məhdudiyyətlərini qeyd edin.', 'Запишите вес брутто и нетто, внешние габариты, количество мест и ограничения по штабелированию.'],
        ['Confirm pickup, receiver details and how exceptions will be reported.', 'Yükün götürülmə vaxtını, alıcı məlumatlarını və gözlənilməz halların necə bildiriləcəyini dəqiqləşdirin.', 'Подтвердите время забора, данные получателя и порядок уведомления о проблемах.']
      ]
    },
    {
      id: 'shipping-documentation', icon: 'file',
      title: ['Shipping documentation', 'Daşınma sənədləri', 'Перевозочные документы'],
      summary: ['Organize commercial, packing, transport and customs information.', 'Kommersiya, qablaşdırma, nəqliyyat və gömrük məlumatlarını hazırlayın.', 'Соберите коммерческие, упаковочные, транспортные и таможенные сведения.'],
      steps: [
        ['Prepare a commercial invoice and packing list. Check that descriptions, quantities and package references agree.', 'Kommersiya fakturasını və qablaşdırma siyahısını hazırlayın. Təsvirlərin, miqdarın və bağlama nömrələrinin uyğunluğunu yoxlayın.', 'Подготовьте коммерческий инвойс и упаковочный лист. Сверьте описания, количество и номера грузовых мест.'],
        ['Confirm which transport document, origin evidence, certificates and declarations apply with the carrier or customs broker.', 'Tətbiq edilən nəqliyyat sənədlərini, mənşə təsdiqini, sertifikatları və bəyannamələri daşıyıcı və ya brokerlə dəqiqləşdirin.', 'Уточните у перевозчика или брокера применимые накладные, документы о происхождении, сертификаты и декларации.'],
        ['Keep a shipment file with final signed copies and the delivery record.', 'Son imzalı nüsxələri və çatdırılma qeydini yük qovluğunda saxlayın.', 'Храните окончательные подписанные копии и подтверждение доставки в папке отправки.']
      ]
    },
    {
      id: 'cost-management', icon: 'chart',
      title: ['Transport cost management', 'Daşınma xərclərinin idarə edilməsi', 'Управление расходами на перевозку'],
      summary: ['Compare quotes on equal terms and allocate group freight costs.', 'Qiymətləri eyni şərtlərlə müqayisə edin və birgə daşınma xərclərini bölüşdürün.', 'Сравните тарифы на одинаковых условиях и распределите общие расходы.'],
      steps: [
        ['Compare total quotes with the same origin, destination, cargo assumptions and delivery scope.', 'Eyni başlanğıc və təyinat yerləri, yük fərziyyələri və çatdırılma şərtləri ilə ümumi qiymətləri müqayisə edin.', 'Сравнивайте полные тарифы для одинаковых пунктов отправления и назначения, груза и состава услуг.'],
        ['Separate transport, terminal charges, brokerage and extra handling. Check minimum charges and quotation validity.', 'Daşınma, terminal, broker və əlavə emal xərclərini ayırın. Minimum ödənişləri və qiymətin qüvvədə olma müddətini yoxlayın.', 'Выделите перевозку, терминальные сборы, услуги брокера и обработку. Проверьте минимум к оплате и срок действия цены.'],
        ['Divide shared freight by agreed cargo share and compare each participant’s total with their standalone quote.', 'Birgə reysin xərcini razılaşdırılmış yük payına görə bölüşdürün və hər iştirakçının ümumi xərcini fərdi təkliflə müqayisə edin.', 'Распределите общий тариф по согласованным долям и сопоставьте сумму каждого участника с его индивидуальной ценой.']
      ]
    }
  ],

  academyHandbook: {
    en: { src: 'assets/documents/export-handbook-en.pdf', preview: ['assets/documents/export-handbook-en-1.png', 'assets/documents/export-handbook-en-2.png'] },
    az: { src: 'assets/documents/export-handbook-az.pdf', preview: ['assets/documents/export-handbook-az-1.png', 'assets/documents/export-handbook-az-2.png'] },
    ru: { src: 'assets/documents/export-handbook-ru.pdf', preview: ['assets/documents/export-handbook-ru-1.png', 'assets/documents/export-handbook-ru-2.png'] }
  },

  methodology: [
    ['Identify export barriers', 'İxrac maneələrini müəyyən et', 'Определить экспортные барьеры'],
    ['Analyze shipments and routes', 'Göndərişləri və marşrutları təhlil et', 'Изучить отправки и маршруты'],
    ['Compare costs', 'Xərcləri müqayisə et', 'Сравнить расходы'],
    ['Develop a consolidation model', 'Yüklərin birləşdirilməsi modelini hazırla', 'Разработать модель консолидации'],
    ['Implement', 'Tətbiq et', 'Реализовать модель'],
    ['Measure impact', 'Təsiri ölç', 'Измерить результаты']
  ],
  // Only findings explicitly cleared for publication appear, including any associated PDF.
  findings: [],

  // Set verified to true and supply evidence after checking the figure.
  impact: [
    { key: 'shipments', value: null, verified: false, evidence: null },
    { key: 'routesStudied', value: null, verified: false, evidence: null },
    { key: 'producersSupported', value: null, verified: false, evidence: null },
    { key: 'marketsReached', value: null, verified: false, evidence: null },
    { key: 'costReduction', format: 'percent', value: null, verified: false, evidence: null },
    { key: 'corporatePartners', value: null, verified: false, evidence: null }
  ],

  partner: {
    authorized: false,
    name: null, logo: null, website: null, description: null, scope: null,
    implementation: null, representative: null, letter: null, documents: []
  },

  gallery: [
    {
      id: 'road-freight', category: 'galleryTrucks', photo: 'roadFreight', illustrative: true, date: null,
      title: ['Road freight', 'Avtomobil daşımaları', 'Автоперевозки'],
      text: ['A tractor-trailer at a freight terminal.', 'Yük terminalında yarımqoşqulu yük maşını.', 'Тягач с полуприцепом на грузовом терминале.']
    },
    {
      id: 'warehouse', category: 'galleryWarehouses', photo: 'warehouse', illustrative: true, date: null,
      title: ['Warehouse staging', 'Anbarda yük hazırlığı', 'Подготовка груза на складе'],
      text: ['A storage aisle for organizing palletized goods.', 'Paletlənmiş malları yerləşdirmək üçün anbar keçidi.', 'Складской проход с местами для хранения палет.']
    },
    {
      id: 'cargo-terminal', category: 'galleryConsolidation', photo: 'freight', illustrative: true, date: null,
      title: ['Container handling', 'Konteynerlərin emalı', 'Обработка контейнеров'],
      text: ['A terminal where cargo units are staged before departure.', 'Yük vahidlərinin göndərişdən əvvəl yerləşdirildiyi terminal.', 'Терминал, где размещают грузовые единицы перед отправкой.']
    }
  ],

  founder: {
    name: 'Hasan Habibzada',
    bio: [
      ['Hasan Habibzada founded TradeVeylo to expand the economic opportunities available to small Azerbaijani businesses. His vision is to bring international logistics, innovation and social entrepreneurship together so that more producers can reach customers abroad.',
        'Hasan Habibzada Azərbaycanın kiçik biznesləri üçün iqtisadi imkanları genişləndirmək məqsədilə TradeVeylo-nu təsis edib. Onun məqsədi daha çox istehsalçının xaricdəki müştərilərə çatması üçün beynəlxalq logistikanı, innovasiyanı və sosial sahibkarlığı bir araya gətirməkdir.',
        'Hasan Habibzada основал TradeVeylo, чтобы расширить экономические возможности малого бизнеса Азербайджана. Он стремится объединить международную логистику, инновации и социальное предпринимательство, чтобы больше производителей могли найти клиентов за рубежом.'],
      ['The project focuses on practical tools that give producers a clearer view of their options before they commit to shipping.',
        'Layihə istehsalçılara daşınma qərarı verməzdən əvvəl seçimlərini daha aydın görməyə imkan verən praktik alətlərə yönəlib.',
        'Проект создаёт практические инструменты, которые помогают производителям оценивать варианты до заказа перевозки.']
    ]
  }
};
