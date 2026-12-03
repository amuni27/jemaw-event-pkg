// Interface text for the public site. Package, item and FAQ text comes from the database.
export const LANGS = ['en', 'am'] as const;
export type Lang = (typeof LANGS)[number];

export function isLang(value: unknown): value is Lang {
  return value === 'en' || value === 'am';
}

const en = {
  langName: 'English',
  otherLang: 'አማርኛ',
  metaTitle: 'Jemaw Events | Event promotion packages',
  metaDescription:
    'Promote your event on Instagram, TikTok and Facebook with Jemaw Events. See our packages and prices, then call us to book.',
  navPackages: 'Packages',
  navHow: 'How it works',
  navFaq: 'FAQ',
  navContact: 'Contact',
  heroKicker: 'Jemaw Events',
  heroTitle: 'Put your event in front of more people',
  heroText:
    'We promote your event across Instagram, TikTok and Facebook, with story pushes right up to event day. Pick a package and call us to book.',
  callToBook: 'Call to book',
  seePackages: 'See packages',
  reachTitle: 'Our audience',
  followers: 'followers',
  whatYouGetTitle: 'What you get',
  whatYouGetText: 'Every promotion is built from these services.',
  packagesTitle: 'Packages and prices',
  packagesText: 'Choose the promotion that fits your event. Prices are in Ethiopian Birr.',
  callForPrice: 'Call for price',
  includes: 'Includes',
  bundleOf: 'Bundle of',
  save: 'Save',
  noPackages: 'Packages are coming soon. Call us to talk about your event.',
  howTitle: 'How it works',
  howSteps: [
    { title: 'Call us', text: 'Tell us about your event and which package you want.' },
    { title: 'Agree the details', text: 'We confirm the package, dates and payment on the call.' },
    { title: 'Send your event info', text: 'Share the details and your poster so we can create the content.' },
    { title: 'We promote it', text: 'Your posts go live, with story pushes until event day.' },
  ],
  needTitle: 'What we need from you',
  needText: 'Every post clearly features:',
  needList: [
    'Event name',
    'Date',
    'Venue',
    'Time',
    'Ticket price or booking information',
    'Event highlights',
    'Contact details',
    'Your poster, if you have one',
  ],
  faqTitle: 'Questions',
  contactTitle: 'Ready to promote your event?',
  contactText: 'Call us to book your package. We will agree the details and payment on the call.',
  hours: 'Hours',
  followUs: 'Follow us',
  footer: 'Jemaw Events. All rights reserved.',
  callBar: 'Call to book',
};

type Dict = typeof en;

const am: Dict = {
  langName: 'አማርኛ',
  otherLang: 'English',
  metaTitle: 'ጀማው ኢቨንትስ | የዝግጅት ማስተዋወቂያ ፓኬጆች',
  metaDescription: 'ዝግጅትዎን በኢንስታግራም፣ ቲክቶክ እና ፌስቡክ ላይ ከጀማው ኢቨንትስ ጋር ያስተዋውቁ። ፓኬጆቻችንንና ዋጋቸውን ይመልከቱ፣ ከዚያ ለማስያዝ ይደውሉ።',
  navPackages: 'ፓኬጆች',
  navHow: 'እንዴት ይሰራል',
  navFaq: 'ጥያቄዎች',
  navContact: 'ያግኙን',
  heroKicker: 'ጀማው ኢቨንትስ',
  heroTitle: 'ዝግጅትዎን ለብዙ ሰው ያድርሱ',
  heroText: 'ዝግጅትዎን በኢንስታግራም፣ ቲክቶክ እና ፌስቡክ ላይ እናስተዋውቃለን፤ እስከ ዝግጅቱ ቀን ድረስ ስቶሪዎችን እንለጥፋለን። ፓኬጅ ይምረጡ፣ ለማስያዝ ይደውሉልን።',
  callToBook: 'ለማስያዝ ይደውሉ',
  seePackages: 'ፓኬጆችን ይመልከቱ',
  reachTitle: 'ተከታዮቻችን',
  followers: 'ተከታዮች',
  whatYouGetTitle: 'የሚያገኙት',
  whatYouGetText: 'እያንዳንዱ ማስተዋወቂያ ከእነዚህ አገልግሎቶች የተገነባ ነው።',
  packagesTitle: 'ፓኬጆችና ዋጋዎች',
  packagesText: 'ለዝግጅትዎ የሚስማማውን ማስተዋወቂያ ይምረጡ። ዋጋዎች በኢትዮጵያ ብር ናቸው።',
  callForPrice: 'ለዋጋ ይደውሉ',
  includes: 'የሚያካትተው',
  bundleOf: 'የሚያካትታቸው ፓኬጆች',
  save: 'ይቆጥቡ',
  noPackages: 'ፓኬጆች በቅርቡ ይቀርባሉ። ስለ ዝግጅትዎ ለመነጋገር ይደውሉልን።',
  howTitle: 'እንዴት ይሰራል',
  howSteps: [
    { title: 'ይደውሉልን', text: 'ስለ ዝግጅትዎና ስለሚፈልጉት ፓኬጅ ይንገሩን።' },
    { title: 'ዝርዝሩን እንስማማ', text: 'ፓኬጁን፣ ቀኑንና ክፍያውን በስልክ እናረጋግጣለን።' },
    { title: 'የዝግጅቱን መረጃ ይላኩ', text: 'ይዘቱን እንድናዘጋጅ ዝርዝሩንና ፖስተርዎን ያጋሩን።' },
    { title: 'እናስተዋውቃለን', text: 'ፖስቶችዎ ይለቀቃሉ፤ እስከ ዝግጅቱ ቀን ድረስ ስቶሪዎችን እንለጥፋለን።' },
  ],
  needTitle: 'ከእርስዎ የምንፈልገው',
  needText: 'እያንዳንዱ ፖስት በግልጽ የሚያሳየው፦',
  needList: [
    'የዝግጅቱ ስም',
    'ቀን',
    'ቦታ',
    'ሰዓት',
    'የትኬት ዋጋ ወይም የመመዝገቢያ መረጃ',
    'የዝግጅቱ ዋና ዋና ነጥቦች',
    'የመገኛ አድራሻ',
    'ካለዎት ፖስተርዎን',
  ],
  faqTitle: 'ጥያቄዎች',
  contactTitle: 'ዝግጅትዎን ለማስተዋወቅ ዝግጁ ነዎት?',
  contactText: 'ፓኬጅዎን ለማስያዝ ይደውሉልን። ዝርዝሩንና ክፍያውን በስልክ እንስማማለን።',
  hours: 'የስራ ሰዓት',
  followUs: 'ይከተሉን',
  footer: 'ጀማው ኢቨንትስ። መብቱ በህግ የተጠበቀ ነው።',
  callBar: 'ለማስያዝ ይደውሉ',
};

const dicts: Record<Lang, Dict> = { en, am };

export function t(lang: Lang): Dict {
  return dicts[lang];
}
