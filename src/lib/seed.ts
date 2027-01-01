import type {
  Book,
  JourneyMilestone,
  ReaderReview,
  SiteSettings,
  Story,
} from "./types";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  authorName: {
    en: "Anurag Verma",
    hi: "अनुराग वर्मा",
  },
  authorTitle: {
    en: "Author · Writer · Storyteller",
    hi: "लेखक · साहित्यकार · कथाकार",
  },
  heroEyebrow: {
    en: "OFFICIAL AUTHOR WEBSITE",
    hi: "आधिकारिक लेखक वेबसाइट",
  },
  heroTagline: {
    en: "Stories that stay. Words that remember.",
    hi: "वे कहानियाँ जो ठहर जाती हैं। वे शब्द जो याद रखते हैं।",
  },
  heroSubtitle: {
    en: "An author exploring love, loss, life and the stories hidden between them.",
    hi: "प्रेम, विरह, जीवन और उनके बीच छिपी अनकही कहानियों को शब्दों में पिरोते हुए।",
  },
  heroQuote: {
    en: "Some stories never really end. They simply find new ways to be remembered.",
    hi: "कुछ कहानियाँ कभी सचमुच समाप्त नहीं होतीं। वे बस याद रखे जाने के नए रास्ते खोज लेती हैं।",
  },
  authorPhotoUrl: "/images/author/author-reading.jpg",
  authorPhotoCaption: {
    en: "Anurag Verma — Author · Writer · Storyteller",
    hi: "अनुराग वर्मा — लेखक · साहित्यकार · कथाकार",
  },
  shortBio: {
    en: "Anurag Verma is an Indian author and storyteller whose writing explores the complexities of love, loss, relationships, memories and the experiences that shape human life. Through emotionally driven narratives and reflective storytelling, he seeks to give words to feelings that often remain unspoken. For Anurag, writing is more than a creative expression; it is a way of preserving memories, understanding emotions and sharing stories that readers may find a part of themselves in.",
    hi: "अनुराग वर्मा एक भारतीय लेखक और कथाकार हैं, जिनका लेखन प्रेम, विरह, रिश्तों, स्मृतियों और मानव जीवन को आकार देने वाले अनुभवों की गहराइयों को टटोलता है। संवेदनशील कथाओं और चिंतनशील शैली के माध्यम से वे उन भावनाओं को शब्द देते हैं जो अक्सर अनकही रह जाती हैं। अनुराग के लिए लेखन केवल रचनात्मक अभिव्यक्ति नहीं, बल्कि स्मृतियों को सहेजने और पाठकों से आत्मीय जुड़ाव बनाने का माध्यम है।",
  },
  bioSections: [
    {
      id: "bio-1",
      key: "about_the_author",
      title: { en: "About the Author", hi: "लेखक परिचय" },
      content: {
        en: "Anurag Verma is an Indian author whose literary journey is rooted in observation, emotions, personal experiences and an enduring interest in human relationships.\n\nHis writing explores the many dimensions of life — love and separation, hope and disappointment, memories and acceptance, and the lessons people discover through their experiences. Rather than treating emotions as simple subjects, Anurag approaches them as stories worth understanding. His work reflects on the things people say, the things they leave unsaid, and the moments that quietly change the course of a life.",
        hi: "अनुराग वर्मा एक भारतीय लेखक हैं, जिनकी साहित्यिक यात्रा गहन अवलोकन, संवेदनाओं, व्यक्तिगत अनुभवों और मानवीय रिश्तों की समझ में रची-बसी है।\n\nउनका लेखन जीवन के विविध आयामों को छूता है—प्रेम और विछोह, आशा और निराशा, स्मृतियाँ और स्वीकारोक्ति, तथा वे सीख जो मनुष्य अपने अनुभवों से पाता है। वे भावनाओं को केवल विषय नहीं मानते, बल्कि उन्हें समझने योग्य जीवंत कहानियों के रूप में देखते हैं—उन अनकही बातों और पलों की पड़ताल जो चुपचाप जीवन की दिशा बदल देते हैं।",
      },
    },
    {
      id: "bio-2",
      key: "writing_philosophy",
      title: { en: "Writing Philosophy", hi: "लेखन दर्शन" },
      content: {
        en: "Writing is a way of giving permanence to moments that time cannot preserve.\n\nI believe every person carries stories that are rarely told. Some are filled with love, some with loss, some with unanswered questions, and some with lessons that only time can reveal. I write to explore those stories — honestly, thoughtfully and without losing the emotions behind them.",
        hi: "लेखन उन पलों को स्थायित्व देने का एक माध्यम है जिन्हें समय सहेज नहीं पाता।\n\nमेरा मानना है कि हर व्यक्ति के भीतर ऐसी कहानियाँ होती हैं जो बहुत कम कही जाती हैं। कुछ प्रेम से भरी होती हैं, कुछ विरह से, कुछ अनुत्तरित प्रश्नों से और कुछ उन सीखों से जिन्हें केवल समय ही उजागर करता है। मैं उन्हीं कहानियों को ईमानदारी और संवेदनशीलता के साथ लिखने का प्रयास करता हूँ।",
      },
    },
    {
      id: "bio-3",
      key: "literary_voice",
      title: {
        en: "Reader Connection & Voice",
        hi: "पाठक संवाद एवं साहित्यिक स्वर",
      },
      content: {
        en: "His literary interests include emotional storytelling, autobiographical narratives, reflective writing, short stories and poetry. Through his books and writings, Anurag hopes to create a connection with readers who recognise their own thoughts, memories and experiences in the stories they read. His journey as a writer continues through published works, upcoming books and new stories.",
        hi: "उनकी साहित्यिक रुचियों में भावनात्मक कथा-लेखन, आत्मकथात्मक आख्यान, चिंतनशील गद्य, लघु कथाएँ और कविता शामिल हैं। अपनी पुस्तकों और रचनाओं के माध्यम से अनुराग उन पाठकों से जुड़ना चाहते हैं जो पढ़े गए शब्दों में अपने ही विचारों, स्मृतियों और अनुभवों की झलक पाते हैं।",
      },
    },
    {
      id: "bio-4",
      key: "published_upcoming",
      title: {
        en: "Published & Upcoming Works",
        hi: "प्रकाशित एवं आगामी कृतियाँ",
      },
      content: {
        en: "His literary catalogue centers on The Last Goodbye I Never Got—exploring love, loss, memories and emotional experiences—alongside two forthcoming companion books: Lessons of the Heart (Love, Loss, Life, and the Wisdom Behind The Last Goodbye I Never Got) and The Missing Chapters (The Untold Stories Behind The Last Goodbye I Never Got).",
        hi: "उनकी प्रमुख कृति 'The Last Goodbye I Never Got' प्रेम, विरह, स्मृतियों और भावनात्मक अनुभवों को समेटती है। इसके साथ ही दो आगामी कृतियाँ—'Lessons of the Heart' और 'The Missing Chapters'—इस भावनात्मक यात्रा के अनकहे पहलुओं और जीवन-दर्शन को आगे बढ़ाती हैं।",
      },
    },
  ],
  literaryInterests: [
    {
      en: "Emotional and literary fiction",
      hi: "भावनात्मक एवं साहित्यिक कथा-लेखन",
    },
    {
      en: "Love, relationships and human connections",
      hi: "प्रेम, रिश्ते और मानवीय संबंध",
    },
    {
      en: "Life experiences and personal reflections",
      hi: "जीवन के अनुभव और आत्मचिंतन",
    },
    {
      en: "Autobiographical storytelling",
      hi: "आत्मकथात्मक कथावाचन",
    },
    {
      en: "Short stories and poetry",
      hi: "लघु कथाएँ और कविता",
    },
    {
      en: "Philosophical and inspirational writing",
      hi: "दार्शनिक एवं प्रेरक लेखन",
    },
  ],
  authorFacts: [
    {
      id: "fact-1",
      label: { en: "Full Name", hi: "पूरा नाम" },
      value: { en: "Anurag Verma", hi: "अनुराग वर्मा" },
    },
    {
      id: "fact-2",
      label: { en: "Country", hi: "देश" },
      value: { en: "India", hi: "भारत" },
    },
    {
      id: "fact-3",
      label: { en: "Profession", hi: "पेशा" },
      value: { en: "Author & Writer", hi: "लेखक एवं साहित्यकार" },
    },
    {
      id: "fact-4",
      label: { en: "Website Language", hi: "वेबसाइट भाषा" },
      value: {
        en: "English (Hindi supported)",
        hi: "अंग्रेज़ी (हिंदी समर्थित)",
      },
    },
    {
      id: "fact-5",
      label: { en: "Writing Languages", hi: "लेखन भाषाएँ" },
      value: { en: "Hindi and English", hi: "हिंदी और अंग्रेज़ी" },
    },
    {
      id: "fact-6",
      label: { en: "Literary Focus", hi: "साहित्यिक केंद्र" },
      value: {
        en: "Emotional, autobiographical and reflective writing",
        hi: "भावनात्मक, आत्मकथात्मक और चिंतनशील लेखन",
      },
    },
    {
      id: "fact-7",
      label: { en: "Official Identity", hi: "आधिकारिक पहचान" },
      value: { en: "Author / Storyteller", hi: "लेखक / कथाकार" },
    },
  ],
  publisherName: {
    en: "Pothi.com & Notion Press",
    hi: "Pothi.com एवं Notion Press",
  },
  publisherTagline: {
    en: "English Edition by Pothi.com · Hindi Edition by Notion Press",
    hi: "अंग्रेज़ी संस्करण: Pothi.com · हिंदी संस्करण: Notion Press",
  },
  publisherDescription: {
    en: "Anurag Verma's literary works are available worldwide across print and digital editions. The English edition of The Last Goodbye I Never Got is published via Pothi.com, and the Hindi edition is published via Notion Press—available on Pothi Store, Notion Press, Amazon India, and Flipkart.",
    hi: "अनुराग वर्मा की प्रकाशित कृतियाँ प्रिंट और डिजिटल संस्करणों में देश-विदेश के पाठकों के लिए उपलब्ध हैं। 'The Last Goodbye I Never Got' का अंग्रेज़ी संस्करण Pothi.com से और हिंदी संस्करण Notion Press से प्रकाशित है—जो Pothi Store, Notion Press, Amazon और Flipkart पर उपलब्ध हैं।",
  },
  publisherWebsite:
    "https://store.pothi.com/book/anurag-verma-last-goodbye-i-never-got/",
  publisherEmail: "vanuragverma2173@gmail.com",
  publisherCity: {
    en: "India (Worldwide Distribution)",
    hi: "भारत (विश्वव्यापी वितरण)",
  },
  publisherLogoUrl: "",
  contactEmail: "vanuragverma2173@gmail.com",
  instagramUrl: "https://www.instagram.com/anuragvrm2173/",
  youtubeUrl: "https://www.youtube.com/@Anuragvermavlog",
  xUrl: "https://x.com",
  goodreadsUrl: "https://www.goodreads.com/author/show/14547500.Anurag_Verma",
  seoTitle: "Anurag Verma — Official Author Website | Books, Stories & Writings",
  seoDescription:
    "Official bilingual author website of Anurag Verma. Explore The Last Goodbye I Never Got, upcoming books, short stories, reflections, and poetry in English and Hindi.",
  copyrightNotice: {
    en: "© 2026 Anurag Verma. All Literary Rights Reserved.",
    hi: "© 2026 अनुराग वर्मा। सर्वाधिकार सुरक्षित।",
  },
  mediaAppearances: [
    {
      id: "media-release-en",
      kind: "release",
      date: "June 2026",
      outlet: "Pothi.com · Amazon India · Flipkart",
      title: {
        en: "The Last Goodbye I Never Got (English Edition Release)",
        hi: "The Last Goodbye I Never Got (अंग्रेज़ी संस्करण विमोचन)",
      },
      description: {
        en: "Published autobiographical novel tracing childhood memories in Sikanderpur, first love, family ties, and enduring emotional lessons.",
        hi: "सिकंदरपुर की बचपन की यादों, पहले प्रेम, पारिवारिक रिश्तों और जीवन की गहरी सीख को समेटे प्रकाशित आत्मकथात्मक उपन्यास।",
      },
      url: "https://store.pothi.com/book/anurag-verma-last-goodbye-i-never-got/",
    },
    {
      id: "media-release-hi",
      kind: "release",
      date: "2026",
      outlet: "Notion Press · Amazon India · Flipkart",
      title: {
        en: "The Last Goodbye I Never Got (Hindi Edition Release)",
        hi: "The Last Goodbye I Never Got (हिंदी संस्करण विमोचन)",
      },
      description: {
        en: "The Hindi edition bringing Anurag Verma's deeply personal narrative directly to Hindi literary readers.",
        hi: "हिंदी पाठकों के लिए संवेदनशील भाषा में प्रस्तुत आत्मकथात्मक उपन्यास का हिंदी संस्करण।",
      },
      url: "https://notionpress.com/in/read/the-last-goodbye-i-never-got",
    },
    {
      id: "media-goodreads",
      kind: "press",
      date: "Author Profile",
      outlet: "Goodreads & YouTube (@Anuragvermavlog)",
      title: {
        en: "Official Author Index & Spoken Video Reflections",
        hi: "आधिकारिक लेखक प्रोफ़ाइल एवं वीडियो संवाद",
      },
      description: {
        en: "Follow verified book editions, reader discussions on Goodreads, and spoken storytelling sessions on YouTube.",
        hi: "Goodreads पर सत्यापित पुस्तक विवरण, पाठक समीक्षाएँ और YouTube पर वीडियो संवाद देखें।",
      },
      url: "https://www.goodreads.com/author/show/14547500.Anurag_Verma",
    },
    {
      id: "media-press-desk",
      kind: "interview",
      date: "Open for Press",
      outlet: "Podcasts · Literature Festivals · Book Reviews",
      title: {
        en: "Interviews, Readings & Media Press Desk",
        hi: "साक्षात्कार, साहित्यिक गोष्ठी एवं मीडिया संपर्क",
      },
      description: {
        en: "Journalists, podcast hosts, campus literature clubs, and book reviewers can request review copies or interviews via the Contact page.",
        hi: "पत्रकार, पॉडकास्ट होस्ट, साहित्यिक मंच एवं समीक्षक संपर्क पृष्ठ के माध्यम से साक्षात्कार या समीक्षा प्रति के लिए जुड़ सकते हैं।",
      },
      url: "/contact?type=publisher_media",
    },
  ],
  missingChaptersStages: [
    {
      id: "mc-stage-1",
      stage: { en: "Writing", hi: "लेखन" },
      detail: {
        en: "Chapter drafting — 22 chapters drafted",
        hi: "अध्याय लेखन — 22 अध्याय ड्राफ्ट पूर्ण",
      },
      status: "completed",
      sortOrder: 1,
    },
    {
      id: "mc-stage-2",
      stage: { en: "Final Editing", hi: "अंतिम संपादन" },
      detail: {
        en: "Chapter revision, language polishing & proofreading (in progress)",
        hi: "अध्याय पुनरीक्षण, भाषा निखार एवं प्रूफ़रीडिंग (प्रगति पर)",
      },
      status: "in_progress",
      sortOrder: 2,
    },
    {
      id: "mc-stage-3",
      stage: { en: "Interior Formatting", hi: "आंतरिक लेआउट" },
      detail: {
        en: "6×9 book typography & interior layout preparation",
        hi: "6×9 मुद्रण टाइपोग्राफी एवं आंतरिक सज्जा",
      },
      status: "upcoming",
      sortOrder: 3,
    },
    {
      id: "mc-stage-4",
      stage: { en: "Cover Finalization", hi: "आवरण अंतिम रूप" },
      detail: {
        en: "Print-ready front, spine & back cover refinement",
        hi: "प्रिंट के लिए मुखपृष्ठ एवं पृष्ठ आवरण का अंतिम रूप",
      },
      status: "upcoming",
      sortOrder: 4,
    },
    {
      id: "mc-stage-5",
      stage: { en: "Publishing", hi: "प्रकाशन" },
      detail: {
        en: "ISBN allocation, printing & official launch announcement",
        hi: "ISBN आवंटन, मुद्रण एवं विमोचन तिथि घोषणा",
      },
      status: "upcoming",
      sortOrder: 5,
    },
  ],
  lettersBetweenPages: [
    {
      id: "bp-update-01",
      category: "announcement",
      date: "Update 01",
      pinned: true,
      title: {
        en: "A New Story Is Taking Shape…",
        hi: "एक नई कहानी आकार ले रही है…",
      },
      body: {
        en: "Every story has two sides. Some stories tell us what happened, while others reveal everything that remained unspoken.\n\nAfter The Last Goodbye I Never Got, I began working on another book — not to rewrite the past, but to explore the chapters that existed beyond that goodbye.\n\nThis book takes readers through childhood, family, friendships, dreams, responsibilities, love, mistakes and the experiences that slowly shape a person.\n\nSome pages carry happiness. Some carry regrets. And some hold memories that time could never completely erase.\n\nThe manuscript is taking shape. A new journey is coming soon.",
        hi: "हर कहानी के दो पहलू होते हैं। कुछ कहानियाँ बताती हैं कि क्या हुआ, और कुछ वे सब अनकहे हिस्से सामने लाती हैं जो शब्दों से बाहर रह गए थे।\n\nThe Last Goodbye I Never Got के बाद मैंने एक नई किताब पर काम शुरू किया — अतीत को दोबारा लिखने के लिए नहीं, बल्कि उन अध्यायों को जगह देने के लिए जो उस अलविदा के पार मौजूद थे।\n\nयह किताब पाठकों को बचपन, परिवार, दोस्ती, सपनों, ज़िम्मेदारियों, प्रेम, गलतियों और उन अनुभवों से होकर ले जाती है जो धीरे-धीरे एक इंसान को गढ़ते हैं।\n\nकुछ पन्नों में खुशियाँ हैं, कुछ में पछतावे, और कुछ में वे यादें जिन्हें समय कभी पूरी तरह मिटा नहीं सका।\n\nपांडुलिपि आकार ले रही है। एक नया सफ़र जल्द आ रहा है।",
      },
      excerptQuote: {
        en: "The manuscript is taking shape. A new journey is coming soon.",
        hi: "पांडुलिपि आकार ले रही है। एक नया सफ़र जल्द आ रहा है।",
      },
    },
    {
      id: "bp-update-02",
      category: "writing_progress",
      date: "Update 02",
      title: {
        en: "Writing Update: The Manuscript Is Taking Shape",
        hi: "लेखन अपडेट: पांडुलिपि अपने अगले चरण में",
      },
      body: {
        en: "A book is not written in a single moment. It takes memories, patience, revisions and countless decisions to turn scattered thoughts into a complete story.\n\nThe manuscript of The Missing Chapters has moved through its chapter-writing stage and is now progressing towards refinement and final preparation.\n\nThe focus is on preserving the authenticity of every memory while making the storytelling more meaningful, mature and emotionally connected.\n\nEvery chapter is being revisited to ensure that the story remains honest to the experiences behind it.",
        hi: "कोई किताब एक पल में नहीं लिखी जाती। बिखरे हुए विचारों को एक पूरी कहानी का रूप देने में यादें, धैर्य, बार-बार किए गए सुधार और अनगिनत निर्णय लगते हैं।\n\nThe Missing Chapters की पांडुलिपि अपने अध्याय-लेखन चरण से आगे बढ़कर अब निखार और अंतिम तैयारी की दिशा में बढ़ रही है।\n\nमेरा पूरा ध्यान हर याद की सच्चाई को सुरक्षित रखते हुए कहानी को अधिक संवेदनशील, परिपक्व और भावनात्मक रूप से गहरा बनाने पर है।\n\nहर अध्याय को दोबारा देखा जा रहा है ताकि कहानी अपने पीछे के अनुभवों के प्रति पूरी तरह ईमानदार रहे।",
      },
      excerptQuote: {
        en: "One chapter at a time. One memory at a time.",
        hi: "एक समय में एक अध्याय। एक समय में एक स्मृति।",
      },
    },
    {
      id: "bp-update-03",
      category: "about_book",
      date: "Update 03",
      title: {
        en: "What Is The Missing Chapters About?",
        hi: "The Missing Chapters किस बारे में है?",
      },
      body: {
        en: "The Last Goodbye I Never Got was a story of love, separation and incomplete emotions. But there was a life beyond that story.\n\nThe Missing Chapters explores that life. It takes readers through the memories of a childhood home, family bonds, friendships, education, dreams, responsibilities, relationships and the mistakes that eventually lead to self-understanding.\n\nIt is not just a continuation of an earlier story. It is an attempt to uncover the experiences that shaped the person behind it.\n\nBecause sometimes, to understand one goodbye, we must first understand the entire journey that came before it.",
        hi: "The Last Goodbye I Never Got प्रेम, बिछोह और अधूरी भावनाओं की कहानी थी। लेकिन उस कहानी के पार भी एक पूरा जीवन था।\n\nThe Missing Chapters उसी जीवन को सामने लाती है। यह पाठकों को बचपन के घर, पारिवारिक रिश्तों, दोस्ती, पढ़ाई, सपनों, ज़िम्मेदारियों, संबंधों और उन गलतियों से होकर ले जाती है जो अंततः आत्मबोध तक पहुँचाती हैं।\n\nयह केवल पिछली कहानी का विस्तार नहीं है, बल्कि उन अनुभवों को समझने की कोशिश है जिन्होंने उसके पीछे के इंसान को गढ़ा।\n\nक्योंकि कभी-कभी किसी एक अलविदा को समझने के लिए उससे पहले के पूरे सफ़र को समझना ज़रूरी होता है।",
      },
      excerptQuote: {
        en: "Sometimes, to understand one goodbye, we must first understand the entire journey that came before it.",
        hi: "कभी-कभी किसी एक अलविदा को समझने के लिए उससे पहले के पूरे सफ़र को समझना ज़रूरी होता है।",
      },
    },
    {
      id: "bp-update-04",
      category: "author_note",
      date: "Update 04",
      title: {
        en: "A Note from the Author",
        hi: "लेखक की ओर से एक नोट",
      },
      body: {
        en: "Writing this book has been a journey of looking back without losing sight of the present.\n\nSome memories were easy to revisit. Others required patience, honesty and the courage to accept things as they were.\n\nI didn't want to create a perfect version of my past. I wanted to write an honest one. There are people who made life beautiful, people who taught difficult lessons, and moments that changed the way I understand relationships and myself.\n\nThis book is my attempt to give those experiences a place. Not every memory needs to be forgotten. Some simply need to be understood.",
        hi: "इस किताब को लिखना वर्तमान को खोए बिना अतीत की ओर मुड़कर देखने की एक यात्रा रही है।\n\nकुछ यादों के पास लौटना आसान था, लेकिन कुछ के लिए धैर्य, ईमानदारी और चीज़ों को वैसा ही स्वीकार करने के साहस की ज़रूरत पड़ी जैसी वे वास्तव में थीं।\n\nमैं अपने अतीत का कोई आदर्श रूप नहीं गढ़ना चाहता था — मैं उसका एक ईमानदार रूप लिखना चाहता था। इस सफ़र में वे लोग हैं जिन्होंने जीवन को सुंदर बनाया, वे भी जिन्होंने कठिन सबक सिखाए, और वे पल भी जिन्होंने रिश्तों और स्वयं को देखने का मेरा नजरिया बदल दिया।\n\nहर याद को भुलाना ज़रूरी नहीं होता। कुछ को केवल समझे जाने की ज़रूरत होती है।",
      },
      excerptQuote: {
        en: "Not every memory needs to be forgotten. Some simply need to be understood.",
        hi: "हर याद को भुलाना ज़रूरी नहीं होता। कुछ को केवल समझे जाने की ज़रूरत होती है।",
      },
    },
    {
      id: "bp-update-05",
      category: "sneak_peek",
      date: "Update 05",
      title: {
        en: "A Few Words Before the Book — First Sneak Peek",
        hi: "किताब से पहले कुछ शब्द — पहली झलक",
      },
      body: {
        en: "“Every story does not end where the final page comes to a close. Some thoughts continue walking in the mind long after. Some memories remain outside the bound book. And some experiences take years before a person can finally understand them.\n\nPerhaps that is why some stories do not need to be rewritten… only their missing pages need to be given a place.”",
        hi: "“हर कहानी का अंत उस जगह नहीं होता, जहाँ आख़िरी पन्ना खत्म होता है।\n\nकुछ बातें उसके बाद भी मन में चलती रहती हैं। कुछ यादें किताब से बाहर रह जाती हैं। और कुछ अनुभव ऐसे होते हैं, जिन्हें समझने में इंसान को सालों लग जाते हैं।\n\nशायद इसी वजह से कुछ कहानियों को दोबारा लिखना नहीं पड़ता… बस उनके छूटे हुए पन्नों को जगह देनी पड़ती है।”",
      },
      excerptQuote: {
        en: "Some stories do not need to be rewritten… only their missing pages need to be given a place.",
        hi: "शायद कुछ कहानियों को दोबारा लिखना नहीं पड़ता… बस उनके छूटे हुए पन्नों को जगह देनी पड़ती है।",
      },
    },
  ],
  copyOverrides: {},
};

