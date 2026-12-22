import type { LessonExerciseGroup } from '../types'

export const F6_EXERCISES: Record<string, LessonExerciseGroup[]> = {
  'f6-l8': [
    {
      id: 'f6-l8-1',
      letter: 'تمرین ۱',
      titleEn: 'Translate Urdu → Persian (فارسی میں ترجمہ کیجیے)',
      titleUr: 'اردو جملوں کا فارسی میں ترجمہ کریں',
      kind: 'written',
      writtenItems: [
        { id: '1', prompt: 'یہاں دو قلم اور چار کتابیں ہیں۔', modelFa: 'اینجا دو تا قلم و چهار تا کتاب است.', modelEn: 'Here are two pens and four books.', rtl: true },
        { id: '2', prompt: 'میز پر نو ربڑ اور آٹھ پنسلیں ہیں۔', modelFa: 'روی میز نه تا مدادپاک‌کن و هشت تا مداد است.', modelEn: 'On the desk are nine erasers and eight pencils.', rtl: true },
        { id: '3', prompt: 'اس ٹوکری میں کیا ہے؟ اس ٹوکری میں تین انار اور سات کیلے ہیں۔', modelFa: 'در این سبد چیست؟ در این سبد سه تا انار و هفت تا موز است.', modelEn: 'What is in this basket? Three pomegranates and seven bananas.', rtl: true },
        { id: '4', prompt: 'ایک ہاتھ میں پانچ انگلیاں اور دو ہاتھوں میں دس انگلیاں ہوتی ہیں۔', modelFa: 'در یک دست پنج تا انگشت و در دو دست ده تا انگشت است.', modelEn: 'There are 5 fingers on one hand and 10 on two hands.', rtl: true },
      ],
    },
    {
      id: 'f6-l8-2',
      letter: 'تمرین ۲',
      titleEn: 'Write Numbers 1–10 in Persian Words & Numerals',
      titleUr: 'فارسی میں ایک سے دس تک گنتی حروف اور ہندسوں میں لکھیں',
      kind: 'written',
      writtenItems: [
        {
          id: '1',
          prompt: 'Write 1 through 10 in Persian:',
          modelFa: '۱ یک، ۲ دو، ۳ سه، ۴ چهار، ۵ پنج، ۶ شش، ۷ هفت، ۸ هشت، ۹ نه، ۱۰ ده',
          modelEn: '1 yek, 2 do, 3 se, 4 chahār, 5 panj, 6 shesh, 7 haft, 8 hasht, 9 noh, 10 dah',
          rtl: true,
        },
      ],
    },
  ],

  'f6-l9': [
    {
      id: 'f6-l9-1',
      letter: 'تمرین ۱',
      titleEn: 'Translate Urdu → Persian (فارسی میں ترجمہ کیجیے)',
      titleUr: 'اردو جملوں کا فارسی میں ترجمہ کریں',
      kind: 'written',
      writtenItems: [
        { id: '1', prompt: 'ہم مسلمان ہیں۔ ہمارا خدا ایک ہے۔', modelFa: 'ما مسلمان هستیم. خدای ما یکیست.', modelEn: 'We are Muslims. Our God is one.', rtl: true },
        { id: '2', prompt: 'یہ چھٹی جماعت کا کمرہ ہے۔', modelFa: 'این اتاقِ کلاسِ ششم است.', modelEn: 'This is the 6th-grade classroom.', rtl: true },
        { id: '3', prompt: 'یہ کتاب تیسرے لڑکے کی ہے اور وہ ٹوپی پانچویں لڑکے کی۔', modelFa: 'این کتاب از پسرِ سوم است و آن کلاه از پسرِ پنجم است.', modelEn: 'This book belongs to the 3rd boy and that cap to the 5th.', rtl: true },
        { id: '4', prompt: 'ساتویں جماعت کا کمرہ وہ ہے، یہ نہیں، یہ چھٹی جماعت کا کمرہ ہے۔', modelFa: 'اتاقِ کلاسِ هفتم آن است، این نیست، این اتاقِ کلاسِ ششم است.', modelEn: 'That is the 7th grade room, not this one; this is 6th.', rtl: true },
        { id: '5', prompt: 'آج ہفتے کا دن ہے۔', modelFa: 'امروز روزِ شنبه است.', modelEn: 'Today is Saturday.', rtl: true },
        { id: '6', prompt: 'اس کے ہاتھ میں دو کتابیں ہیں۔', modelFa: 'در دستِ او دو تا کتاب است.', modelEn: 'There are two books in his hand.', rtl: true },
      ],
    },
    {
      id: 'f6-l9-2',
      letter: 'تمرین ۲ و ۳',
      titleEn: 'Days of Week & Verb Endings (است، اند، ای، اید، ام، ایم)',
      titleUr: 'ہفتے کے سات دن اور صیغوں کو جملوں میں استعمال کریں',
      kind: 'written',
      writtenItems: [
        {
          id: '1',
          prompt: 'Write all 7 days of the week in Persian:',
          modelFa: 'شنبه، یک‌شنبه، دوشنبه، سه‌شنبه، چهارشنبه، پنج‌شنبه، جمعه (آدینه)',
          modelEn: 'Saturday through Friday',
          rtl: true,
        },
        {
          id: '2',
          prompt: 'Use است، اند، ای، اید، ام، ایم in short sentences:',
          modelFa: 'این کتاب است. آن‌ها دانش‌آموزند. تو خوبی. شما معلمید. من مسلمانم. ما برادریم.',
          modelEn: 'This is a book. They are students. You are good. You are teachers. I am Muslim. We are brothers.',
          rtl: true,
        },
      ],
    },
  ],

  'f6-l10': [
    {
      id: 'f6-l10-1',
      letter: 'تمرین ۱',
      titleEn: 'Write Numbers 11–20 in Persian',
      titleUr: 'فارسی میں ۱۱ سے ۲۰ تک گنتی لکھیں',
      kind: 'written',
      writtenItems: [
        {
          id: '1',
          prompt: 'Write 11 through 20 in Persian words:',
          modelFa: '۱۱ یازده، ۱۲ دوازده، ۱۳ سیزده، ۱۴ چهارده، ۱۵ پانزده، ۱۶ شانزده، ۱۷ هفده، ۱۸ هیجده، ۱۹ نوزده، ۲۰ بیست',
          rtl: true,
        },
      ],
    },
    {
      id: 'f6-l10-2',
      letter: 'تمرین ۲',
      titleEn: 'Write 12 Gregorian Months & 4 Seasons',
      titleUr: 'بارہ مہینوں اور چار موسموں کے نام لکھیں',
      kind: 'written',
      writtenItems: [
        {
          id: '1',
          prompt: 'Write all 4 seasons and 12 Gregorian months in Persian:',
          modelFa: 'فصل‌ها: بهار، تابستان، پاییز، زمستان.\nماه‌ها: ژانویه، فوریه، مارس، آوریل، مه، ژوئن، ژولای، اوت، سپتامبر، اکتبر، نوامبر، دسامبر.',
          rtl: true,
        },
      ],
    },
  ],

  'f6-l11': [
    {
      id: 'f6-l11-1',
      letter: 'تمرین ۱',
      titleEn: 'Past-Tense Urdu → Persian Translation',
      titleUr: 'ماضی مطلق کے اردو جملوں کا فارسی میں ترجمہ کریں',
      kind: 'written',
      writtenItems: [
        { id: '1', prompt: 'ہم بازار گئے۔', modelFa: 'ما به بازار رفتیم.', rtl: true },
        { id: '2', prompt: 'تو نے سبق نہیں پڑھا۔', modelFa: 'تو درس نخواندی.', rtl: true },
        { id: '3', prompt: 'اس نے مجھے کوئی خط نہیں لکھا۔', modelFa: 'او برای من نامه‌ای ننوشت.', rtl: true },
        { id: '4', prompt: 'آپ جلدی آئے۔', modelFa: 'شما زود آمدید.', rtl: true },
        { id: '5', prompt: 'تم گیند لائے۔', modelFa: 'تو توپ آوردی.', rtl: true },
        { id: '6', prompt: 'ہم نے اکٹھے مل کر قومی ترانہ پڑھا۔', modelFa: 'ما سرودِ ملی را باهم خواندیم.', rtl: true },
        { id: '7', prompt: 'وہ ہوائی اڈے گئے۔', modelFa: 'ایشان (آن‌ها) به فرودگاه رفتند.', rtl: true },
        { id: '8', prompt: 'خرم نے کتاب پڑھی۔ رفعت گڑیا سے کھیلی۔', modelFa: 'خرم کتاب خواند. رفعت با عروسک بازی کرد.', rtl: true },
        { id: '9', prompt: 'رفعت ہائی اسکول گئی۔ فاروق نے سبق پڑھا۔', modelFa: 'رفعت به دبیرستان رفت. فاروق درس خواند.', rtl: true },
      ],
    },
    {
      id: 'f6-l11-2',
      letter: 'تمرین ۲',
      titleEn: 'Fill in the Blanks (خالی جگہ پُر کیجیے)',
      titleUr: 'درست لفظ سے خالی جگہ پُر کریں',
      kind: 'mcq',
      mcqItems: [
        { id: '1', prompt: 'من کتاب ……… .', answer: 'خواندم', options: ['خواندم', 'خواندی', 'خواند', 'خواندند'], en: 'I read a book.', ur: 'میں نے کتاب پڑھی۔' },
        { id: '2', prompt: 'شما ……… رفتید.', answer: 'به بازار / به مدرسه', options: ['به بازار / به مدرسه', 'من', 'خواندم', 'کتاب'], en: 'You went to the bazaar/school.', ur: 'آپ بازار / اسکول گئے۔' },
        { id: '3', prompt: 'ما ……… چهار تا کتاب خریدیم.', answer: 'دیروز / از بازار', options: ['دیروز / از بازار', 'رفتم', 'آمدی', 'خواندند'], en: 'Yesterday we bought four books.', ur: 'ہم نے کل چار کتابیں خریدیں۔' },
        { id: '4', prompt: 'تو ……… آوردی.', answer: 'سیب / توپ', options: ['سیب / توپ', 'رفتیم', 'خریدند', 'گفتید'], en: 'You brought apples / a ball.', ur: 'تم سیب / گیند لائے۔' },
        { id: '5', prompt: 'ایشان ……… خریدند.', answer: 'قلم / کتاب', options: ['قلم / کتاب', 'رفتم', 'آمد', 'خواندی'], en: 'They bought a pen / book.', ur: 'انھوں نے قلم / کتاب خریدی۔' },
        { id: '6', prompt: 'او دیروز ……… رفت.', answer: 'به فرودگاه', options: ['به فرودگاه', 'رفتند', 'آمدیم', 'گفتی'], en: 'Yesterday he/she went to the airport.', ur: 'وہ کل ہوائی اڈے گیا۔' },
      ],
    },
    {
      id: 'f6-l11-3',
      letter: 'تمرین ۳',
      titleEn: 'Conjugate in Simple Past (ماضی مطلق کی گردان)',
      titleUr: 'مندرجہ ذیل مصادر کی ماضی مطلق میں گردان کریں',
      kind: 'conjugate',
      conjugateInfinitives: ['آمدن', 'گفتن', 'رفتن', 'دیدن', 'خوردن'],
    },
  ],

  'f6-l13': [
    {
      id: 'f6-l13-1',
      letter: 'تمرین ۱',
      titleEn: 'Translate Urdu → Persian (فارسی میں ترجمہ کیجیے)',
      titleUr: 'اردو جملوں کا فارسی میں ترجمہ کریں',
      kind: 'written',
      writtenItems: [
        { id: '1', prompt: 'ہم نے بچوں کو پانی پلا دیا۔', modelFa: 'ما به بچه‌ها آب دادیم.', rtl: true },
        { id: '2', prompt: 'عورتیں گھر گئیں۔', modelFa: 'زنان (خانم‌ها) به خانه رفتند.', rtl: true },
        { id: '3', prompt: 'عرب، ایرانی اور ترک ہمارے بھائی ہیں۔', modelFa: 'عرب‌ها، ایرانیان و ترک‌ها برادرانِ ما هستند.', rtl: true },
        { id: '4', prompt: 'انھوں نے بازار سے کاغذ خریدے۔', modelFa: 'آن‌ها (ایشان) از بازار کاغذ خریدند.', rtl: true },
        { id: '5', prompt: 'کیا آپ نے پہاڑ دیکھے؟', modelFa: 'آیا شما کوه‌ها را دیدید؟', rtl: true },
        { id: '6', prompt: 'ہم نے اپنے سبق پڑھے۔', modelFa: 'ما درس‌هایمان را خواندیم.', rtl: true },
        { id: '7', prompt: 'آپ کے دوست ہمارے دوست ہیں۔ آپ کے دشمن ہمارے دشمن ہیں۔', modelFa: 'دوستانِ شما دوستانِ ما هستند. دشمنانِ شما دشمنانِ ما هستند.', rtl: true },
      ],
    },
    {
      id: 'f6-l13-2',
      letter: 'تمرین ۲',
      titleEn: 'Singular ↔ Plural (مفرد و جمع)',
      titleUr: 'جمع کے واحد اور واحد کے جمع بنائیں',
      kind: 'mcq',
      mcqItems: [
        { id: '1', prompt: 'روزها (مفرد؟)', answer: 'روز', options: ['روز', 'روزان', 'روزم', 'روزها'], en: 'Days → Day', ur: 'دن (جمع ← واحد)' },
        { id: '2', prompt: 'زنان (مفرد؟)', answer: 'زن', options: ['زن', 'زنها', 'زنی', 'زنان'], en: 'Women → Woman', ur: 'عورتیں ← عورت' },
        { id: '3', prompt: 'دوستان (مفرد؟)', answer: 'دوست', options: ['دوست', 'دوستی', 'دوستها', 'دوستان'], en: 'Friends → Friend', ur: 'دوست (جمع ← واحد)' },
        { id: '4', prompt: 'پاکستانی (جمع؟)', answer: 'پاکستانیان / پاکستانی‌ها', options: ['پاکستانیان / پاکستانی‌ها', 'پاکستان', 'پاکستانیه', 'پاکستانم'], en: 'Pakistani → Pakistanis', ur: 'پاکستانی ← پاکستانی حضرات' },
        { id: '5', prompt: 'مسافر (جمع؟)', answer: 'مسافران', options: ['مسافران', 'مسافری', 'مسافرخانه', 'مسافر'], en: 'Traveler → Travelers', ur: 'مسافر ← مسافرین' },
      ],
    },
  ],

  'f6-l14': [
    {
      id: 'f6-l14-1',
      letter: 'تمرین ۱',
      titleEn: 'Translate Questions Urdu → Persian',
      titleUr: 'سوالیہ جملوں کا فارسی میں ترجمہ کریں',
      kind: 'written',
      writtenItems: [
        { id: '1', prompt: 'وہ اسکول کب گئے؟', modelFa: 'ایشان (آن‌ها) کی به دبیرستان (مدرسه) رفتند؟', rtl: true },
        { id: '2', prompt: 'فیصل آباد سے سرگودھا کتنی دور ہے؟', modelFa: 'سرگودھا از فیصل‌آباد چقدر دور است؟', rtl: true },
        { id: '3', prompt: 'تم نے اپنا بستہ کس کو دیا؟', modelFa: 'تو کیفِ خود را به که دادی؟', rtl: true },
        { id: '4', prompt: 'ہم سائیکل پر سوار ہو کر ہائی اسکول گئے۔', modelFa: 'ما با دوچرخه به دبیرستان رفتیم.', rtl: true },
        { id: '5', prompt: 'وہ بس میں سوار ہو کر گھر گئے۔', modelFa: 'ایشان با اتوبوس به منزل (خانه) رفتند.', rtl: true },
        { id: '6', prompt: 'لاہور سے گجرات کتنے کلومیٹر ہے؟', modelFa: 'گجرات از لاهور چند کیلومتر است؟', rtl: true },
        { id: '7', prompt: 'تو نے یہ کتاب کتنے میں خریدی؟ ان میں سے تمہارا دوست کون ہے؟', modelFa: 'این کتاب را به چند خریدی؟ کدام یک از آن‌ها دوستِ تو است؟', rtl: true },
      ],
    },
    {
      id: 'f6-l14-2',
      letter: 'تمرین ۲',
      titleEn: 'Use All 10 Question Words in Sentences',
      titleUr: 'کلماتِ استفہام کو فارسی جملوں میں استعمال کریں',
      kind: 'written',
      writtenItems: [
        {
          id: '1',
          prompt: 'Write sample sentences with: چقدر، چگونه، چطور، به که، کدام، کی، کجا، چه، چرا، چند',
          modelFa: 'چقدر: سیب چقدر است؟ | چگونه: چگونه رفتی؟ | چطور: حالت چطور است؟ | به که: کتاب را به که دادی؟ | کدام: کدام کلاس است؟ | کی: کی آمدی؟ | کجا: کتاب کجاست؟ | چه: اسمت چیست؟ | چرا: چرا نیامدی؟ | چند: چند سال داری؟',
          rtl: true,
        },
      ],
    },
  ],
}
