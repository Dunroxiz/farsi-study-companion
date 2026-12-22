export interface MockPassage {
  id: number
  fa: string
  en: string
  ur: string
}

export interface MockSentenceToFa {
  id: number
  ur: string
  en: string
  fa: string
}

export interface MockFillVerb {
  id: number
  prompt: string
  infinitive: string
  answer: string
  options: string[]
  en: string
  ur: string
}

export interface MockPronounSwitch {
  id: number
  source: string
  targetPronoun: string
  answer: string
  options: string[]
  en: string
  ur: string
}

export interface MockCorrection {
  id: number
  wrong: string
  correct: string
  options: string[]
  noteEn: string
  noteUr: string
}

export interface MockNumberItem {
  prompt: string
  answer: string
  options: string[]
  type: 'cardinal' | 'ordinal'
}

export interface MockSingularPlural {
  id: number
  prompt: string
  direction: 'to-pl' | 'to-sg'
  answer: string
  options: string[]
  en: string
  ur: string
}

export interface MockPictureQA {
  id: number
  q: string
  a: string
  options: string[]
  en: string
  ur: string
}

export const MOCK_PASSAGES: MockPassage[] = [
  {
    id: 1,
    fa: 'این اتاقِ درسِ فارسی است. در این اتاق هشت میز و شانزده صندلی است. ساعتِ بزرگ روی دیوار است. کتاب‌های دانش‌آموزان روی میزها هستند. کیفِ آموزگار کنارِ صندلی است. تخته سفید است.',
    en: 'This is the Persian classroom. In this room there are eight tables and sixteen chairs. A large clock is on the wall. The students’ books are on the tables. The teacher’s bag is beside the chair. The board is white.',
    ur: 'یہ فارسی کی جماعت کا کمرہ ہے۔ اس کمرے میں آٹھ میزیں اور سولہ کرسیاں ہیں۔ بڑی گھڑی دیوار پر ہے۔ طالب علموں کی کتابیں میزوں پر ہیں۔ استاد کا بیگ کرسی کے پاس ہے۔ بورڈ سفید ہے۔',
  },
  {
    id: 2,
    fa: 'این اتاقِ خواهرم است. اتاقش بزرگ و تمیز است. در اتاق یک تخت و دو صندلی است. چراغ روی میز است. کفش‌هایش زیر تخت هستند. پردهٔ اتاق آبی است.',
    en: 'This is my sister’s room. Her room is big and clean. In the room there is one bed and two chairs. The lamp is on the table. Her shoes are under the bed. The curtain of the room is blue.',
    ur: 'یہ میری بہن کا کمرہ ہے۔ اس کا کمرہ بڑا اور صاف ہے۔ کمرے میں ایک بستر اور دو کرسیاں ہیں۔ لیمپ میز پر ہے۔ اس کے جوتے بستر کے نیچے ہیں۔ کمرے کا پردہ نیلا ہے۔',
  },
  {
    id: 3,
    fa: 'نامِ من حسن است. من بیست ساله هستم. دو برادر و یک خواهر دارم. برادرِ بزرگم پزشک است و خواهرم پرستار است. پدرم آموزگار است. خانهٔ ما در کانادا است. دیروز عمویم به خانهٔ ما آمد.',
    en: 'My name is Hasan. I am twenty years old. I have two brothers and one sister. My older brother is a doctor and my sister is a nurse. My father is a teacher. Our house is in Canada. Yesterday my paternal uncle came to our house.',
    ur: 'میرا نام حسن ہے۔ میری عمر بیس سال ہے۔ میرے دو بھائی اور ایک بہن ہیں۔ میرے بڑے بھائی ڈاکٹر ہیں اور میری بہن نرس ہے۔ میرے والد استاد ہیں۔ ہمارا گھر کینیڈا میں ہے۔ کل میرے چچا ہمارے گھر آئے۔',
  },
  {
    id: 4,
    fa: 'دوستم محمود هجده ساله است. او قدبلند است و موهایش سیاه هستند. برادرش قدکوتاه است. محمود یک دوچرخهٔ قرمز دارد. دیروز با برادرش به بازار رفت و یک پیراهنِ سفید خرید.',
    en: 'My friend Mahmood is eighteen years old. He is tall and his hair is black. His brother is short. Mahmood has a red bicycle. Yesterday he went to the market with his brother and bought a white shirt.',
    ur: 'میرا دوست محمود اٹھارہ سال کا ہے۔ وہ لمبے قد کا ہے اور اس کے بال کالے ہیں۔ اس کا بھائی پستہ قد ہے۔ محمود کے پاس ایک سرخ سائیکل ہے۔ کل وہ اپنے بھائی کے ساتھ بازار گیا اور ایک سفید قمیض خریدی۔',
  },
  {
    id: 5,
    fa: 'دیروز من و دوستم به کتابخانه رفتیم. در آنجا دو کتابِ فارسی خواندیم. دوستم یک نامه نوشت. بعد از آن به بازار رفتیم. من یک خودکارِ سیاه خریدم و دوستم یک دفترِ سبز خرید. سپس به خانه برگشتیم.',
    en: 'Yesterday my friend and I went to the library. There we read two Persian books. My friend wrote a letter. After that we went to the market. I bought a black pen and my friend bought a green notebook. Then we returned home.',
    ur: 'کل میں اور میرا دوست لائبریری گئے۔ وہاں ہم نے فارسی کی دو کتابیں پڑھیں۔ میرے دوست نے ایک خط لکھا۔ اس کے بعد ہم بازار گئے۔ میں نے ایک کالا قلم خریدا اور میرے دوست نے ایک سبز کاپی خریدی۔ پھر ہم گھر واپس آئے۔',
  },
  {
    id: 6,
    fa: 'دیروز صبح صدای اذان را شنیدم. با پدرم به مسجد رفتم و نماز خواندم. بعد از نماز به خانه برگشتیم. مادرم برای ما نان و پنیر آورد. ما صبحانه خوردیم و چای نوشیدیم.',
    en: 'Yesterday morning I heard the sound of the Adhan. I went to the mosque with my father and prayed. After prayer we returned home. My mother brought bread and cheese for us. We ate breakfast and drank tea.',
    ur: 'کل صبح میں نے اذان کی آواز سنی۔ اپنے والد کے ساتھ مسجد گیا اور نماز پڑھی۔ نماز کے بعد ہم گھر واپس آئے۔ میری والدہ ہمارے لیے روٹی اور پنیر لائیں۔ ہم نے ناشتہ کیا اور چائے پی۔',
  },
  {
    id: 7,
    fa: 'امروز چهارشنبه است و فردا پنجشنبه است. اکنون فصلِ پاییز است. کلاسِ فارسی ساعتِ هشت و نیم صبح است. امتحانِ ما روز شنبه است. دیروز در اتاقِ درس بودیم و کتاب‌های فارسی را خواندیم.',
    en: 'Today is Wednesday and tomorrow is Thursday. Now it is the autumn season. The Persian class is at 8:30 in the morning. Our exam is on Saturday. Yesterday we were in the classroom and read the Persian books.',
    ur: 'آج بدھ ہے اور کل جمعرات ہے۔ اس وقت خزاں کا موسم ہے۔ فارسی کی کلاس صبح ساڑھے آٹھ بجے ہے۔ ہمارا امتحان ہفتے کے دن ہے۔ کل ہم کلاس روم میں تھے اور فارسی کی کتابیں پڑھیں۔',
  },
  {
    id: 8,
    fa: 'دیروز عمویم با پسرش به خانهٔ ما آمد. پدرم با عمویم چای نوشید. من و پسرعمویم به اتاقِ من رفتیم. او کتاب‌هایم را دید. من یک کتابِ فارسی به او دادم. بعد از شام، آن‌ها به خانهٔ خود رفتند.',
    en: 'Yesterday my paternal uncle came to our house with his son. My father drank tea with my uncle. My cousin and I went to my room. He saw my books. I gave him a Persian book. After dinner, they went to their house.',
    ur: 'کل میرے چچا اپنے بیٹے کے ساتھ ہمارے گھر آئے۔ میرے والد نے میرے چچا کے ساتھ چائے پی۔ میں اور میرا چچا زاد بھائی میرے کمرے میں گئے۔ اس نے میری کتابیں دیکھیں۔ میں نے اسے ایک فارسی کتاب دی۔ رات کے کھانے کے بعد وہ اپنے گھر چلے گئے۔',
  },
]