export const DEFAULT_BOOKS: Book[] = [
  {
    id: "book-last-goodbye",
    slug: "the-last-goodbye-i-never-got",
    status: "published",
    featured: true,
    sortOrder: 1,
    genre: {
      en: "Literary Memoir & Contemporary Fiction",
      hi: "साहित्यिक संस्मरण एवं समकालीन कथा",
    },
    publisherName: "Pothi.com (EN) · Notion Press (HI)",
    publisherWebsite:
      "https://store.pothi.com/book/anurag-verma-last-goodbye-i-never-got/",
    editions: {
      en: {
        language: "en",
        enabled: true,
        title: "The Last Goodbye I Never Got",
        subtitle: "A Story of Love, Loss, and the Echoes We Carry",
        isbn: "979-8903304608",
        publicationDate: "June 10, 2026",
        pages: "198 Pages",
        format: "Paperback & Digital",
        description:
          "What begins as a story of innocent school friendships slowly unfolds into a journey through first love, heartbreak, family conflicts, sacrifice, responsibility, and loss. From dusty roads and school buses to handwritten letters, train journeys, late-night conversations, and promises of forever, The Last Goodbye I Never Got is not just a story about losing someone you love—it is about losing parts of yourself, and learning to live with the echoes they leave behind.",
        authorNote:
          "Some goodbyes are spoken. Some arrive without warning. And some stay unfinished forever. This is the story of the goodbyes I never got.",
        sampleExcerpt:
          "Some goodbyes are spoken. Others arrive without warning. And some remain unfinished forever.\n\nThe Last Goodbye I Never Got is an autobiographical novel that traces Anurag Verma's journey from the peaceful streets of Sikanderpur to the defining moments that transformed his life forever. The story begins with a childhood built on family, friendships, and the comforting belief that the people we love will always remain with us. But life slowly begins to challenge that innocence.\n\nMore than a story of romance, The Last Goodbye I Never Got is about growing up, carrying grief that never fully disappears, and discovering that life's hardest lessons are often hidden inside the goodbyes we never get to say.",
        frontCoverUrl: "/images/covers/last-goodbye-en-front.jpg",
        backCoverUrl: "/images/covers/last-goodbye-en-back.jpg",
        spreadCoverUrl: "/images/covers/last-goodbye-en-spread.jpg",
        publisherName: "Pothi.com",
        publisherWebsite:
          "https://store.pothi.com/book/anurag-verma-last-goodbye-i-never-got/",
        amazonUrl:
          "https://www.amazon.in/Last-Goodbye-Never-Got-Echoes/dp/B0H8L57ZRN",
        flipkartUrl:
          "https://www.flipkart.com/last-goodbye-never-got-story-love-loss-echoes-carry/p/itm26e159510945d?pid=9798903304608",
        publisherUrl:
          "https://store.pothi.com/book/anurag-verma-last-goodbye-i-never-got/",
        priceDisplay: "₹419",
      },
      hi: {
        language: "hi",
        enabled: true,
        title: "The Last Goodbye I Never Got (हिंदी Edition)",
        subtitle: "प्रेम, बिछड़न और उन यादों की कहानी जो हमेशा हमारे साथ रहती हैं",
        isbn: "979-8905607691",
        publicationDate: "July 6, 2026",
        pages: "262 पृष्ठ",
        format: "पेपरबैक एवं डिजिटल",
        description:
          "यह कहानी मासूम स्कूल की दोस्ती से शुरू होकर पहले प्रेम, दिल टूटने, पारिवारिक संघर्षों, त्याग, जिम्मेदारियों और बिछड़न की यात्रा में बदल जाती है। स्कूल बसों से लेकर हस्तलिखित पत्रों तक, ट्रेन यात्राओं से लेकर देर रात की बातों तक—यह आत्मकथात्मक उपन्यास उन पलों को संजोता है जिन्होंने एक लड़के को उस इंसान में बदल दिया जिसकी उसने कभी कल्पना भी नहीं की थी।",
        authorNote:
          "कुछ विदाइयाँ कही जाती हैं… कुछ बिना चेतावनी के आ जाती हैं… और कुछ हमेशा अधूरी रह जाती हैं… यह उन विदाइयों की कहानी है जो मुझे कभी नहीं मिलीं।",
        sampleExcerpt:
          "कुछ अलविदा कहे जाते हैं। कुछ बिना किसी चेतावनी के आ जाते हैं। और कुछ हमेशा अधूरे रह जाते हैं।\n\nयह एक आत्मकथात्मक उपन्यास है जो एक साधारण लड़के अनुराग वर्मा की उस यात्रा को बयान करता है जिसने उसे जीवन, प्रेम और बिछड़ने का असली अर्थ सिखाया। कहानी एक ऐसे बचपन से शुरू होती है जहाँ परिवार, दोस्त और त्योहार ही पूरी दुनिया थे—लेकिन जीवन धीरे-धीरे सिखाता है कि समय के साथ सबसे मजबूत रिश्ते भी परीक्षा से गुज़रते हैं।\n\nयह सिर्फ़ एक प्रेम कहानी नहीं, बल्कि बड़े होने, अपनों को खोने, ज़िम्मेदारियों के बोझ तले खुद को खोजने और अधूरी विदाइयों के साथ जीना सीखने की कहानी है।",
        frontCoverUrl: "/images/covers/last-goodbye-hi-front.jpg",
        backCoverUrl: "/images/covers/last-goodbye-hi-back.jpg",
        spreadCoverUrl: "/images/covers/last-goodbye-hi-spread.jpg",
        publisherName: "Notion Press",
        publisherWebsite:
          "https://notionpress.com/in/read/the-last-goodbye-i-never-got",
        amazonUrl:
          "https://www.amazon.in/Last-Goodbye-Never-%E0%A4%B2%E0%A4%BE%E0%A4%B8%E0%A5%8D%E0%A4%9F-%E0%A4%97%E0%A5%81%E0%A4%A1%E0%A4%AC%E0%A4%BE%E0%A4%AF/dp/B0H7X86J4G",
        flipkartUrl:
          "https://www.flipkart.com/last-goodbye-never-got/p/itm26e159510945d?pid=9798905607691",
        publisherUrl:
          "https://notionpress.com/in/read/the-last-goodbye-i-never-got",
        priceDisplay: "₹399",
      },
    },
    createdAt: "2025-01-15T00:00:00.000Z",
    updatedAt: "2026-12-01T00:00:00.000Z",
  },
  {
    id: "book-lessons-of-the-heart",
    slug: "lessons-of-the-heart",
    status: "coming_soon",
    featured: true,
    sortOrder: 2,
    genre: {
      en: "Reflections & Emotional Philosophy",
      hi: "जीवन-दर्शन एवं भावनात्मक चिंतन",
    },
    publisherName: "Forthcoming Release",
    publisherWebsite: "https://anuragverma.com/publisher",
    editions: {
      en: {
        language: "en",
        enabled: true,
        title: "Lessons of the Heart",
        subtitle:
          "Love, Loss, Life, and the Wisdom Behind The Last Goodbye I Never Got",
        isbn: "Forthcoming",
        publicationDate: "Coming Soon · 2027",
        pages: "Upcoming Edition",
        format: "Hardcover & Paperback",
        description:
          "If The Last Goodbye I Never Got captures the ache of parting, Lessons of the Heart asks what remains once the storm softens. Through luminous essays, quiet truths, and deeply personal reflections, Anurag Verma traces how heartbreak reshapes our capacity for tenderness, gratitude, and clarity.",
        authorNote:
          "Every wound eventually teaches us a language we did not know we could speak. This book gathers those quiet lessons—one honest page at a time.",
        sampleExcerpt:
          "Every life leaves behind memories. Every memory leaves behind a lesson.\n\nEach chapter explores the lessons hidden inside love, heartbreak, grief, family, friendship, forgiveness, trust, hope, responsibility, self-respect, purpose, and healing. Instead of retelling the events, the book asks what those experiences taught, and how those lessons can help us navigate our own lives.\n\nThis is not a book about finding perfect answers. It is a book about asking better questions, embracing life's imperfections, and understanding that every goodbye leaves behind wisdom for those willing to learn from it.",
        frontCoverUrl: "/images/book-lessons-heart.jpg",
        backCoverUrl: "",
        amazonUrl: "",
        flipkartUrl: "",
        publisherUrl: "",
        priceDisplay: "Coming Soon",
      },
      hi: {
        language: "hi",
        enabled: true,
        title: "हृदय के पाठ (Lessons of the Heart)",
        subtitle:
          "प्रेम, विरह, जीवन और 'वह आख़िरी अलविदा' के पीछे छिपा जीवन-दर्शन",
        isbn: "शीघ्र प्रकाश्य",
        publicationDate: "आगामी संस्करण · 2027",
        pages: "आगामी कृति",
        format: "हार्डकवर एवं पेपरबैक",
        description:
          "जहाँ 'वह आख़िरी अलविदा जो मुझे कभी न मिली' बिछोह की पीड़ा को संजोती है, वहीं 'Lessons of the Heart' यह पूछती है कि तूफ़ान थमने के बाद भीतर क्या शेष रहता है। संवेदनशील निबंधों और गहन चिंतन के माध्यम से अनुराग वर्मा बताते हैं कि टूटन किस तरह हमारे भीतर करुणा, कृतज्ञता और स्पष्टता को जन्म देती है।",
        authorNote:
          "हर घाव अंततः हमें एक ऐसी भाषा सिखाता है जिसे हम पहले कभी नहीं जानते थे। यह पुस्तक उन्हीं शांत सीखों का संकलन है।",
        sampleExcerpt:
          "संभलना अपने पुराने रूप में लौट आने का नाम नहीं है। यह तो दोनों हाथों में स्मृति और मुस्कान को एक साथ थाम लेने का शांत साहस है।",
        frontCoverUrl: "/images/book-lessons-heart.jpg",
        backCoverUrl: "",
        amazonUrl: "",
        flipkartUrl: "",
        publisherUrl: "",
        priceDisplay: "शीघ्र उपलब्ध",
      },
    },
    createdAt: "2026-06-01T00:00:00.000Z",
    updatedAt: "2026-12-01T00:00:00.000Z",
  },
  {
    id: "book-missing-chapters",
    slug: "the-missing-chapters",
    status: "coming_soon",
    featured: true,
    sortOrder: 3,
    genre: {
      en: "Literary Stories & Companion Volume",
      hi: "साहित्यिक कहानियाँ एवं सह-कृति",
    },
    publisherName: "Forthcoming Release",
    publisherWebsite: "https://anuragverma.com/publisher",
    editions: {
      en: {
        language: "en",
        enabled: true,
        title: "The Missing Chapters",
        subtitle: "The Untold Stories Behind The Last Goodbye I Never Got",
        isbn: "Forthcoming",
        publicationDate: "Coming Soon · 2027",
        pages: "Upcoming Edition",
        format: "Hardcover & Paperback",
        description:
          "Behind every published page lie the moments that were too raw, too quiet, or too intricate to fit inside a single narrative arc. The Missing Chapters gathers the untold letters, parallel perspectives, and forgotten evenings that lived just outside the margins of The Last Goodbye I Never Got.",
        authorNote:
          "Some chapters are not left out because they lack meaning; they are left out until the writer is ready to face them again.",
        sampleExcerpt:
          "In the bottom drawer of every desk lives a page folded twice—too honest to throw away, too vulnerable to place in the first edition.",
        frontCoverUrl: "/images/covers/missing-chapters-hi-front.jpg",
        backCoverUrl: "/images/covers/missing-chapters-hi-back.jpg",
        amazonUrl: "",
        flipkartUrl: "",
        publisherUrl: "",
        priceDisplay: "Coming Soon",
      },
      hi: {
        language: "hi",
        enabled: true,
        title: "The Missing Chapters (हिंदी Edition · Part 2)",
        subtitle: "The Untold Stories Behind The Last Goodbye I Never Got",
        isbn: "शीघ्र प्रकाश्य",
        publicationDate: "आगामी संस्करण · 2027",
        pages: "आगामी कृति",
        format: "हार्डकवर एवं पेपरबैक",
        description:
          "The Missing Chapters, मेरी ज़िंदगी की वही अधूरी कहानियाँ हैं—जो पहली किताब में जगह नहीं पा सकीं, लेकिन इस कहानी को पूरी तरह समझने के लिए उन्हें जानना ज़रूरी था। यह किताब सिर्फ़ एक प्रेम कहानी का विस्तार नहीं है, बल्कि घर, बचपन, दोस्ती, सपनों, जिम्मेदारियों, प्रेम, बिछोह और आत्मचिंतन की पूरी यात्रा है।",
        authorNote:
          "कुछ कहानियाँ खत्म होने के बाद भी अधूरी नहीं होतीं, बस उनमें कुछ ऐसे पन्ने होते हैं, जिन्हें हम पहली बार लिखने की हिम्मत जुटा पाते हैं।",
        sampleExcerpt:
          "पहली किताब लिखने के बाद भी मुझे महसूस हुआ कि मेरी कहानी अभी पूरी नहीं हुई है। The Missing Chapters इन्हीं अनकहे, अनसुने और अधूरे हिस्सों की कहानी है—ताकि आप सिर्फ़ उस विदाई को नहीं, बल्कि उस इंसान को भी समझ सकें, जो उस विदाई के पीछे था।",
        frontCoverUrl: "/images/covers/missing-chapters-hi-front.jpg",
        backCoverUrl: "/images/covers/missing-chapters-hi-back.jpg",
        amazonUrl: "",
        flipkartUrl: "",
        publisherUrl: "",
        priceDisplay: "शीघ्र उपलब्ध",
      },
    },
    createdAt: "2026-07-01T00:00:00.000Z",
    updatedAt: "2026-12-01T00:00:00.000Z",
  },
];

