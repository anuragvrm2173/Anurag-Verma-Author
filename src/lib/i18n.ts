import type { BilingualText, Locale, SiteSettings, StoryCategory } from "./types";

export const LOCALE_COOKIE = "anurag_locale";

export function pickText(text: BilingualText, locale: Locale): string {
  return locale === "hi" ? text.hi || text.en : text.en || text.hi;
}

export function getBilingualCopy(
  settings: SiteSettings,
  key: string,
  fallbackEn: string,
  fallbackHi: string
): BilingualText {
  const override = settings.copyOverrides?.[key];
  return {
    en: override?.en || fallbackEn,
    hi: override?.hi || fallbackHi,
  };
}

export const STORY_CATEGORIES: Record<
  StoryCategory,
  { en: string; hi: string }
> = {
  short_stories: { en: "Short Stories", hi: "लघु कथाएँ" },
  emotional_writings: { en: "Emotional Writings", hi: "भावनात्मक लेखन" },
  life_relationships: { en: "Life & Relationships", hi: "जीवन और रिश्ते" },
  poetry_shayari: { en: "Poetry & Shayari", hi: "कविता और शायरी" },
  reflections: { en: "Reflections", hi: "चिंतन एवं विचार" },
};

export const UI_COPY = {
  en: {
    nav: {
      home: "Home",
      about: "About the Author",
      books: "My Books",
      stories: "Stories & Writings",
      journey: "My Journey",
      publisher: "Publisher",
      contact: "Contact",
    },
    hero: {
      exploreBooks: "Explore Books",
      readStories: "Read My Stories",
      aboutAuthor: "About the Author",
    },
    home: {
      aboutEyebrow: "A LITTLE ABOUT ME",
      aboutHeading: "Words Born of Quiet Observation",
      readMyStory: "Read My Story",
      discoverJourney: "Discover My Journey",
      booksEyebrow: "BOOKS BY ANURAG VERMA",
      booksHeading: "Published & Forthcoming Works",
      booksLead:
        "One published title across English and Hindi editions. Two upcoming books continuing the emotional journey.",
      exploreAllBooks: "Explore All Books",
      publishedBadge: "Published Edition",
      comingSoonBadge: "Coming Soon",
      upcomingEyebrow: "FORTHCOMING RELEASES",
      upcomingHeading: "The Next Chapters Ahead",
      readingRoomEyebrow: "STORIES & THOUGHTS",
      readingRoomHeading: "The Reading Room",
      readingRoomLead:
        "A bilingual sanctuary of short stories, reflections, poetry, and original writings.",
      enterReadingRoom: "Enter the Reading Room",
      journeyEyebrow: "MY JOURNEY",
      journeyHeading: "Every Writer Has a Journey.",
      journeyLead:
        "Discover the experiences, quiet notebooks, and moments that shaped the author.",
      reviewsEyebrow: "READER VOICES",
      reviewsHeading: "Words from Readers",
      newsletterEyebrow: "LITERARY DISPATCH",
      newsletterHeading: "Receive New Stories & Book Updates",
      newsletterLead:
        "Join readers receiving quiet notes when a new short story, reflection, or book edition is released.",
      publisherEyebrow: "PUBLISHER & PUBLICATIONS",
      publisherHeading: "Publishing & Imprint",
      visitPublisher: "Explore Publisher Profile",
      contactEyebrow: "CONNECT WITH THE AUTHOR",
      contactHeading: "Letters, Enquiries & Conversations",
      contactLead:
        "For book enquiries, media interviews, literary collaborations, or a personal note from a reader.",
      sendEnquiry: "Open Contact Page",
    },
    book: {
      frontCover: "Front Cover",
      backCover: "Back Cover",
      englishEdition: "English Edition",
      hindiEdition: "Hindi Edition (हिंदी)",
      previewExcerpt: "Read Sample Excerpt",
      closePreview: "Close Preview",
      viewBookPage: "Book Details & Purchase",
      buyAmazon: "Buy on Amazon",
      buyFlipkart: "Buy on Flipkart",
      buyPublisher: "Publisher Store",
      requestSignedCopy: "Request Signed Copy",
      viewFullSpread: "View Full Jacket Spread",
      createQuoteCard: "Create Quote Card",
      notifyRelease: "Notify Me on Release",
      comingSoonNote:
        "This forthcoming edition is currently in preparation. Join the launch waitlist below to be notified the moment it releases.",
      genreLabel: "Genre",
      publisherLabel: "Publisher",
      releaseLabel: "Publication",
      isbnLabel: "ISBN",
      pagesLabel: "Length",
      formatLabel: "Format",
      authorsNote: "Author's Note",
      allBooksTitle: "My Books",
      allBooksSubtitle:
        "Explore bilingual editions, detailed synopses, sample excerpts, and official purchase links.",
      filterAll: "All Works",
      filterPublished: "Published",
      filterUpcoming: "Coming Soon",
      backToBooks: "← Back to All Books",
    },
    stories: {
      eyebrow: "THE READING ROOM",
      title: "Stories & Writings",
      subtitle:
        "Words, stories, poetry and reflections by Anurag Verma in English and Hindi.",
      allCategories: "All Categories",
      allLanguages: "All Languages",
      englishOnly: "English Writings",
      hindiOnly: "Hindi Writings (हिंदी)",
      searchPlaceholder: "Search stories, themes, or titles...",
      minRead: "min read",
      readFull: "Read Piece",
      backToRoom: "← Back to The Reading Room",
      shareStory: "Share Story",
      shareWhatsApp: "Share on WhatsApp",
      copyLink: "Copy Link",
      linkCopied: "Link copied",
      relatedStories: "Continue Reading",
      noResults: "No writings match your current filter.",
      fontSize: "Text Size",
    },
    about: {
      eyebrow: "01 · ABOUT THE AUTHOR",
      title: "Anurag Verma",
      subtitle: "Biography, literary voice, and the inspiration behind the page.",
    },
    journey: {
      eyebrow: "04 · MY JOURNEY",
      title: "A Literary Timeline",
      subtitle:
        "From quiet notebooks and first reflections to published books and the chapters yet to be written.",
    },
    publisher: {
      eyebrow: "05 · PUBLISHER & PUBLICATIONS",
      title: "Publisher & Imprint",
      subtitle:
        "Official publication details, distribution channels, and published editions.",
      officialWebsite: "Visit Official Website",
      publishedCatalog: "Titles Under This Imprint",
    },
    contact: {
      eyebrow: "06 · CONTACT THE AUTHOR",
      title: "Get in Touch",
      subtitle:
        "Whether you are a reader sharing how a page resonated, a media host, or a publishing partner—your words are welcome.",
      enquiryTypes: {
        book: "Book-Related Enquiry",
        signed_copy: "Request a Signed Copy",
        speaking: "Literary Talk / Event / Podcast",
        collaboration: "Collaboration / Interview",
        publisher_media: "Publisher & Media Enquiry",
        reader: "Reader Note",
      },
      nameLabel: "Your Name",
      emailLabel: "Email Address",
      typeLabel: "Enquiry Category",
      subjectLabel: "Subject",
      messageLabel: "Your Message",
      submitBtn: "Send Message",
      sending: "Sending...",
      successMsg:
        "Thank you. Your message has been received and saved for Anurag Verma.",
      directChannels: "Direct Channels",
    },
    newsletter: {
      namePlaceholder: "Your name (optional)",
      emailPlaceholder: "Your email address",
      subscribeBtn: "Join Dispatch",
      subscribedMsg: "Welcome to the Reading Room dispatch.",
    },
    footer: {
      quickLinks: "Navigation",
      booksTitle: "Books",
      legalTitle: "Legal & Portal",
      privacyPolicy: "Privacy Policy",
      copyrightPage: "Copyright Notice",
      adminPortal: "Author Dashboard",
    },
  },
  hi: {
    nav: {
      home: "मुखपृष्ठ",
      about: "लेखक परिचय",
      books: "मेरी पुस्तकें",
      stories: "कहानियाँ एवं लेख",
      journey: "मेरी यात्रा",
      publisher: "प्रकाशन",
      contact: "संपर्क",
    },
    hero: {
      exploreBooks: "पुस्तकें देखें",
      readStories: "कहानियाँ पढ़ें",
      aboutAuthor: "लेखक के बारे में",
    },
    home: {
      aboutEyebrow: "मेरे बारे में",
      aboutHeading: "शांत अवलोकन से जन्मे शब्द",
      readMyStory: "मेरी कहानी पढ़ें",
      discoverJourney: "मेरी यात्रा जानें",
      booksEyebrow: "अनुराग वर्मा की पुस्तकें",
      booksHeading: "प्रकाशित एवं आगामी कृतियाँ",
      booksLead:
        "अंग्रेज़ी और हिंदी संस्करणों में एक प्रकाशित कृति, तथा दो आगामी पुस्तकें जो इस भावनात्मक यात्रा को आगे बढ़ाती हैं।",
      exploreAllBooks: "सभी पुस्तकें देखें",
      publishedBadge: "प्रकाशित संस्करण",
      comingSoonBadge: "शीघ्र प्रकाश्य",
      upcomingEyebrow: "आगामी प्रकाशन",
      upcomingHeading: "आने वाले अध्याय",
      readingRoomEyebrow: "कहानियाँ एवं विचार",
      readingRoomHeading: "द रीडिंग रूम",
      readingRoomLead:
        "लघु कथाओं, चिंतन, कविता और मौलिक रचनाओं का एक द्विभाषी साहित्यिक संग्रह।",
      enterReadingRoom: "रीडिंग रूम में प्रवेश करें",
      journeyEyebrow: "मेरी यात्रा",
      journeyHeading: "हर लेखक की एक यात्रा होती है।",
      journeyLead:
        "उन अनुभवों, डायरियों और पलों से मिलें जिन्होंने इस लेखन को आकार दिया।",
      reviewsEyebrow: "पाठकों के शब्द",
      reviewsHeading: "पाठक प्रतिक्रियाएँ",
      newsletterEyebrow: "साहित्यिक पत्रिका",
      newsletterHeading: "नई कहानियाँ और पुस्तक अपडेट प्राप्त करें",
      newsletterLead:
        "जब भी कोई नई कहानी, चिंतन या पुस्तक संस्करण प्रकाशित हो, सीधे सूचना पाएँ।",
      publisherEyebrow: "प्रकाशन एवं प्रकाशक",
      publisherHeading: "प्रकाशन विवरण",
      visitPublisher: "प्रकाशक पृष्ठ देखें",
      contactEyebrow: "लेखक से संवाद",
      contactHeading: "संदेश, साक्षात्कार एवं सहयोग",
      contactLead:
        "पुस्तकों से जुड़े प्रश्न, मीडिया साक्षात्कार, सहयोग या पाठक संदेश के लिए संपर्क करें।",
      sendEnquiry: "संपर्क पृष्ठ खोलें",
    },
    book: {
      frontCover: "मुखपृष्ठ आवरण",
      backCover: "पृष्ठ आवरण",
      englishEdition: "English Edition",
      hindiEdition: "हिंदी संस्करण",
      previewExcerpt: "पुस्तक अंश पढ़ें",
      closePreview: "पूर्वावलोकन बंद करें",
      viewBookPage: "पुस्तक विवरण एवं क्रय",
      buyAmazon: "Amazon पर खरीदें",
      buyFlipkart: "Flipkart पर खरीदें",
      buyPublisher: "प्रकाशक से खरीदें",
      requestSignedCopy: "हस्ताक्षरित प्रति अनुरोध",
      viewFullSpread: "पूर्ण आवरण (Spread) देखें",
      createQuoteCard: "उद्धरण कार्ड बनाएँ",
      notifyRelease: "विमोचन पर सूचित करें",
      comingSoonNote:
        "यह आगामी संस्करण अभी प्रकाशन की प्रक्रिया में है। विमोचन की सूचना सबसे पहले पाने के लिए प्रतीक्षा सूची में जुड़ें।",
      genreLabel: "विधा",
      publisherLabel: "प्रकाशक",
      releaseLabel: "प्रकाशन",
      isbnLabel: "ISBN",
      pagesLabel: "पृष्ठ",
      formatLabel: "स्वरूप",
      authorsNote: "लेखक की कलम से",
      allBooksTitle: "मेरी पुस्तकें",
      allBooksSubtitle:
        "द्विभाषी संस्करण, पुस्तक परिचय, चुनिंदा अंश और आधिकारिक क्रय लिंक देखें।",
      filterAll: "सभी कृतियाँ",
      filterPublished: "प्रकाशित",
      filterUpcoming: "शीघ्र प्रकाश्य",
      backToBooks: "← सभी पुस्तकों पर लौटें",
    },
    stories: {
      eyebrow: "द रीडिंग रूम",
      title: "कहानियाँ एवं लेखन",
      subtitle:
        "अनुराग वर्मा की अंग्रेज़ी और हिंदी में लघु कथाएँ, कविताएँ और चिंतन।",
      allCategories: "सभी श्रेणियाँ",
      allLanguages: "सभी भाषाएँ",
      englishOnly: "अंग्रेज़ी लेखन",
      hindiOnly: "हिंदी लेखन",
      searchPlaceholder: "कहानियाँ, विषय या शीर्षक खोजें...",
      minRead: "मिनट पठन",
      readFull: "पूरी रचना पढ़ें",
      backToRoom: "← रीडिंग रूम पर लौटें",
      shareStory: "रचना साझा करें",
      shareWhatsApp: "WhatsApp पर साझा करें",
      copyLink: "लिंक कॉपी करें",
      linkCopied: "लिंक कॉपी हो गया",
      relatedStories: "अन्य रचनाएँ पढ़ें",
      noResults: "आपके फ़िल्टर के अनुसार कोई रचना नहीं मिली।",
      fontSize: "फ़ॉन्ट आकार",
    },
    about: {
      eyebrow: "01 · लेखक परिचय",
      title: "अनुराग वर्मा",
      subtitle: "जीवन-यात्रा, साहित्यिक स्वर और लेखन के पीछे की प्रेरणा।",
    },
    journey: {
      eyebrow: "04 · मेरी यात्रा",
      title: "साहित्यिक जीवनरेखा",
      subtitle:
        "शुरुआती डायरियों और पहले लेख से लेकर प्रकाशित पुस्तकों और आने वाले अध्यायों तक।",
    },
    publisher: {
      eyebrow: "05 · प्रकाशन एवं प्रकाशक",
      title: "प्रकाशन विवरण",
      subtitle: "आधिकारिक प्रकाशन सूचना, वितरण और प्रकाशित पुस्तकें।",
      officialWebsite: "आधिकारिक वेबसाइट देखें",
      publishedCatalog: "इस प्रकाशन की कृतियाँ",
    },
    contact: {
      eyebrow: "06 · लेखक से संपर्क",
      title: "संवाद करें",
      subtitle:
        "चाहे आप एक पाठक हों, मीडिया प्रतिनिधि हों या प्रकाशन सहयोगी—आपके संदेश का स्वागत है।",
      enquiryTypes: {
        book: "पुस्तक संबंधी पूछताछ",
        signed_copy: "हस्ताक्षरित प्रति (Signed Copy)",
        speaking: "साहित्यिक संवाद / कार्यक्रम / पॉडकास्ट",
        collaboration: "सहयोग / साक्षात्कार",
        publisher_media: "प्रकाशक एवं मीडिया संपर्क",
        reader: "पाठक संदेश",
      },
      nameLabel: "आपका नाम",
      emailLabel: "ईमेल पता",
      typeLabel: "संपर्क का विषय",
      subjectLabel: "शीर्षक",
      messageLabel: "आपका संदेश",
      submitBtn: "संदेश भेजें",
      sending: "भेजा जा रहा है...",
      successMsg:
        "धन्यवाद। आपका संदेश अनुराग वर्मा के लिए सुरक्षित रूप से दर्ज कर लिया गया है।",
      directChannels: "सीधे संपर्क माध्यम",
    },
    newsletter: {
      namePlaceholder: "आपका नाम (वैकल्पिक)",
      emailPlaceholder: "आपका ईमेल पता",
      subscribeBtn: "सदस्य बनें",
      subscribedMsg: "रीडिंग रूम पत्रिका में आपका स्वागत है।",
    },
    footer: {
      quickLinks: "मुख्य पृष्ठ",
      booksTitle: "पुस्तकें",
      legalTitle: "अधिकार एवं पोर्टल",
      privacyPolicy: "गोपनीयता नीति",
      copyrightPage: "कॉपीराइट सूचना",
      adminPortal: "लेखक डैशबोर्ड",
    },
  },
} as const;