export const MOCK_TO_PERSIAN: MockSentenceToFa[] = [
  { id: 1, ur: 'یہ میرے بھائی کا قلم ہے۔', en: 'This is my brother’s pen.', fa: 'این قلمِ برادرم است.' },
  { id: 2, ur: 'میری کتاب کرسی کے نیچے ہے۔', en: 'My book is under the chair.', fa: 'کتابم زیرِ صندلی است.' },
  { id: 3, ur: 'کمرے میں دو میزیں اور تین کرسیاں ہیں۔', en: 'There are two tables and three chairs in the room.', fa: 'در اتاق دو میز و سه صندلی است (هست).' },
  { id: 4, ur: 'میری والدہ معلمہ ہیں۔', en: 'My mother is a teacher.', fa: 'مادرم معلم (آموزگار) است.' },
  { id: 5, ur: 'میری بہن اٹھارہ سال کی ہے۔', en: 'My sister is 18 years old.', fa: 'خواهرم هجده ساله است (هجده سال دارد).' },
  { id: 6, ur: 'ہمارے دوست ڈاکٹر ہیں۔', en: 'Our friends are doctors.', fa: 'دوستانِ ما پزشک هستند.' },
  { id: 7, ur: 'تمہاری کتاب کہاں ہے؟', en: 'Where is your book?', fa: 'کتابت کجا است؟ (کجاست؟)' },
  { id: 8, ur: 'آج منگل ہے۔', en: 'Today is Tuesday.', fa: 'امروز سه‌شنبه است.' },
  { id: 9, ur: 'کل ہم کتب خانہ گئے۔', en: 'Yesterday we went to the library.', fa: 'دیروز ما به کتابخانه رفتیم.' },
  { id: 10, ur: 'میرے دوست نے ایک خط لکھا۔', en: 'My friend wrote a letter.', fa: 'دوستم یک نامه نوشت.' },
  { id: 11, ur: 'کل میں اپنے والد کے ساتھ بازار گیا۔', en: 'Yesterday I went to the bazaar with my father.', fa: 'دیروز من با پدرم به بازار رفتم.' },
]