export const DEFAULT_STORIES: Story[] = [
  {
    id: "story-real-1",
    slug: "why-i-wrote-the-last-goodbye",
    language: "en",
    category: "reflections",
    title: "Why I Wrote The Last Goodbye I Never Got",
    subtitle: "Behind the Book — Preserving memories before time softens their edges.",
    excerpt:
      "Some memories refuse to stay silent. Writing became the only way to preserve moments that shaped me before time softened their edges.",
    content: `People often ask why I decided to write such a personal story. The answer is simple: some memories refuse to stay silent.

For years, I carried moments I could not fully explain: love that changed me, loss that stayed with me, and conversations I replayed in my mind long after they were over.

Writing became the only way to preserve those experiences before time softened their edges.

I did not write this book because I had all the answers. I wrote it because I was still searching for them.

If someone finds a piece of their own story inside mine, then every page was worth writing.`,
    readingTimeMinutes: 3,
    publishedDate: "2026-07-01",
    isPublished: true,
    featured: true,
    views: 410,
    coverAccent: "#D4C5A5",
    createdAt: "2026-07-01T00:00:00.000Z",
    updatedAt: "2026-07-01T00:00:00.000Z",
  },
  {
    id: "story-real-2",
    slug: "how-personal-loss-changed-my-writing",
    language: "en",
    category: "emotional_writings",
    title: "How Personal Loss Changed My Writing",
    subtitle: "The smallest moments often become the ones we carry forever.",
    excerpt:
      "Loss changed what I notice and what I choose to write. The smallest moments began to carry the deepest meaning.",
    content: `Loss changes more than our lives. It changes the way we see people, the way we remember moments, and the way we tell stories.

Before loss, I focused on events. After loss, I began noticing emotions hidden inside ordinary moments.

A conversation with my father. A quiet sacrifice by my mother. A message from someone I loved.

Those experiences taught me that the smallest moments often become the ones we carry forever.

That realization changed not only what I write, but why I write.`,
    readingTimeMinutes: 3,
    publishedDate: "2026-06-15",
    isPublished: true,
    featured: true,
    views: 356,
    coverAccent: "#D4C5A5",
    createdAt: "2026-06-15T00:00:00.000Z",
    updatedAt: "2026-06-15T00:00:00.000Z",
  },
  {
    id: "story-real-3",
    slug: "difference-between-healing-and-moving-on",
    language: "en",
    category: "life_relationships",
    title: "The Difference Between Healing and Moving On",
    subtitle: "Healing is learning to carry memory without letting it define your life.",
    excerpt:
      "Moving on and healing are not the same. Healing is learning to carry memory without letting it define your life.",
    content: `People often use healing and moving on as if they mean the same thing. I do not believe they do.

Moving on suggests leaving something behind. Healing is learning how to carry it without letting it define every part of your life.

Some people will always remain part of your story. Some losses never disappear completely.

Healing does not erase memories. It changes the relationship you have with them.

For me, writing has never been about forgetting. It has always been about understanding.`,
    readingTimeMinutes: 3,
    publishedDate: "2026-04-20",
    isPublished: true,
    featured: false,
    views: 312,
    coverAccent: "#D4C5A5",
    createdAt: "2026-04-20T00:00:00.000Z",
    updatedAt: "2026-04-20T00:00:00.000Z",
  },
  {
    id: "story-real-4",
    slug: "why-stories-matter-more-than-advice",
    language: "en",
    category: "reflections",
    title: "Why Stories Matter More Than Advice",
    subtitle: "Advice tells people what to do. Stories allow them to discover meaning.",
    excerpt:
      "Advice tells people what to do. Stories allow people to discover meaning in their own way.",
    content: `Advice tells people what to do. Stories allow people to discover it for themselves.

A lesson can be forgotten, but a story has a way of staying with us.

Long after we finish a book, we remember a character, a conversation, or a single moment that changes how we see our own lives.

That is why I choose stories over instructions.

I do not want to tell readers what to think. I want to share honestly and let them find the meaning that speaks to them.`,
    readingTimeMinutes: 3,
    publishedDate: "2026-05-10",
    isPublished: true,
    featured: false,
    views: 274,
    coverAccent: "#F1EBDD",
    createdAt: "2026-05-10T00:00:00.000Z",
    updatedAt: "2026-05-10T00:00:00.000Z",
  },
  {
    id: "story-real-5",
    slug: "what-readers-carry-from-stories",
    language: "en",
    category: "short_stories",
    title: "What Readers Carry from Stories",
    subtitle: "The best books continue quietly in how readers think, remember, and heal.",
    excerpt:
      "The best books do not just end. They continue quietly in how readers think, remember, and heal.",
    content: `A story lives twice: once in writing and once in the reader who receives it.

Readers often remember one line, one chapter, one character that met them at the right time.

Those fragments become emotional tools they return to during difficult days.

That is the quiet power of literature. It does not always solve pain, but it gives shape to it.

When a reader says, 'I felt seen,' that is the deepest form of success for any writer.`,
    readingTimeMinutes: 3,
    publishedDate: "2026-02-20",
    isPublished: true,
    featured: false,
    views: 295,
    coverAccent: "#D4C5A5",
    createdAt: "2026-02-20T00:00:00.000Z",
    updatedAt: "2026-02-20T00:00:00.000Z",
  },
  {
    id: "story-1",
    slug: "the-chair-by-the-rain-window",
    language: "en",
    category: "short_stories",
    title: "The Chair by the Rain Window",
    subtitle: "A short story on the small rituals that keep someone present.",
    excerpt:
      "Every monsoon, my grandfather still pulled two cane chairs toward the verandah—even though the second teacup had gone cold for seven years.",
    content: `Every monsoon, without fail, my grandfather dragged two cane chairs to the edge of the east verandah.

He no longer walked with haste, and the brass kettle in his left hand trembled slightly whenever thunder rolled across the neem trees. Yet he poured two cups—one strong with crushed cardamom, the other pale with extra milk and half a spoon of sugar.

"Why do you still make the second one?" I asked him once, thinking I was being gentle.

He looked out at the rain drumming against the clay courtyard, as though the question belonged to another season altogether. "Because habit," he said softly, "is the only way the body remembers how to love someone when the house grows too quiet."

We sat together without filling the silence. Across the lane, bicycle bells rang through the mist, and the wet earth smelled of old summers. When the rain slowed, he lifted his cup, took a single sip, and left the second one untouched beside the railing—warm enough to pretend, for twenty minutes, that time had not moved at all.

Later that evening, I understood something I had never read in any book: grief does not always ask to be cured. Sometimes it simply asks for a chair near the window, and someone willing to let it sit.`,
    readingTimeMinutes: 4,
    publishedDate: "2026-11-12",
    isPublished: true,
    featured: true,
    views: 342,
    coverAccent: "#D4C5A5",
    createdAt: "2026-11-12T00:00:00.000Z",
    updatedAt: "2026-11-12T00:00:00.000Z",
  },
  {
    id: "story-2",
    slug: "ek-adhoora-khat-barish-ke-naam",
    language: "hi",
    category: "emotional_writings",
    title: "एक अधूरा ख़त, जो कभी डाक में न गया",
    subtitle: "अनकहे शब्दों और मौन प्रतीक्षा की एक संवेदनशील रचना।",
    excerpt:
      "कुछ ख़त पते तक पहुँचने के लिए नहीं लिखे जाते; वे इसलिए लिखे जाते हैं ताकि दिल के भीतर कोई कमरा घुटन से बच सके।",
    content: `आज फिर शाम ढलते-ढलते मेज़ पर वही पुरानी कॉपी खुल गई, जिसके आख़िरी पन्नों पर तुम्हारे नाम की जगह बस तीन बिंदु बने हैं।

हमने अक्सर सोचा था कि वक़्त हर बात को आसान बना देता है। पर सच तो यह है कि वक़्त केवल आवाज़ को धीमा करता है; अर्थ को नहीं। जो बातें उस दिन कही नहीं जा सकीं, वे आज भी किसी अनसुने गीत की तरह कमरे की दीवारों में गूँजती हैं।

कभी-कभी लगता है, रिश्तों का टूटना सबसे बड़ा दुःख नहीं होता। सबसे बड़ा दुःख यह होता है कि जिन छोटे-छोटे क्षणों को हमने 'कल' के लिए टाल दिया था, वे 'कल' कभी कैलेंडर में आए ही नहीं। एक अधूरी मुस्कान, एक टाली हुई मुलाक़ात, एक 'फिर बात करेंगे'—ये सब मिलकर जीवन भर का मौन बन जाते हैं।

फिर भी, मैं यह ख़त किसी शिकायत के लिए नहीं लिख रहा। बस इतना कहने के लिए कि आज भी जब किसी किताब के बीच कोई सूखा फूल मिलता है, तो बिना कुछ कहे तुम्हारी याद अपने आप मुस्कुरा देती है।

शायद यही शब्दों की सबसे बड़ी दया है—वे उन लोगों को भी एक पन्ने पर साथ बिठा देते हैं, जिन्हें ज़िंदगी ने अलग रास्तों पर भेज दिया हो।`,
    readingTimeMinutes: 3,
    publishedDate: "2026-11-20",
    isPublished: true,
    featured: true,
    views: 418,
    coverAccent: "#D4C5A5",
    createdAt: "2026-11-20T00:00:00.000Z",
    updatedAt: "2026-11-20T00:00:00.000Z",
  },
  {
    id: "story-3",
    slug: "what-we-owe-to-unfinished-conversations",
    language: "en",
    category: "reflections",
    title: "What We Owe to Unfinished Conversations",
    subtitle: "Reflections on closure, patience, and the courage to speak in time.",
    excerpt:
      "We spend years searching for closure from people who may never return to offer it—until we realize closure is something we author ourselves.",
    content: `There is a particular kind of ache reserved for conversations that ended mid-sentence.

Not the loud arguments where everything is laid bare, nor the quiet fade of two lives drifting naturally apart—but the sudden pause where one person still had three truths left to say and no room left to say them.

For a long time, I believed healing required a final meeting, a neat apology, or an answer that explained why things unfolded as they did. Yet life rarely hands us well-edited endings. More often, it leaves us standing in the hallway with questions still warm in our hands.

Over time, writing taught me another truth: closure is not always a gift someone else delivers. Sometimes, closure is simply the moment you stop rehearsing what you would say if they knocked, and begin living gently with the person you have become in their absence.

Speak kindly while the door is still open. Say the gratitude aloud before it turns into a eulogy. And for the words that arrived too late—let them soften you, never harden you.`,
    readingTimeMinutes: 4,
    publishedDate: "2026-11-28",
    isPublished: true,
    featured: true,
    views: 289,
    coverAccent: "#F1EBDD",
    createdAt: "2026-11-28T00:00:00.000Z",
    updatedAt: "2026-11-28T00:00:00.000Z",
  },
  {
    id: "story-4",
    slug: "khamoshi-ki-shayari-chaar-nazmein",
    language: "hi",
    category: "poetry_shayari",
    title: "ख़ामोशी के पन्ने — चार नज़्में",
    subtitle: "प्रेम, विरह और आत्मचिंतन पर आधारित संक्षिप्त कविताएँ एवं शायरी।",
    excerpt:
      "लफ़्ज़ थक जाएँ तो आँखों से पढ़ा जाता है, हर सफ़र काग़ज़ों पर दर्ज कहाँ होता है।",
    content: `१.
लफ़्ज़ थक जाएँ तो आँखों से पढ़ा जाता है,
हर सफ़र काग़ज़ों पर दर्ज कहाँ होता है।
कुछ मुलाक़ातें अधूरी ही भली लगती हैं,
पूरा हो जाए जो किस्सा, वो अमर कब होता है।

२.
तुमने पूछा था कि किस बात का ग़म बाक़ी है,
अब भी कमरे में तेरी सांस का दम बाक़ी है।
वक़्त ने भर दिए चेहरों के सभी नक़्श मगर,
दिल के इक कोने में वो बारिश-ए-नम बाक़ी है।

३.
शहर सारा है मुसाफ़िर यहाँ अपने-अपने,
हर किसी के हैं दफ़न सीने में कितने सपने।
हमने सीखा है हवाओं से भी बात करना,
जब कोई पास न हो दर्द को सच में सुनने।

४.
आख़िरी बात जो होंठों पे रुकी रह गई थी,
वो किसी नज़्म में चुपचाप ढली रह गई थी।
तुम समझते रहे पत्थर की तरह चुप मुझको,
भीतर इक शमा मगर रात जली रह गई थी।`,
    readingTimeMinutes: 3,
    publishedDate: "2026-12-01",
    isPublished: true,
    featured: false,
    views: 512,
    coverAccent: "#D4C5A5",
    createdAt: "2026-12-01T00:00:00.000Z",
    updatedAt: "2026-12-01T00:00:00.000Z",
  },
  {
    id: "story-5",
    slug: "the-architecture-of-staying",
    language: "en",
    category: "life_relationships",
    title: "The Architecture of Staying",
    subtitle: "On love after the fireworks fade, and the quiet beauty of constancy.",
    excerpt:
      "Anyone can promise forever when the room is warm and full of music. Real devotion is built on ordinary Tuesdays.",
    content: `Books and cinema spend most of their ink on beginnings—the electric glance across a room, the first long walk, the sudden certainty that everything has changed.

Far less is written about the quiet architecture of staying.

Staying is remembering how someone takes their tea when they have had a difficult morning. It is lowering your voice when you are tired because you care more about their peace than winning a point. It is sitting in a hospital corridor at 2:00 AM, holding a lukewarm paper cup and refusing to let fear speak first.

Love, in its truest form, is rarely a grand speech. It is a series of small, unrecorded choices made when nobody is watching. When we measure relationships by their spectacle, we miss their deepest miracle: two imperfect people choosing, day after day, to remain gentle with each other's fragile places.`,
    readingTimeMinutes: 4,
    publishedDate: "2026-12-04",
    isPublished: true,
    featured: false,
    views: 196,
    coverAccent: "#D4C5A5",
    createdAt: "2026-12-04T00:00:00.000Z",
    updatedAt: "2026-12-04T00:00:00.000Z",
  },
  {
    id: "story-6",
    slug: "rishton-mein-thehraav-ka-mausam",
    language: "hi",
    category: "life_relationships",
    title: "रिश्तों में ठहराव का मौसम",
    subtitle: "तेज़ भागती दुनिया में अपनों को सुनने की कला पर एक निबंध।",
    excerpt:
      "हम अक्सर जवाब देने की जल्दी में सुनना भूल जाते हैं, जबकि किसी इंसान को सबसे ज़्यादा ज़रूरत सिर्फ़ सुने जाने की होती है।",
    content: `आज के दौर में हमारे पास संदेश भेजने के हज़ार माध्यम हैं, पर किसी के पास बैठकर चुपचाप उसकी बात सुनने का समय बहुत कम रह गया है।

रिश्ते बड़े झगड़ों से कम और छोटी-छोटी अनदेखी से ज़्यादा टूटते हैं। जब कोई अपना कहता है कि "आज दिन अच्छा नहीं रहा", तो उसे किसी समाधान या लंबे भाषण की ज़रूरत नहीं होती। उसे बस इतना सुनना होता है कि "मैं यहाँ हूँ, बताओ क्या हुआ।"

हमारे घरों में भी अब बातचीत सूचनाओं के आदान-प्रदान तक सिमटती जा रही है—कब आना है, क्या खाया, काम कैसा रहा। पर उन सवालों के पीछे जो थकान या खुशी छिपी होती है, उसे पढ़ने के लिए हमें अपनी रफ़्तार थोड़ी कम करनी पड़ती है।

यदि इस सप्ताह आप किसी एक अपने को बिना फ़ोन देखे दस मिनट पूरी तरह सुन लें, तो शायद आप वह कह पाएँगे जो हज़ार संदेश भी नहीं कह पाते—कि वे आपके लिए सचमुच मायने रखते हैं।`,
    readingTimeMinutes: 3,
    publishedDate: "2026-12-07",
    isPublished: true,
    featured: false,
    views: 264,
    coverAccent: "#F1EBDD",
    createdAt: "2026-12-07T00:00:00.000Z",
    updatedAt: "2026-12-07T00:00:00.000Z",
  },
];

