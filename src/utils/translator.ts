import { SUPPORTED_LANGUAGES, SupportedLanguage, LanguageCode } from './i18n';

export { SUPPORTED_LANGUAGES };
export type { SupportedLanguage, LanguageCode };

export interface TranslationRequest {
  text: string;
  sourceLanguage?: string;
  targetLanguage: string;
}

export interface TranslationResponse {
  originalText: string;
  originalLanguage: string;
  targetLanguage: string;
  translatedText: string;
  cached?: boolean;
}

// In-Memory Fast Client-Side Translation Cache
const clientTranslationCache = new Map<string, string>();

// In-Flight Request Deduplication: prevents duplicate parallel API calls
const pendingClientRequests = new Map<string, Promise<TranslationResponse>>();

/**
 * Fast synchronous cache check
 */
export function getCachedTranslation(messageId: string, targetLanguage: string): string | null {
  const key = `${messageId}:${targetLanguage}`;
  return clientTranslationCache.get(key) || null;
}

/**
 * Detect script/language of message text locally for instant feedback
 */
export function detectLanguageLocally(text: string): LanguageCode {
  if (!text || !text.trim()) return 'en';

  const clean = text.trim();

  // Korean Hangul
  if (/[\uAC00-\uD7AF\u1100-\u11FF]/.test(clean)) return 'ko';
  // Japanese Hiragana / Katakana
  if (/[\u3040-\u309F\u30A0-\u30FF]/.test(clean)) return 'ja';
  // Chinese Hanzi
  if (/[\u4E00-\u9FFF]/.test(clean)) return 'zh';
  // Arabic script
  if (/[\u0600-\u06FF]/.test(clean)) return 'ar';
  // Hindi Devanagari script
  if (/[\u0900-\u097F]/.test(clean)) return 'hi';
  // Thai script
  if (/[\u0E00-\u0E7F]/.test(clean)) return 'th';
  // Amharic (Ethiopic script)
  if (/[\u1200-\u137F]/.test(clean)) return 'am';
  // Myanmar (Burmese script)
  if (/[\u1000-\u109F\uAA60-\uAA7F]/.test(clean)) return 'my';
  // Cyrillic (Russian)
  if (/[\u0400-\u04FF]/.test(clean)) return 'ru';
  // Vietnamese specific characters
  if (/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(clean)) return 'vi';
  // Turkish specific characters
  if (/[ğışİĞŞçÇöÖüÜ]/i.test(clean) && !/[éèêëàâäôû]/i.test(clean)) return 'tr';
  // Polish specific characters
  if (/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(clean)) return 'pl';
  // German umlauts/eszett
  if (/[äöüß]/i.test(clean) && !/[ñç¿¡]/i.test(clean)) return 'de';
  // French accents
  if (/[éèêëàâçîïôùûœæ]/i.test(clean)) return 'fr';
  // Spanish inverted punctuation or ñ
  if (/[¿¡ñáéíóú]/i.test(clean)) return 'es';
  // Portuguese tildes and accents
  if (/[ãõâêôáéíóúç]/i.test(clean)) return 'pt';
  // Dutch specific diphthongs or patterns
  if (/\b(het|de|een|en|van|ik|je|we|zijn)\b/i.test(clean)) return 'nl';
  // Indonesian common words
  if (/\b(saya|kamu|kita|yang|di|dan|bisa|ini|itu)\b/i.test(clean)) return 'id';
  // Filipino common words
  if (/\b(ang|mga|ng|sa|ako|ikaw|kami|tayo|kumusta|salamat)\b/i.test(clean)) return 'fil';

  return 'en';
}

/**
 * High-Speed Phrase dictionary for instant (0ms) translations across all supported languages
 */