export const MOCK_FILL_VERBS: MockFillVerb[] = [
  { id: 1, prompt: 'من دیروز یک پیراهن ……… .', infinitive: 'خریدن', answer: 'خریدم', options: ['خریدم', 'خریدی', 'خرید', 'خریدیم'], en: 'Yesterday I bought a shirt.', ur: 'میں نے کل ایک قمیض خریدی۔' },
  { id: 2, prompt: 'ما صبح نان و پنیر ……… .', infinitive: 'خوردن', answer: 'خوردیم', options: ['خوردم', 'خوردیم', 'خوردید', 'خوردند'], en: 'We ate bread and cheese in the morning.', ur: 'ہم نے صبح روٹی اور پنیر کھایا۔' },
  { id: 3, prompt: 'پدرم دیروز به مسجد ……… .', infinitive: 'رفتن', answer: 'رفت', options: ['رفتم', 'رفتی', 'رفت', 'رفتند'], en: 'Yesterday my father went to the mosque.', ur: 'میرے والد کل مسجد گئے۔' },
  { id: 4, prompt: 'شما یک کتابِ خوب ……… .', infinitive: 'خواندن', answer: 'خواندید', options: ['خواندی', 'خواندیم', 'خواندید', 'خواندند'], en: 'You read a good book.', ur: 'آپ نے ایک اچھی کتاب پڑھی۔' },
  { id: 5, prompt: 'آن‌ها صدای زنگ را ……… .', infinitive: 'شنیدن', answer: 'شنیدند', options: ['شنید', 'شنیدیم', 'شنیدید', 'شنیدند'], en: 'They heard the sound of the bell.', ur: 'انھوں نے گھنٹی کی آواز سنی۔' },
  { id: 6, prompt: 'تو دیشب ساعت ده ……… .', infinitive: 'خوابیدن', answer: 'خوابیدی', options: ['خوابیدم', 'خوابیدی', 'خوابید', 'خوابیدید'], en: 'Last night you slept at ten.', ur: 'تم کل رات دس بجے سوئے۔' },
  { id: 7, prompt: 'برادرم برای من یک کتاب ……… .', infinitive: 'آوردن', answer: 'آورد', options: ['آوردم', 'آوردی', 'آورد', 'آوردیم'], en: 'My brother brought a book for me.', ur: 'میرے بھائی نے میرے لیے ایک کتاب لائی۔' },
  { id: 8, prompt: 'ما بعد از شام آب ……… .', infinitive: 'نوشیدن', answer: 'نوشیدیم', options: ['نوشیدم', 'نوشیدیم', 'نوشیدید', 'نوشیدند'], en: 'We drank water after dinner.', ur: 'ہم نے رات کے کھانے کے بعد پانی پیا۔' },
  { id: 9, prompt: 'شما دیروز چه ……… ؟', infinitive: 'گفتن', answer: 'گفتید', options: ['گفتم', 'گفتی', 'گفتیم', 'گفتید'], en: 'What did you say yesterday?', ur: 'آپ نے کل کیا کہا؟' },
  { id: 10, prompt: 'آن‌ها دیروز آموزگارشان را ……… .', infinitive: 'دیدن', answer: 'دیدند', options: ['دید', 'دیدیم', 'دیدید', 'دیدند'], en: 'Yesterday they saw their teacher.', ur: 'انھوں نے کل اپنے استاد کو دیکھا۔' },
  { id: 11, prompt: 'من به دوستم نامه‌ای ……… .', infinitive: 'نوشتن', answer: 'نوشتم', options: ['نوشتم', 'نوشتی', 'نوشت', 'نوشتیم'], en: 'I wrote a letter to my friend.', ur: 'میں نے اپنے دوست کو ایک خط لکھا۔' },
  { id: 12, prompt: 'علی پارسال دو کتابِ فارسی ……… .', infinitive: 'داشتن', answer: 'داشت', options: ['داشتم', 'داشتی', 'داشت', 'داشتند'], en: 'Last year Ali had two Persian books.', ur: 'علی کے پاس پچھلے سال دو فارسی کتابیں تھیں۔' },
]