export const DEFAULT_JOURNEY: JourneyMilestone[] = [
  {
    id: "j-1",
    year: "10 Sept 2002",
    phase: { en: "01 · Childhood & Family", hi: "01 · बचपन और परिवार" },
    title: {
      en: "Origins in Sikanderpur, Ballia",
      hi: "सिकंदरपुर, बलिया में प्रारंभ",
    },
    description: {
      en: "Born on 10 September 2002 in Sikanderpur, Ballia, Uttar Pradesh. Childhood memories of family warmth, Dada's stories and bicycle rides, cricket in the garden, summer nights on the rooftop, early school days at St. John's School, and Dada's passing that marked lasting changes within the family.",
      hi: "10 सितंबर 2002 को सिकंदरपुर, बलिया (उत्तर प्रदेश) में जन्म। परिवार के स्नेह, दादाजी की कहानियों और साइकिल की सवारी, बगीचे में क्रिकेट, छत पर गर्मियों की रातें, सेंट जॉन्स स्कूल के शुरुआती दिन और दादाजी के जाने के बाद परिवार में आए बदलावों की अमिट स्मृतियाँ।",
    },
    highlight: {
      en: "Sikanderpur, Ballia, UP · Family Roots",
      hi: "सिकंदरपुर, बलिया · पारिवारिक जड़ें",
    },
    sortOrder: 1,
  },
  {
    id: "j-2",
    year: "School Years",
    phase: { en: "02 · School Days", hi: "02 · विद्यालयी वर्ष" },
    title: {
      en: "St. John's School & Gyan Kunj Academy",
      hi: "सेंट जॉन्स स्कूल एवं ज्ञान कुंज एकेडमी",
    },
    description: {
      en: "From Nursery–UKG at St. John's to Gyan Kunj Academy—tempo rides, childhood games, Republic Day parades, building a robot for the science festival, scout camp, ranking among the top five students, lockdown online classes, and a memorable bike-rally farewell.",
      hi: "नर्सरी–यूकेजी से ज्ञान कुंज एकेडमी तक के दिन—टेम्पो की सवारी, बचपन के खेल, गणतंत्र दिवस परेड, विज्ञान उत्सव के लिए रोबोट बनाना, स्काउट कैंप, शीर्ष पाँच विद्यार्थियों में स्थान, लॉकडाउन की ऑनलाइन कक्षाएँ और बाइक रैली के साथ विदाई।",
    },
    highlight: {
      en: "Friendships · Science Festival · Top 5",
      hi: "दोस्ती · विज्ञान उत्सव · स्काउट कैंप",
    },
    sortOrder: 2,
  },
  {
    id: "j-3",
    year: "Teenage Years",
    phase: { en: "03 · Formative Bonds", hi: "03 · संवेदना के वर्ष" },
    title: {
      en: "Love, Distance & First Unspoken Reflections",
      hi: "प्रेम, दूरी और अनकहे पन्नों की शुरुआत",
    },
    description: {
      en: "Adolescence brought deep emotional connections, written letters, distance, and difficult circumstances—experiences that quietly planted the emotional honesty later expressed in poetry, reflections, and prose.",
      hi: "किशोरावस्था ने गहरे भावनात्मक जुड़ाव, हस्तलिखित पत्र, दूरियाँ और कठिन परिस्थितियाँ दिखाईं—वे अनुभव जिन्होंने चुपचाप कविता, चिंतन और कथा-लेखन की नींव रखी।",
    },
    highlight: {
      en: "Handwritten Letters · Early Writings",
      hi: "हस्तलिखित पत्र · शुरुआती लेखन",
    },
    sortOrder: 3,
  },
  {
    id: "j-4",
    year: "Higher Studies",
    phase: { en: "04 · Education & Lucknow", hi: "04 · शिक्षा और लखनऊ" },
    title: {
      en: "AIR 101, Lucknow University & A New City",
      hi: "ऑल इंडिया रैंक 101 और लखनऊ विश्वविद्यालय",
    },
    description: {
      en: "Securing All India Rank 101 in the polytechnic entrance exam, yet choosing BA over BTech/Polytechnic and Lucknow University over DU and BHU. Moving to Lucknow with his mother and experiencing the early challenges of a new city while staying in Dubagga.",
      hi: "पॉलिटेक्निक प्रवेश परीक्षा में ऑल इंडिया रैंक 101 प्राप्त की, लेकिन बीटेक के बजाय बीए और डीयू/बीएचयू के बजाय लखनऊ विश्वविद्यालय को चुना। माँ के साथ लखनऊ आना और दुबग्गा में नए शहर की चुनौतियों का सामना करना।",
    },
    highlight: {
      en: "Lucknow University · New Beginnings",
      hi: "लखनऊ विश्वविद्यालय · नया शहर",
    },
    sortOrder: 4,
  },
  {
    id: "j-5",
    year: "2025",
    phase: { en: "05 · Turning Point", hi: "05 · निर्णायक मोड़" },
    title: {
      en: "Loss, Responsibility & Unshakeable Resilience",
      hi: "पिता का विछोह, ज़िम्मेदारी और धैर्य",
    },
    description: {
      en: "A deeply defining year marked by his father's passing, appearing for the UPSC examination period in March 2025 amid personal grief, and stepping into family and shop responsibilities with quiet determination.",
      hi: "2025 जीवन का सबसे बड़ा मोड़ रहा—पिता के निधन के बाद मार्च 2025 में कठिन परिस्थितियों के बीच UPSC परीक्षा देना, और परिवार तथा दुकान की ज़िम्मेदारियों को संभालते हुए आगे बढ़ना।",
    },
    highlight: {
      en: "March 2025 · Courage & Family Duty",
      hi: "मार्च 2025 · साहस और पारिवारिक कर्तव्य",
    },
    sortOrder: 5,
  },
  {
    id: "j-6",
    year: "2026",
    phase: { en: "06 · Reflection & Writing", hi: "06 · चिंतन और लेखन" },
    title: {
      en: "Published Author & Forthcoming Works",
      hi: "प्रकाशित लेखक एवं आगामी कृतियाँ",
    },
    description: {
      en: "Turning lived memory into enduring books—publishing The Last Goodbye I Never Got in English (June 2026 · Pothi.com) and Hindi (July 2026 · Notion Press), while continuing literary work on The Missing Chapters and Lessons of the Heart.",
      hi: "जीवन की स्मृतियों को साहित्य का रूप देना—जून 2026 (Pothi.com) और जुलाई 2026 (Notion Press) में 'The Last Goodbye I Never Got' का प्रकाशन, और 'The Missing Chapters' व 'Lessons of the Heart' पर निरंतर लेखन।",
    },
    highlight: {
      en: "The Last Goodbye I Never Got · Books 2 & 3",
      hi: "प्रकाशित पुस्तक एवं आगामी अध्याय",
    },
    sortOrder: 6,
  },
];