const COMMON_PHRASES: Record<string, Partial<Record<LanguageCode, string>>> = {
  'hey everyone! welcome to the table 😊': {
    en: 'Hey everyone! Welcome to the table 😊',
    ko: '여러분 안녕하세요! 테이블에 오신 것을 환영해요 😊',
    fr: 'Salut tout le monde ! Bienvenue à la table 😊',
    de: 'Hallo zusammen! Willkommen am Tisch 😊',
    es: '¡Hola a todos! Bienvenidos a la mesa 😊',
    pt: 'Olá a todos! Bem-vindos à mesa 😊',
    ar: 'أهلاً بالجميع! مرحباً بكم في الطاولة 😊',
    hi: 'सभी को नमस्ते! टेबल पर स्वागत है 😊',
    ru: 'Всем привет! Добро пожаловать за стол 😊',
    tr: 'Herkese merhaba! Masaya hoş geldiniz 😊',
    zh: '大家好！欢迎来到牌桌 😊',
    ja: 'みなさん、こんにちは！テーブルへようこそ 😊',
    it: 'Ciao a tutti! Benvenuti al tavolo 😊',
    id: 'Hai semuanya! Selamat datang di meja 😊',
    vi: 'Chào mọi người! Chào mừng đến với bàn chơi 😊',
    th: 'สวัสดีทุกคน! ยินดีต้อนรับสู่โต๊ะนะ 😊',
    fil: 'Kumusta sa lahat! Maligayang pagdating sa mesa 😊',
    pl: 'Cześć wszystkim! Witamy przy stole 😊',
    nl: 'Hallo allemaal! Welkom aan tafel 😊',
  },
  'hey everyone! welcome to the table': {
    en: 'Hey everyone! Welcome to the table',
    ko: '여러분 안녕하세요! 테이블에 오신 것을 환영해요',
    fr: 'Salut tout le monde ! Bienvenue à la table',
    de: 'Hallo zusammen! Willkommen am Tisch',
    es: '¡Hola a todos! Bienvenidos a la mesa',
    pt: 'Olá a todos! Bem-vindos à mesa',
    ar: 'أهلاً بالجميع! مرحباً بكم في الطاولة',
    hi: 'सभी को नमस्ते! टेबल पर स्वागत है',
    ru: 'Всем привет! Добро пожаловать за стол',
    tr: 'Herkese merhaba! Masaya hoş geldiniz',
    zh: '大家好！欢迎来到牌桌',
    ja: 'みなさん、こんにちは！テーブルへようこそ',
    it: 'Ciao a tutti! Benvenuti al tavolo',
    id: 'Hai semuanya! Selamat datang di meja',
    vi: 'Chào mọi người! Chào mừng đến với bàn chơi',
    th: 'สวัสดีทุกคน! ยินดีต้อนรับสู่โต๊ะนะ',
    fil: 'Kumusta sa lahat! Maligayang pagdating sa mesa',
    pl: 'Cześć wszystkim! Witamy przy stole',
    nl: 'Hallo allemaal! Welkom aan tafel',
  },
  'okay · 5 aug': {
    en: 'Okay · 5 Aug',
    ko: '알겠어요 · 8월 5일',
    fr: "D'accord · 5 août",
    de: 'Okay · 5. Aug.',
    es: 'De acuerdo · 5 de ago',
    pt: 'Tudo bem · 5 de ago',
    ar: 'حسناً · 5 أغسطس',
    hi: 'ठीक है · 5 अगस्त',
    ru: 'Хорошо · 5 авг',
    tr: 'Tamam · 5 Ağu',
    zh: '好的 · 8月5日',
    ja: '了解 · 8月5日',
    it: 'Va bene · 5 ago',
    id: 'Oke · 5 Agt',
    vi: 'Được rồi · 5 thg 8',
    th: 'ตกลง · 5 ส.ค.',
    fil: 'Sige · Ago 5',
    pl: 'Okej · 5 sie',
    nl: 'Oké · 5 aug',
  },
  'welcome to flirthubx table 001! ❤️ who wants to play some tunes?': {
    en: 'Welcome to FlirtHubX Table 001! ❤️ Who wants to play some tunes?',
    ko: 'FlirtHubX 테이블 001에 오신 것을 환영합니다! ❤️ 음악 틀고 싶으신 분 계신가요?',
    fr: 'Bienvenue sur la table 001 FlirtHubX ! ❤️ Qui veut mettre de la musique ?',
    de: 'Willkommen an FlirtHubX Tisch 001! ❤️ Wer möchte Musik anmachen?',
    es: '¡Bienvenidos a la Mesa 001 de FlirtHubX! ❤️ ¿Quién quiere poner música?',
    pt: 'Bem-vindos à Mesa 001 do FlirtHubX! ❤️ Quem quer tocar uma música?',
    ar: 'مرحباً بكم في طاولة FlirtHubX 001! ❤️ من يريد تشغيل بعض الأغاني؟',
    hi: 'FlirtHubX टेबल 001 में आपका स्वागत है! ❤️ कौन गाने बजाना चाहता है?',
    ru: 'Добро пожаловать за стол 001 FlirtHubX! ❤️ Кто хочет включить музыку?',
    tr: "FlirtHubX Masa 001'e hoş geldiniz! ❤️ Müzik açmak isteyen var mı?",
    zh: '欢迎来到 FlirtHubX 001 号房间！❤️ 谁想放首歌听听？',
    ja: 'FlirtHubX テーブル001へようこそ！❤️ 音楽をかけたい人はいますか？',
    it: 'Benvenuti al Tavolo 001 di FlirtHubX! ❤️ Chi vuole mettere un po\' di musica?',
    id: 'Selamat datang di FlirtHubX Meja 001! ❤️ Siapa yang mau memutar musik?',
    vi: 'Chào mừng đến với Bàn 001 FlirtHubX! ❤️ Ai muốn bật nhạc nào?',
    th: 'ยินดีต้อนรับสู่ FlirtHubX โต๊ะ 001! ❤️ ใครอยากเปิดเพลงบ้าง?',
    fil: 'Maligayang pagdating sa FlirtHubX Table 001! ❤️ Sinong gustong magpatugtog?',
    pl: 'Witamy przy stole 001 FlirtHubX! ❤️ Kto chce puścić trochę muzyki?',
    nl: 'Welkom bij FlirtHubX Tafel 001! ❤️ Wie wil er wat muziek draaien?',
  },
  'hello': {
    en: 'Hello',
    ko: '안녕하세요',
    fr: 'Bonjour',
    de: 'Hallo',
    es: 'Hola',
    pt: 'Olá',
    ar: 'مرحبا',
    hi: 'नमस्ते',
    ru: 'Привет',
    tr: 'Merhaba',
    zh: '你好',
    ja: 'こんにちは',
    it: 'Ciao',
    id: 'Halo',
    vi: 'Xin chào',
    th: 'สวัสดี',
    fil: 'Kamusta',
    pl: 'Cześć',
    nl: 'Hallo',
  },
  'hi': {
    en: 'Hi',
    ko: '안녕',
    fr: 'Salut',
    de: 'Hi',
    es: 'Hola',
    pt: 'Oi',
    ar: 'أهلاً',
    hi: 'नमस्ते',
    ru: 'Привет',
    tr: 'Selam',
    zh: '嗨',
    ja: 'やあ',
    it: 'Ciao',
    id: 'Hai',
    vi: 'Chào',
    th: 'หวัดดี',
    fil: 'Hi',
    pl: 'Hej',
    nl: 'Hoi',
  },
  'hey': {
    en: 'Hey',
    ko: '안녕~',
    fr: 'Salut',
    de: 'Hey',
    es: 'Oye',
    pt: 'Ei',
    ar: 'مرحباً',
    hi: 'हेय',
    ru: 'Хей',
    tr: 'Hey',
    zh: '嘿',
    ja: 'ヘイ',
    it: 'Ehi',
    id: 'Hei',
    vi: 'Nè',
    th: 'เฮ้',
    fil: 'Uy',
    pl: 'Hej',
    nl: 'Hey',
  },
  'hello everyone': {
    en: 'Hello everyone',
    ko: '모두들 안녕하세요!',
    fr: 'Bonjour à tous !',
    de: 'Hallo alle zusammen!',
    es: '¡Hola a todos!',
    pt: 'Olá a todos!',
    ar: 'أهلاً بالجميع!',
    hi: 'सभी को नमस्ते!',
    ru: 'Всем привет!',
    tr: 'Herkese merhaba!',
    zh: '大家好呀！',
    ja: '皆さん、こんにちは！',
    it: 'Ciao a tutti!',
    id: 'Halo semuanya!',
    vi: 'Chào mọi người!',
    th: 'สวัสดีทุกคน!',
    fil: 'Kamusta sa lahat!',
    pl: 'Cześć wszystkim!',
    nl: 'Hallo allemaal!',
  },
  'how are you?': {
    en: 'How are you?',
    ko: '어떻게 지내세요?',
    fr: 'Comment vas-tu ?',
    de: 'Wie geht es dir?',
    es: '¿Cómo estás?',
    pt: 'Como você está?',
    ar: 'كيف حالك؟',
    hi: 'आप कैसे हैं?',
    ru: 'Как дела?',
    tr: 'Nasılsın?',
    zh: '你最近怎么样？',
    ja: 'お元気ですか？',
    it: 'Come stai?',
    id: 'Apa kabar?',
    vi: 'Bạn thế nào rồi?',
    th: 'สบายดีไหม?',
    fil: 'Kumusta ka?',
    pl: 'Jak się masz?',
    nl: 'Hoe gaat het?',
  },
  'spin the bottle': {
    en: 'Spin the bottle',
    ko: '병을 돌려보세요',
    fr: 'Tournez la bouteille',
    de: 'Dreh die Flasche',
    es: 'Gira la botella',
    pt: 'Gire a garrafa',
    ar: 'قم بتدوير الزجاجة',
    hi: 'बोतल घुमाएं',
    ru: 'Крутите бутылочку',
    tr: 'Şişeyi çevir',
    zh: '转动酒瓶',
    ja: 'ボトルを回してみて',
    it: 'Gira la bottiglia',
    id: 'Putar botolnya',
    vi: 'Quay chai nào',
    th: 'หมุนขวดเลย',
    fil: 'Iikot ang bote',
    pl: 'Zakręć butelką',
    nl: 'Draai de fles',
  },
  'ready to spin the bottle! let’s have fun 🍾': {
    en: 'Ready to spin the bottle! Let’s have fun 🍾',
    ko: '병 돌릴 준비 완료! 재미있게 놀아봐요 🍾',
    fr: 'Prêt à faire tourner la bouteille ! Amusons-nous 🍾',
    de: 'Bereit für Flaschendrehen! Lasst uns Spaß haben 🍾',
    es: '¡Listo para girar la botella! A divertirnos 🍾',
    pt: 'Pronto para girar a garrafa! Vamos nos divertir 🍾',
    ar: 'مستعد لتدوير الزجاجة! دعونا نستمتع 🍾',
    hi: 'बोतल घुमाने के लिए तैयार! चलिए मस्ती करते हैं 🍾',
    ru: 'Готов крутить бутылочку! Повеселимся 🍾',
    tr: 'Şişeyi çevirmeye hazır! Hadi eğlenelim 🍾',
    zh: '准备好转酒瓶啦！玩得开心点 🍾',
    ja: 'ボトルを回す準備完了！楽しみましょう 🍾',
    it: 'Pronto a girare la bottiglia! Divertiamoci 🍾',
    id: 'Siap putar botol! Mari bersenang-senang 🍾',
    vi: 'Sẵn sàng quay chai rồi! Cùng quẩy thôi 🍾',
    th: 'พร้อมหมุนขวดแล้ว! มาสนุกกัน 🍾',
    fil: 'Handa nang iikot ang bote! Mag-enjoy tayo 🍾',
    pl: 'Gotowy na butelkę! Bawmy się 🍾',
    nl: 'Klaar om de fles te draaien! Laten we plezier maken 🍾',
  },
  'spin the bottle ready! let’s go 🚀': {
    en: 'Spin the bottle ready! Let’s go 🚀',
    ko: '병 돌리기 준비 완료! 가보자고 🚀',
    fr: 'Prêt pour la bouteille ! C\'est parti 🚀',
    de: 'Flaschendrehen startklar! Los geht\'s 🚀',
    es: '¡Listo para la botella! ¡Vamos! 🚀',
    pt: 'Pronto para a garrafa! Vamos lá 🚀',
    ar: 'جاهز للتدوير! هيا بنا 🚀',
    hi: 'बोतल घुमाने के लिए तैयार! चलिए शुरू करें 🚀',
    ru: 'Бутылочка готова! Погнали 🚀',
    tr: 'Şişe hazır! Hadi başlayalım 🚀',
    zh: '酒瓶准备就绪！冲冲冲 🚀',
    ja: 'ボトル準備OK！レッツゴー 🚀',
    it: 'Bottiglia pronta! Andiamo 🚀',
    id: 'Botol siap! Gaspol 🚀',
    vi: 'Chai đã sẵn sàng! Đi thôi 🚀',
    th: 'ขวดพร้อมแล้ว! ลุยเลย 🚀',
    fil: 'Handa na ang bote! Tara na 🚀',
    pl: 'Butelka gotowa! Lecimy 🚀',
    nl: 'Fles is klaar! Gaan met die banaan 🚀',
  },
  'let us spin again later today! 14-day streak!': {
    en: "Let's spin again later today! 14-day streak!",
    ko: '오늘 이따가 또 돌려요! 14일 연속 접속 중!',
    fr: 'Rejouons plus tard aujourd\'hui ! Série de 14 jours !',
    de: 'Lass uns später heute wieder drehen! 14 Tage Serie!',
    es: '¡Volvamos a girar más tarde hoy! ¡Racha de 14 días!',
    pt: 'Vamos girar de novo mais tarde hoje! Sequência de 14 dias!',
    ar: 'دعنا نقوم بالتدوير مرة أخرى اليوم! سلسلة 14 يوماً!',
    hi: 'आज बाद में फिर से घुमाएंगे! 14 दिन की स्ट्रीक!',
    ru: 'Давай покрутим еще сегодня позже! Серия 14 дней!',
    tr: 'Bugün daha sonra tekrar çevirelim! 14 günlük seri!',
    zh: '今天晚点我们再一起转瓶子吧！连续14天打卡啦！',
    ja: '今日のちほどまた回しましょう！14日連続プレイ中！',
    it: 'Giriamo di nuovo più tardi oggi! 14 giorni di serie!',
    id: 'Ayo kita putar lagi nanti hari ini! Streak 14 hari!',
    vi: 'Hôm nay tí nữa quay tiếp nhé! Chuỗi 14 ngày rồi!',
    th: 'เดี๋ยววันนี้มาหมุนกันอีกนะ! สตรีค 14 วันแล้ว!',
    fil: 'Iikot ulit tayo mamaya! 14-day streak na!',
    pl: 'Zakręćmy znowu dzisiaj! 14 dni serii!',
    nl: 'Laten we later vandaag weer draaien! 14 dagen streak!',
  },
  'hey tariq, see you at the table!': {
    en: 'Hey Tariq, see you at the table!',
    ko: '타릭 안녕, 테이블에서 봐요!',
    fr: 'Salut Tariq, on se voit à la table !',
    de: 'Hey Tariq, wir sehen uns am Tisch!',
    es: '¡Hola Tariq, nos vemos en la mesa!',
    pt: 'Oi Tariq, até logo na mesa!',
    ar: 'مرحباً طارق، أراك عند الطاولة!',
    hi: 'हेय तारिक, टेबल पर मिलते हैं!',
    ru: 'Привет Тарик, увидимся за столом!',
    tr: 'Selam Tarık, masada görüşürüz!',
    zh: '嗨 Tariq，我们牌桌见！',
    ja: 'タリク、テーブルで会おう！',
    it: 'Ehi Tariq, ci vediamo al tavolo!',
    id: 'Hai Tariq, sampai jumpa di meja!',
    vi: 'Chào Tariq, gặp lại ở bàn nhé!',
    th: 'เฮ้ ทาริค เจอกันที่โต๊ะนะ!',
    fil: 'Uy Tariq, kita-kits sa lamesa!',
    pl: 'Hej Tariq, do zobaczenia przy stole!',
    nl: 'Hey Tariq, zie je aan de tafel!',
  },
  'i will join your table in 5 minutes!': {
    en: 'I will join your table in 5 minutes!',
    ko: '5분 뒤에 테이블로 갈게요!',
    fr: 'Je rejoins ta table dans 5 minutes !',
    de: 'Ich komme in 5 Minuten an deinen Tisch!',
    es: '¡Me uno a tu mesa en 5 minutos!',
    pt: 'Entro na sua mesa em 5 minutos!',
    ar: 'سأنضم إلى طاولتك خلال 5 دقائق!',
    hi: 'मैं 5 मिनट में आपकी टेबल पर आता हूँ!',
    ru: 'Присоединюсь к твоему столу через 5 минут!',
    tr: '5 dakika içinde masana katılacağım!',
    zh: '我5分钟后就进你的房间！',
    ja: '5分後にあなたのテーブルに行きます！',
    it: 'Mi unisco al tuo tavolo tra 5 minuti!',
    id: 'Saya akan bergabung ke mejamu dalam 5 menit!',
    vi: 'Mình sẽ vào bàn của bạn sau 5 phút nữa!',
    th: 'ฉันจะเข้าร่วมโต๊ะของคุณใน 5 นาที!',
    fil: 'Sasali ako sa lamesa mo pagkatapos ng 5 minuto!',
    pl: 'Dołączę do twojego stołu za 5 minut!',
    nl: 'Ik kom over 5 minuten naar je tafel!',
  },
  'yeah, definitely!': {
    en: 'Yeah, definitely!',
    ko: '네, 당연하죠!',
    fr: 'Oui, carrément !',
    de: 'Ja, definitiv!',
    es: '¡Sí, definitivamente!',
    pt: 'Sim, com certeza!',
    ar: 'نعم، بكل تأكيد!',
    hi: 'हाँ, बिल्कुल!',
    ru: 'Да, обязательно!',
    tr: 'Evet, kesinlikle!',
    zh: '好啊，没问题！',
    ja: 'うん、もちろん！',
    it: 'Sì, decisamente!',
    id: 'Ya, tentu saja!',
    vi: 'Vâng, chắc chắn rồi!',
    th: 'ใช่ แน่นอนเลย!',
    fil: 'Oo naman, siguradong-siguro!',
    pl: 'Tak, zdecydowanie!',
    nl: 'Ja, zeker weten!',
  },
  'yea': {
    en: 'Yea',
    ko: '응',
    fr: 'Ouais',
    de: 'Ja',
    es: 'Sí',
    pt: 'Sim',
    ar: 'نعم',
    hi: 'हाँ',
    ru: 'Да',
    tr: 'Evet',
    zh: '嗯嗯',
    ja: 'うん',
    it: 'Sì',
    id: 'Iya',
    vi: 'Ừ',
    th: 'เย้',
    fil: 'Oo',
    pl: 'Tak',
    nl: 'Ja',
  },
  'okay': {
    en: 'Okay',
    ko: '알겠어요',
    fr: 'D\'accord',
    de: 'Okay',
    es: 'De acuerdo',
    pt: 'Tudo bem',
    ar: 'حسناً',
    hi: 'ठीक है',
    ru: 'Хорошо',
    tr: 'Tamam',
    zh: '好的',
    ja: '分かりました',
    it: 'Va bene',
    id: 'Oke',
    vi: 'Được rồi',
    th: 'ตกลง',
    fil: 'Sige',
    pl: 'Okej',
    nl: 'Oké',
  },
  'sent': {
    en: 'Sent',
    ko: '전송됨',
    fr: 'Envoyé',
    de: 'Gesendet',
    es: 'Enviado',
    pt: 'Enviado',
    ar: 'تم الإرسال',
    hi: 'भेजा गया',
    ru: 'Отправлено',
    tr: 'Gönderildi',
    zh: '已发送',
    ja: '送信済み',
    it: 'Inviato',
    id: 'Terkirim',
    vi: 'Đã gửi',
    th: 'ส่งแล้ว',
    fil: 'Naipadala',
    pl: 'Wysłano',
    nl: 'Verzonden',
  },
  'good morning': {
    en: 'Good morning',
    ko: '좋은 아침이에요!',
    fr: 'Bonjour !',
    de: 'Guten Morgen!',
    es: '¡Buenos días!',
    pt: 'Bom dia!',
    ar: 'صباح الخير!',
    hi: 'सुप्रभात!',
    ru: 'Доброе утро!',
    tr: 'Günaydın!',
    zh: '早上好！',
    ja: 'おはようございます！',
    it: 'Buongiorno!',
    id: 'Selamat pagi!',
    vi: 'Chào buổi sáng!',
    th: 'อรุณสวัสดิ์!',
    fil: 'Magandang umaga!',
    pl: 'Dzień dobry!',
    nl: 'Goedemorgen!',
  },
  'good night': {
    en: 'Good night',
    ko: '좋은 밤 되세요~',
    fr: 'Bonne nuit !',
    de: 'Gute Nacht!',
    es: '¡Buenas noches!',
    pt: 'Boa noite!',
    ar: 'تصبح على خير!',
    hi: 'शुभ रात्रि!',
    ru: 'Спокойной ночи!',
    tr: 'İyi geceler!',
    zh: '晚安！',
    ja: 'おやすみなさい！',
    it: 'Buonanotte!',
    id: 'Selamat malam!',
    vi: 'Chúc ngủ ngon!',
    th: 'ราตรีสวัสดิ์!',
    fil: 'Magandang gabi!',
    pl: 'Dobranoc!',
    nl: 'Goedenacht!',
  },
  'thank you': {
    en: 'Thank you',
    ko: '감사합니다',
    fr: 'Merci',
    de: 'Danke',
    es: 'Gracias',
    pt: 'Obrigado',
    ar: 'شكراً لك',
    hi: 'धन्यवाद',
    ru: 'Спасибо',
    tr: 'Teşekkürler',
    zh: '谢谢你',
    ja: 'ありがとうございます',
    it: 'Grazie',
    id: 'Terima kasih',
    vi: 'Cảm ơn bạn',
    th: 'ขอบคุณครับ/ค่ะ',
    fil: 'Salamat',
    pl: 'Dziękuję',
    nl: 'Dank je wel',
  },
  'thanks': {
    en: 'Thanks',
    ko: '고마워요',
    fr: 'Merci',
    de: 'Danke',
    es: 'Gracias',
    pt: 'Valeu',
    ar: 'شكراً',
    hi: 'शुक्रिया',
    ru: 'Спасибо',
    tr: 'Sağol',
    zh: '多谢',
    ja: 'ありがとう',
    it: 'Grazie',
    id: 'Makasih',
    vi: 'Cảm ơn nha',
    th: 'ขอบใจนะ',
    fil: 'Salamat',
    pl: 'Dzięki',
    nl: 'Bedankt',
  },
  'wow': {
    en: 'Wow',
    ko: '와우!',
    fr: 'Ouah !',
    de: 'Wow!',
    es: '¡Guau!',
    pt: 'Uau!',
    ar: 'واو!',
    hi: 'वाह!',
    ru: 'Вау!',
    tr: 'Vay canına!',
    zh: '哇塞！',
    ja: 'すごい！',
    it: 'Wow!',
    id: 'Wah!',
    vi: 'Oa!',
    th: 'ว้าว!',
    fil: 'Wow!',
    pl: 'Wow!',
    nl: 'Wauw!',
  },
  'cool': {
    en: 'Cool',
    ko: '멋지네요!',
    fr: 'Cool !',
    de: 'Cool!',
    es: '¡Genial!',
    pt: 'Legal!',
    ar: 'رائع!',
    hi: 'बढ़िया!',
    ru: 'Круто!',
    tr: 'Harika!',
    zh: '太酷了！',
    ja: 'かっこいい！',
    it: 'Forte!',
    id: 'Keren!',
    vi: 'Tuyệt vời!',
    th: 'เจ๋งมาก!',
    fil: 'Ayos ah!',
    pl: 'Super!',
    nl: 'Gaaf!',
  },
};