export const MOCK_PRONOUN_SWITCH: MockPronounSwitch[] = [
  { id: 1, source: 'من کتاب خواندم.', targetPronoun: 'تو', answer: 'تو کتاب خواندی.', options: ['تو کتاب خواندم.', 'تو کتاب خواندی.', 'تو کتاب خواند.', 'تو کتاب خواندید.'], en: 'You read a book.', ur: 'تو نے کتاب پڑھی۔' },
  { id: 2, source: 'او نامه‌ای نوشت.', targetPronoun: 'آن‌ها', answer: 'آن‌ها نامه‌ای نوشتند.', options: ['آن‌ها نامه‌ای نوشت.', 'آن‌ها نامه‌ای نوشتیم.', 'آن‌ها نامه‌ای نوشتید.', 'آن‌ها نامه‌ای نوشتند.'], en: 'They wrote a letter.', ur: 'انھوں نے ایک خط لکھا۔' },
  { id: 3, source: 'ما چای نوشیدیم.', targetPronoun: 'شما', answer: 'شما چای نوشیدید.', options: ['شما چای نوشیدم.', 'شما چای نوشیدی.', 'شما چای نوشیدید.', 'شما چای نوشیدند.'], en: 'You (pl.) drank tea.', ur: 'آپ نے چائے پی۔' },
  { id: 4, source: 'تو به مسجد رفتی.', targetPronoun: 'او', answer: 'او به مسجد رفت.', options: ['او به مسجد رفتم.', 'او به مسجد رفتی.', 'او به مسجد رفت.', 'او به مسجد رفتند.'], en: 'He/She went to the mosque.', ur: 'وہ مسجد گیا/گئی۔' },
]