export const DEFAULT_REVIEWS: ReaderReview[] = [
  {
    id: "rev-1",
    readerName: "Aarav Malhotra",
    location: "New Delhi",
    bookSlug: "the-last-goodbye-i-never-got",
    bookTitle: "The Last Goodbye I Never Got",
    rating: 5,
    quote: {
      en: "Every chapter feels like someone quietly putting into words the exact grief you carried for years without knowing how to name it.",
      hi: "हर अध्याय ऐसा लगता है मानो किसी ने चुपचाप उन भावनाओं को शब्द दे दिए हों जिन्हें आप वर्षों से बिना नाम दिए भीतर लिए फिर रहे थे।",
    },
    featured: true,
  },
  {
    id: "rev-2",
    readerName: "Meera Deshmukh",
    location: "Pune",
    bookSlug: "the-last-goodbye-i-never-got",
    bookTitle: "The Last Goodbye I Never Got",
    rating: 5,
    quote: {
      en: "Rarely does contemporary writing feel this unhurried and sincere. I read the final thirty pages with tears and a strange sense of peace.",
      hi: "समकालीन लेखन में इतनी सहजता और सच्चाई बहुत कम देखने को मिलती है। अंतिम तीस पन्ने पढ़ते हुए आँखें नम थीं, पर मन में एक अजीब सी शांति थी।",
    },
    featured: true,
  },
  {
    id: "rev-3",
    readerName: "Rohan Srivastava",
    location: "Lucknow",
    bookSlug: "the-last-goodbye-i-never-got",
    bookTitle: "वह आख़िरी अलविदा जो मुझे कभी न मिली",
    rating: 5,
    quote: {
      en: "The Hindi edition carries such poetic grace—simple words that linger long after you close the book.",
      hi: "हिंदी संस्करण में अद्भुत काव्यात्मक कोमलता है—इतने सरल शब्द जो किताब बंद करने के बाद भी देर तक मन में ठहरे रहते हैं।",
    },
    featured: true,
  },
];