/**
 * Normalizes input text and checks fast local translation dictionary
 */
function findFastDictionaryTranslation(
  cleanText: string,
  targetLanguage: LanguageCode
): string | null {
  const lower = cleanText.toLowerCase().trim();

  // 1. Direct match
  if (COMMON_PHRASES[lower] && COMMON_PHRASES[lower][targetLanguage]) {
    return COMMON_PHRASES[lower][targetLanguage]!;
  }

  // 2. Strip trailing punctuation
  const stripped = lower.replace(/[!?.~,]+$/, '').trim();
  if (COMMON_PHRASES[stripped] && COMMON_PHRASES[stripped][targetLanguage]) {
    const base = COMMON_PHRASES[stripped][targetLanguage]!;
    // Preserve exclamation / question mark if present in original
    if (cleanText.endsWith('!')) return base.endsWith('!') ? base : `${base}!`;
    if (cleanText.endsWith('?')) return base.endsWith('?') ? base : `${base}?`;
    return base;
  }

  // 3. Reverse match: If input is in Korean/Russian/etc. and dictionary contains that text value
  for (const entry of Object.values(COMMON_PHRASES)) {
    for (const [code, val] of Object.entries(entry)) {
      if (val && val.toLowerCase() === lower && entry[targetLanguage]) {
        return entry[targetLanguage]!;
      }
      if (val && val.toLowerCase().replace(/[!?.~,]+$/, '').trim() === stripped && entry[targetLanguage]) {
        return entry[targetLanguage]!;
      }
    }
  }

  return null;
}