export const MOCK_CORRECTIONS: MockCorrection[] = [
  { id: 1, wrong: 'من دانش‌آموز هستید.', correct: 'من دانش‌آموز هستم.', options: ['من دانش‌آموز هستم.', 'من دانش‌آموز هستی.', 'من دانش‌آموز است.', 'من دانش‌آموز هستند.'], noteEn: 'من takes ـم (هستم), not ـید (هستید).', noteUr: 'من کے ساتھ "هستم" آتا ہے، "هستید" نہیں۔' },
  { id: 2, wrong: 'ما دیروز به بازار رفتند.', correct: 'ما دیروز به بازار رفتیم.', options: ['ما دیروز به بازار رفتم.', 'ما دیروز به بازار رفتیم.', 'ما دیروز به بازار رفتید.', 'ما دیروز به بازار رفت.'], noteEn: 'ما takes ـیم (رفتیم), not ـند (رفتند).', noteUr: 'ما کے ساتھ "رفتیم" آتا ہے، "رفتند" نہیں۔' },
  { id: 3, wrong: 'تو چند ساله هستم؟', correct: 'تو چند ساله هستی؟', options: ['تو چند ساله است؟', 'تو چند ساله هستی؟', 'تو چند ساله هستید؟', 'تو چند ساله هستیم؟'], noteEn: 'تو takes ـی (هستی), not ـم (هستم).', noteUr: 'تو کے ساتھ "هستی" آتا ہے، "هستم" نہیں۔' },
  { id: 4, wrong: 'سه کتاب‌ها روی میز هستند.', correct: 'سه کتاب روی میز است.', options: ['سه کتاب‌ها روی میز است.', 'سه کتاب روی میز است.', 'سه کتابان روی میز هستند.', 'یک کتاب‌ها روی میز هستند.'], noteEn: 'After a number, keep the noun singular (سه کتاب).', noteUr: 'عدد کے بعد اسم واحد رہتا ہے (سه کتاب)۔' },
  { id: 5, wrong: 'آن‌ها دیروز چای نوشیدیم.', correct: 'آن‌ها دیروز چای نوشیدند.', options: ['آن‌ها دیروز چای نوشیدم.', 'آن‌ها دیروز چای نوشیدی.', 'آن‌ها دیروز چای نوشیدید.', 'آن‌ها دیروز چای نوشیدند.'], noteEn: 'آن‌ها takes ـند (نوشیدند), not ـیم (نوشیدیم).', noteUr: 'آن‌ها کے ساتھ "نوشیدند" آتا ہے، "نوشیدیم" نہیں۔' },
  { id: 6, wrong: 'شما دیروز به مسجد رفتی.', correct: 'شما دیروز به مسجد رفتید.', options: ['شما دیروز به مسجد رفتم.', 'شما دیروز به مسجد رفتیم.', 'شما دیروز به مسجد رفتید.', 'شما دیروز به مسجد رفتند.'], noteEn: 'شما takes ـید (رفتید), not ـی (رفتی).', noteUr: 'شما کے ساتھ "رفتید" آتا ہے، "رفتی" نہیں۔' },
]

export const MOCK_SINGULAR_PLURAL: MockSingularPlural[] = [
  { id: 1, prompt: 'کتاب', direction: 'to-pl', answer: 'کتاب‌ها', options: ['کتاب‌ها', 'کتابان', 'کتاب‌ای', 'کتابین'], en: 'Book → Books', ur: 'کتاب → کتابیں' },
  { id: 2, prompt: 'میز', direction: 'to-pl', answer: 'میزها', options: ['میزان', 'میزها', 'میزهای', 'میزین'], en: 'Table → Tables', ur: 'میز → میزیں' },
  { id: 3, prompt: 'صندلی‌ها', direction: 'to-sg', answer: 'صندلی', options: ['صندل', 'صندلی', 'صندله', 'صندلیان'], en: 'Chairs → Chair', ur: 'کرسیاں → کرسی' },
  { id: 4, prompt: 'دوست', direction: 'to-pl', answer: 'دوستان', options: ['دوست‌ها', 'دوستان', 'دوستین', 'دوستات'], en: 'Friend → Friends', ur: 'دوست → احباب' },
  { id: 5, prompt: 'دانش‌آموزان', direction: 'to-sg', answer: 'دانش‌آموز', options: ['دانش‌آموز', 'دانش‌آموزها', 'دانش', 'آموزگار'], en: 'Students → Student', ur: 'طلبہ → طالب علم' },
  { id: 6, prompt: 'برادر', direction: 'to-pl', answer: 'برادران', options: ['برادران', 'برادرین', 'برادری', 'برادره'], en: 'Brother → Brothers', ur: 'بھائی → برادران' },
  { id: 7, prompt: 'مردان', direction: 'to-sg', answer: 'مرد', options: ['مردم', 'مرد', 'مردی', 'مردها'], en: 'Men → Man', ur: 'مرد حضرات → مرد' },
  { id: 8, prompt: 'آموزگار', direction: 'to-pl', answer: 'آموزگاران', options: ['آموزگارها', 'آموزگاران', 'آموزان', 'آموزین'], en: 'Teacher → Teachers', ur: 'استاد → اساتذہ' },
]

