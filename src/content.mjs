// كل نصوص وإعدادات الموقع في مكان واحد.
// TODO قبل الإطلاق: استبدل كل قيمة فيها "X" أو مكتوب بجانبها TODO بالأرقام والبيانات الحقيقية.

export const site = {
  domain: 'https://alphaagy.com',
  // TODO: تأكيد رقم الواتساب الأساسي (مأخوذ من النموذج القديم).
  whatsapp: '9647703886311',
  phones: ['+964 770 388 6311', '+964 770 713 3370'],
  email: 'info@alphaagy.com',
  instagram: 'https://www.instagram.com/alphaagy/',
  // اترك الفيديو فارغاً لحين تجهيز الـ Showreel (MP4، 10-15 ثانية، أقل من 6MB).
  showreel: '',
  // TODO: تأكيد قائمة العملاء المسموح عرضها (مأخوذة من النموذج القديم + دولمانا).
  clients: ['Chocolate Saray', 'Shawarma Land', 'Lamassu', 'Dolmana', 'Veloce', 'A2M', 'ستائر القمر', 'الورد', 'جرزات قمر'],
};

const ar = {
  dir: 'rtl',
  lang: 'ar',
  name: 'ألفا',
  switchLabel: 'English',
  nav: { home: 'الرئيسية', work: 'الأعمال', cases: 'دراسات الحالة', about: 'من نحن', contact: 'ابدأ مشروعك' },
  meta: {
    home: ['وكالة ألفا | إنتاج إبداعي وإدارة حملات إعلانية', 'وكالة متكاملة في الإنتاج الإبداعي وإدارة الحملات الإعلانية الممولة (Media Buying) في العراق. نحوّل انتباه جمهورك إلى عملاء فعليين.'],
    work: ['أعمالنا | وكالة ألفا', 'معرض أعمال وكالة ألفا: Reels، حملات إعلانية، هويات بصرية وتصاميم.'],
    cases: ['دراسات الحالة | وكالة ألفا', 'نتائج حقيقية بالأرقام حققتها ألفا لعملائها في المبيعات وتكلفة الاستحواذ.'],
    about: ['من نحن | وكالة ألفا', 'رؤية وكالة ألفا وأسلوب عملها المبني على البيانات والإبداع.'],
    contact: ['ابدأ مشروعك | وكالة ألفا', 'احجز استشارة مجانية مع وكالة ألفا أو تواصل معنا مباشرة عبر واتساب.'],
  },
  cta: { consult: 'احجز استشارة مجانية', work: 'شاهد أعمالنا', whatsapp: 'تواصل معنا عبر واتساب', quote: 'اطلب عرض سعر لمشروعك', more: 'اقرأ التفاصيل الكاملة', allWork: 'كل الأعمال', allCases: 'كل دراسات الحالة' },
  hero: {
    kicker: 'Creative Production × Media Buying',
    title: ['نصنع محتوى يوقف التمرير..', 'وحملات تضاعف المبيعات.'],
    sub: 'وكالة متكاملة في الإنتاج الإبداعي وإدارة الحملات الإعلانية الممولة (Media Buying). نحوّل انتباه جمهورك إلى عملاء فعليين وأرقام نمو حقيقية.',
    scroll: 'مرّر للأسفل',
  },
  metrics: [
    { value: 'X', prefix: '+', suffix: 'M', label: 'مشاهدة عضوية وإعلانية' },
    { value: 'X', prefix: '+', suffix: '%', label: 'متوسط نمو مبيعات العملاء' },
    { value: 'X', prefix: '+', suffix: '', label: 'علامة تجارية تم تطويرها' },
    { value: 'ROAS', prefix: '', suffix: '', label: 'مرتفع مبني على تحليل البيانات' },
  ],
  clientsLabel: 'علامات تجارية وثقت بنا',
  services: {
    label: 'خدماتنا',
    title: 'منظومة متكاملة لنمو علامتك التجارية',
    items: [
      { icon: 'chart', title: 'إدارة الحملات الإعلانية', en: 'Media Buying', text: 'نخطط، نطلق، ونوسّع حملاتك الإعلانية على منصات ميتا وتيك توك وسناب شات بناءً على تحليل دقيق للبيانات، لضمان أقل تكلفة استحواذ وأعلى عائد على الإنفاق الإعلاني (ROAS).' },
      { icon: 'camera', title: 'الإنتاج المرئي والمونتاج', en: 'Video & Reels Production', text: 'إخراج وتصوير ومونتاج احترافي مصمم خصيصاً لخوارزميات السوشيال ميديا. نصنع فيديوهات تشد الانتباه من أول ثانيتين وتوصل رسالتك بوضوح.' },
      { icon: 'pen', title: 'الهوية البصرية والتصميم', en: 'Branding & Design', text: 'نبني حضوراً بصرياً متماسكاً يعكس قيمة مشروعك، من تصميم الشعار والهوية الكاملة إلى تصاميم الحملات الإعلانية الاحترافية.' },
      { icon: 'target', title: 'استراتيجيات المحتوى', en: 'Content Strategy', text: 'لا ننشر لمجرد التواجد. نضع خطة محتوى مدروسة تخاطب نقاط ألم جمهورك وتبني الثقة قبل أن تطلب منهم الشراء.' },
    ],
  },
  work: {
    label: 'أعمالنا',
    title: 'شغل يُشاهَد.. ويبيع',
    intro: 'مختارات من الـ Reels والحملات والهويات اللي صنعناها لعملائنا.',
    filters: { all: 'الكل', reels: 'Reels', ads: 'حملات إعلانية', brand: 'هويات وتصاميم' },
    // TODO: استبدل بأعمال حقيقية (صورة أو فيديو لكل عمل).
    items: [
      { cat: 'reels', title: 'Reels لمطعم', client: 'Dolmana' },
      { cat: 'ads', title: 'حملة مبيعات رمضان', client: 'عميل تجزئة' },
      { cat: 'brand', title: 'هوية بصرية كاملة', client: 'براند أزياء' },
      { cat: 'reels', title: 'تصوير منتجات', client: 'Chocolate Saray' },
      { cat: 'ads', title: 'حملة رسائل واتساب', client: 'عيادة' },
      { cat: 'brand', title: 'تصميم تغليف', client: 'منتج غذائي' },
    ],
  },
  cases: {
    label: 'دراسات الحالة',
    title: 'الأرقام تتحدث نيابةً عنا',
    labels: { challenge: 'التحدي', solution: 'الحل من ألفا', result: 'النتيجة' },
    // TODO: استبدل بثلاث حالات حقيقية وأرقامها.
    items: [
      { sector: 'براند أزياء', challenge: 'انخفاض معدل التحويل وارتفاع تكلفة الرسالة الواحدة رغم جودة المنتج.', solution: 'إعادة صياغة الزوايا البيعية، تصوير 6 فيديوهات Reels بأسلوب إبداعي سريع، وإعادة هيكلة الحملات الإعلانية على Meta.', results: ['مضاعفة المبيعات بنسبة X% خلال 60 يوماً', 'خفض تكلفة الاستحواذ بنسبة X%'], stat: '+X%' },
      { sector: 'مطعم', challenge: 'حضور قوي على السوشيال بدون طلبات حقيقية، والإعلانات تجيب تفاعل فقط.', solution: 'تحويل الهدف من Engagement إلى Messages وطلبات، محتوى أكل بزوايا شهية، وعروض محددة بوقت.', results: ['زيادة الطلبات بنسبة X% خلال 30 يوماً', 'تكلفة الطلب الواحد $X'], stat: 'X×' },
      { sector: 'عيادة', challenge: 'حجوزات قليلة وتكلفة Lead مرتفعة مع جمهور واسع وغير مستهدف.', solution: 'بناء Lead Funnel على واتساب، محتوى توعوي يبني الثقة، وإعادة استهداف المتفاعلين.', results: ['خفض تكلفة الـ Lead بنسبة X%', '+X حجز شهرياً'], stat: '−X%' },
    ],
  },
  why: {
    label: 'لماذا ألفا',
    title: 'لماذا يختار أصحاب المشاريع العمل معنا؟',
    quote: ['الإبداع بلا مبيعات مجرد فن..', 'في ألفا، ندمج الاثنين.'],
    items: [
      { title: 'نربط الإبداع بالنتيجة', text: 'المصمم والمونتير يعملان جنباً إلى جنب مع الـ Media Buyer؛ كل لقطة تُصوَّر لهدف بيعي واضح.' },
      { title: 'سرعة التنفيذ والتطوير', text: 'نراقب أداء الإعلانات يومياً ونحدّث المحتوى الإبداعي باستمرار لتجنب تشبّع الجمهور (Ad Fatigue).' },
      { title: 'أحدث أدوات الذكاء الاصطناعي', text: 'نوظف تقنيات الذكاء الاصطناعي في تحليل السوق، تسريع الإنتاج، وتحسين استهداف الحملات.' },
    ],
  },
  final: {
    title: 'جاهز لنقل مشروعك إلى المستوى التالي؟',
    text: 'دعنا نراجع وضعك التسويقي الحالي ونضع لك خطة واضحة للنمو. تواصل معنا الآن وابدأ رحلتك مع ألفا.',
  },
  about: {
    label: 'من نحن',
    title: 'وكالة تفكر بعقلية المبيعات.. وتنتج بعين المخرج',
    intro: 'ألفا وكالة عراقية متكاملة تجمع الإنتاج الإبداعي وإدارة الحملات الممولة تحت سقف واحد. ما نفصل بين اللقطة والرقم: كل فيديو نصوّره له هدف بيعي، وكل حملة نطلقها تُقاس بالعائد.',
    visionTitle: 'رؤيتنا',
    vision: 'أن نكون الشريك الأول لكل مشروع عربي يريد نمواً حقيقياً، مبنياً على البيانات وليس على التخمين.',
    methodTitle: 'أسلوب عملنا',
    method: [
      { title: 'تحليل', text: 'نراجع حساباتك الإعلانية، منافسيك، وجمهورك قبل أي خطوة.' },
      { title: 'استراتيجية', text: 'نحدد الزوايا البيعية والعروض والـ KPIs بوضوح.' },
      { title: 'إنتاج', text: 'نصوّر ونصمم ونكتب محتوى مبني على الاستراتيجية.' },
      { title: 'إطلاق', text: 'نطلق الحملات مع اختبارات A/B للـ Creatives والجماهير.' },
      { title: 'توسيع', text: 'نوسّع الرابح ونوقف الخاسر بقرارات يومية مبنية على الأرقام.' },
    ],
    teamTitle: 'فريق العمل',
    // TODO: أسماء وأدوار الفريق وصورهم.
    team: [
      { name: 'زكريا العريبي', role: 'المؤسس والمدير التنفيذي · Media Buyer' },
      { name: 'X', role: 'Creative Director' },
      { name: 'X', role: 'Video Editor & Colorist' },
      { name: 'X', role: 'Graphic Designer' },
    ],
  },
  contact: {
    label: 'ابدأ مشروعك',
    title: 'خلّينا نبني خطة نموك',
    intro: 'اختر الخدمة اللي تحتاجها واكتب لنا عن مشروعك. الرسالة توصلنا مباشرة على واتساب ونرد خلال ساعات العمل.',
    fields: { name: 'الاسم', business: 'اسم المشروع / المجال', services: 'شنو تحتاج؟', budget: 'الميزانية الشهرية التقريبية للإعلانات', message: 'حدّثنا عن هدفك', submit: 'أرسل عبر واتساب' },
    budgets: ['أقل من \u2066$500\u2069', '\u2066$500 – $2,000\u2069', '\u2066$2,000 – $5,000\u2069', 'أكثر من \u2066$5,000\u2069'],
    serviceOptions: ['Media Buying', 'تصوير ومونتاج', 'هوية وتصميم', 'استراتيجية محتوى', 'باقة متكاملة'],
    waIntro: 'مرحباً ألفا، أريد استشارة',
    direct: 'أو تواصل مباشرة',
  },
  footer: { tagline: 'إبداع يبيع. أرقام تتكلم.', rights: 'جميع الحقوق محفوظة', location: 'الموصل · أربيل، العراق' },
};