/**
 * Main Translation Client Function:
 * Translates message text into the user's selected language.
 * Checks in-memory cache -> common phrase dictionary -> /api/translate endpoint.
 */
export async function translateText(
  messageId: string,
  text: string,
  targetLanguage: LanguageCode
): Promise<TranslationResponse> {
  const cleanText = text.trim();
  const detectedSource = detectLanguageLocally(cleanText);

  // If text is in the target language already, return directly
  if (detectedSource === targetLanguage) {
    return {
      originalText: text,
      originalLanguage: detectedSource,
      targetLanguage,
      translatedText: text,
      cached: true,
    };
  }

  const cacheKey = `${messageId || cleanText}:${targetLanguage}`;

  // 1. Check in-memory cache
  if (clientTranslationCache.has(cacheKey)) {
    return {
      originalText: text,
      originalLanguage: detectedSource,
      targetLanguage,
      translatedText: clientTranslationCache.get(cacheKey)!,
      cached: true,
    };
  }

  // 2. Instant dictionary lookup
  const fastDictResult = findFastDictionaryTranslation(cleanText, targetLanguage);
  if (fastDictResult) {
    clientTranslationCache.set(cacheKey, fastDictResult);
    return {
      originalText: text,
      originalLanguage: detectedSource,
      targetLanguage,
      translatedText: fastDictResult,
      cached: true,
    };
  }

  // 3. Check for in-flight requests to deduplicate
  if (pendingClientRequests.has(cacheKey)) {
    return pendingClientRequests.get(cacheKey)!;
  }

  // 4. Request server translation API (/api/translate)
  const reqPromise = (async (): Promise<TranslationResponse> => {
    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messageId,
          text: cleanText,
          sourceLanguage: detectedSource,
          targetLanguage,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }

      const data: TranslationResponse = await response.json();
      const resText = data.translatedText || fastDictResult || cleanText;

      clientTranslationCache.set(cacheKey, resText);
      return {
        ...data,
        translatedText: resText,
      };
    } catch {
      // Fallback on network failure
      const fallback = fastDictResult || cleanText;
      clientTranslationCache.set(cacheKey, fallback);
      return {
        originalText: text,
        originalLanguage: detectedSource,
        targetLanguage,
        translatedText: fallback,
      };
    } finally {
      pendingClientRequests.delete(cacheKey);
    }
  })();

  pendingClientRequests.set(cacheKey, reqPromise);
  return reqPromise;
}