export const MOCK_NUMBERS: MockNumberItem[] = [
  { prompt: '7', answer: 'هفت', options: ['شش', 'هفت', 'هشت', 'نه'], type: 'cardinal' },
  { prompt: '12', answer: 'دوازده', options: ['یازده', 'دوازده', 'سیزده', 'چهارده'], type: 'cardinal' },
  { prompt: '15', answer: 'پانزده', options: ['چهارده', 'پانزده', 'شانزده', 'هفده'], type: 'cardinal' },
  { prompt: '18', answer: 'هجده', options: ['شانزده', 'هفده', 'هجده', 'نوزده'], type: 'cardinal' },
  { prompt: '20', answer: 'بیست', options: ['نوزده', 'بیست', 'سی', 'ده'], type: 'cardinal' },
  { prompt: '25', answer: 'بیست و پنج', options: ['بیست و سه', 'بیست و چهار', 'بیست و پنج', 'پنجاه و دو'], type: 'cardinal' },
  { prompt: 'First', answer: 'اول / یکم', options: ['اول / یکم', 'دوم', 'سوم', 'چهارم'], type: 'ordinal' },
  { prompt: 'Third', answer: 'سوم', options: ['دوم', 'سوم', 'چهارم', 'پنجم'], type: 'ordinal' },
  { prompt: 'Fifth', answer: 'پنجم', options: ['چهارم', 'پنجم', 'ششم', 'هفتم'], type: 'ordinal' },
  { prompt: 'Seventh', answer: 'هفتم', options: ['ششم', 'هفتم', 'هشتم', 'نهم'], type: 'ordinal' },
  { prompt: 'Tenth', answer: 'دهم', options: ['هشتم', 'نهم', 'دهم', 'دوم'], type: 'ordinal' },
  { prompt: 'Second', answer: 'دوم', options: ['اول / یکم', 'دوم', 'سوم', 'پنجم'], type: 'ordinal' },
]

export const MOCK_PICTURE_QA: MockPictureQA[] = [
  { id: 1, q: '۱. ساعت کجاست؟', a: 'ساعت روی دیوار و بالای تخته است.', options: ['ساعت زیرِ میز است.', 'ساعت روی دیوار و بالای تخته است.', 'ساعت داخلِ کیف است.', 'ساعت کنارِ صندلی است.'], en: 'The clock is on the wall, above the board.', ur: 'گھڑی دیوار پر اور بورڈ کے اوپر ہے۔' },
  { id: 2, q: '۲. تخته چه رنگی است؟', a: 'تخته سبز (سیاه) است.', options: ['تخته سفید است.', 'تخته سبز (سیاه) است.', 'تخته قرمز است.', 'تخته زرد است.'], en: 'The board is dark green/black.', ur: 'بورڈ گہرا سبز / سیاہ ہے۔' },
  { id: 3, q: '۳. چند صندلی در اتاق است؟', a: 'سه صندلی در اتاق است.', options: ['یک صندلی در اتاق است.', 'دو صندلی در اتاق است.', 'سه صندلی در اتاق است.', 'چهار صندلی در اتاق است.'], en: 'There are three chairs in the room.', ur: 'کمرے میں تین کرسیاں ہیں۔' },
  { id: 4, q: '۴. کتاب‌ها کجا هستند؟', a: 'کتاب‌ها روی میز هستند.', options: ['کتاب‌ها زیرِ میز هستند.', 'کتاب‌ها روی میز هستند.', 'کتاب‌ها کنارِ پنجره هستند.', 'کتاب‌ها بالای تخته هستند.'], en: 'The books are on the table.', ur: 'کتابیں میز کے اوپر ہیں۔' },
  { id: 5, q: '۵. کیف کجاست؟', a: 'کیف زیرِ میز است.', options: ['کیف روی میز است.', 'کیف زیرِ میز است.', 'کیف روی دیوار است.', 'کیف کنارِ ساعت است.'], en: 'The bag is under the table.', ur: 'بیگ میز کے نیچے ہے۔' },
  { id: 6, q: '۶. پنجره کجاست؟', a: 'پنجره روی دیوار و کنارِ تخته است.', options: ['پنجره زیرِ میز است.', 'پنجره روی دیوار و کنارِ تخته است.', 'پنجره روی صندلی است.', 'پنجره داخلِ کیف است.'], en: 'The window is on the wall, beside the board.', ur: 'کھڑکی دیوار پر اور بورڈ کے پاس ہے۔' },
]