const en = {
  dir: 'ltr',
  lang: 'en',
  name: 'Alpha',
  switchLabel: 'العربية',
  nav: { home: 'Home', work: 'Work', cases: 'Case Studies', about: 'About', contact: 'Start a Project' },
  meta: {
    home: ['Alpha Agency | Creative Production & Media Buying', 'A full-service agency for creative production and paid media buying in Iraq. We turn your audience’s attention into real customers.'],
    work: ['Work | Alpha Agency', 'Alpha Agency portfolio: Reels, ad campaigns, brand identities and design.'],
    cases: ['Case Studies | Alpha Agency', 'Real, measurable results Alpha delivered for clients in sales and acquisition cost.'],
    about: ['About | Alpha Agency', 'Alpha Agency’s vision and data-driven creative way of working.'],
    contact: ['Start a Project | Alpha Agency', 'Book a free consultation with Alpha Agency or reach us directly on WhatsApp.'],
  },
  cta: { consult: 'Book a free consultation', work: 'See our work', whatsapp: 'Chat with us on WhatsApp', quote: 'Get a project quote', more: 'Read the full story', allWork: 'All work', allCases: 'All case studies' },
  hero: {
    kicker: 'Creative Production × Media Buying',
    title: ['Content that stops the scroll.', 'Campaigns that multiply sales.'],
    sub: 'A full-service agency for creative production and paid media buying. We turn your audience’s attention into real customers and real growth numbers.',
    scroll: 'Scroll',
  },
  metrics: [
    { value: 'X', prefix: '+', suffix: 'M', label: 'Organic & paid views' },
    { value: 'X', prefix: '+', suffix: '%', label: 'Average client sales growth' },
    { value: 'X', prefix: '+', suffix: '', label: 'Brands developed' },
    { value: 'ROAS', prefix: '', suffix: '', label: 'High, driven by data analysis' },
  ],
  clientsLabel: 'Brands that trust us',
  services: {
    label: 'Services',
    title: 'One system to grow your brand',
    items: [
      { icon: 'chart', title: 'Media Buying', en: 'Paid Campaigns', text: 'We plan, launch and scale your campaigns on Meta, TikTok and Snapchat based on precise data analysis, for the lowest acquisition cost and the highest return on ad spend (ROAS).' },
      { icon: 'camera', title: 'Video & Reels Production', en: 'Production', text: 'Direction, filming and editing built for social algorithms. Videos that grab attention in the first two seconds and deliver your message clearly.' },
      { icon: 'pen', title: 'Branding & Design', en: 'Identity', text: 'A consistent visual presence that reflects your value, from logo and full identity to high-performing ad creatives.' },
      { icon: 'target', title: 'Content Strategy', en: 'Strategy', text: 'We don’t post just to be present. A planned content strategy that speaks to your audience’s pain points and builds trust before asking them to buy.' },
    ],
  },
  work: {
    label: 'Work',
    title: 'Work that gets watched.. and sells',
    intro: 'Selected Reels, campaigns and identities we built for our clients.',
    filters: { all: 'All', reels: 'Reels', ads: 'Campaigns', brand: 'Branding' },
    items: [
      { cat: 'reels', title: 'Restaurant Reels', client: 'Dolmana' },
      { cat: 'ads', title: 'Ramadan sales campaign', client: 'Retail client' },
      { cat: 'brand', title: 'Full brand identity', client: 'Fashion brand' },
      { cat: 'reels', title: 'Product shoot', client: 'Chocolate Saray' },
      { cat: 'ads', title: 'WhatsApp leads campaign', client: 'Clinic' },
      { cat: 'brand', title: 'Packaging design', client: 'Food product' },
    ],
  },
  cases: {
    label: 'Case Studies',
    title: 'The numbers speak for us',
    labels: { challenge: 'Challenge', solution: 'Alpha’s solution', result: 'Result' },
    items: [
      { sector: 'Fashion brand', challenge: 'Low conversion rate and high cost per message despite a strong product.', solution: 'Rewrote the sales angles, shot 6 fast-paced creative Reels, and restructured the Meta campaigns.', results: ['Sales up X% in 60 days', 'Acquisition cost down X%'], stat: '+X%' },
      { sector: 'Restaurant', challenge: 'Strong social presence but no real orders; ads only brought engagement.', solution: 'Switched objectives from Engagement to Messages and orders, appetizing food content, and time-bound offers.', results: ['Orders up X% in 30 days', 'Cost per order $X'], stat: 'X×' },
      { sector: 'Clinic', challenge: 'Few bookings and expensive leads from a broad, untargeted audience.', solution: 'Built a WhatsApp lead funnel, trust-building educational content, and retargeting of engagers.', results: ['Cost per lead down X%', '+X bookings per month'], stat: '−X%' },
    ],
  },
  why: {
    label: 'Why Alpha',
    title: 'Why business owners choose us',
    quote: ['Creativity without sales is just art.', 'At Alpha, we merge both.'],
    items: [
      { title: 'Creative tied to results', text: 'Designers and editors work side by side with the Media Buyer; every shot has a clear sales goal.' },
      { title: 'Fast execution & iteration', text: 'We monitor ads daily and refresh creatives continuously to avoid Ad Fatigue.' },
      { title: 'Latest AI tools', text: 'We use AI for market analysis, faster production and sharper campaign targeting.' },
    ],
  },
  final: {
    title: 'Ready to take your business to the next level?',
    text: 'Let us review your current marketing and build a clear growth plan for you. Reach out now and start your journey with Alpha.',
  },
  about: {
    label: 'About',
    title: 'An agency that thinks in sales.. and shoots like a director',
    intro: 'Alpha is a full-service Iraqi agency combining creative production and paid media under one roof. We never separate the shot from the number: every video has a sales goal, and every campaign is measured by return.',
    visionTitle: 'Our vision',
    vision: 'To be the first partner for every Arab business that wants real growth, built on data, not guesswork.',
    methodTitle: 'How we work',
    method: [
      { title: 'Audit', text: 'We review your ad accounts, competitors and audience before any move.' },
      { title: 'Strategy', text: 'We define sales angles, offers and KPIs clearly.' },
      { title: 'Production', text: 'We shoot, design and write content built on the strategy.' },
      { title: 'Launch', text: 'We launch with A/B tests on creatives and audiences.' },
      { title: 'Scale', text: 'We scale winners and cut losers with daily data-driven decisions.' },
    ],
    teamTitle: 'The team',
    team: [
      { name: 'Zakaria Al-Uraiby', role: 'Founder & CEO · Media Buyer' },
      { name: 'X', role: 'Creative Director' },
      { name: 'X', role: 'Video Editor & Colorist' },
      { name: 'X', role: 'Graphic Designer' },
    ],
  },
  contact: {
    label: 'Start a Project',
    title: 'Let’s build your growth plan',
    intro: 'Pick the service you need and tell us about your business. Your message reaches us directly on WhatsApp and we reply during working hours.',
    fields: { name: 'Name', business: 'Business / industry', services: 'What do you need?', budget: 'Approximate monthly ad budget', message: 'Tell us about your goal', submit: 'Send via WhatsApp' },
    budgets: ['Under $500', '$500 – $2,000', '$2,000 – $5,000', 'Over $5,000'],
    serviceOptions: ['Media Buying', 'Video & Editing', 'Branding & Design', 'Content Strategy', 'Full package'],
    waIntro: 'Hi Alpha, I’d like a consultation',
    direct: 'Or reach us directly',
  },
  footer: { tagline: 'Creative that sells. Numbers that talk.', rights: 'All rights reserved', location: 'Mosul · Erbil, Iraq' },
};

export const langs = { ar, en };
