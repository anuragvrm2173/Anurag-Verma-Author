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
    en: "Some stories are written to be read. Others are written because they cannot remain untold.",
    hi: "कुछ कहानियाँ पढ़े जाने के लिए लिखी जाती हैं। कुछ इसलिए लिखी जाती हैं क्योंकि वे अनकही नहीं रह सकतीं।",
  },
  authorPhotoUrl: "/images/author-studio.jpg",
  authorPhotoCaption: {
    en: "Editorial Studio Preview — Replace with your portrait anytime in the Author Dashboard",
    hi: "स्टूडियो पूर्वावलोकन — लेखक डैशबोर्ड से अपनी वास्तविक तस्वीर कभी भी जोड़ें",
  },
  shortBio: {
    en: "Anurag Verma writes at the quiet intersection of memory, longing, and human resilience. His prose lingers on the unspoken—the letters never posted, the goodbyes left unfinished, and the quiet wisdom that emerges after heartbreak. Writing in both English and Hindi, he crafts intimate literary works for readers who still believe in the staying power of honest words.",
    hi: "अनुराग वर्मा स्मृति, संवेदना और मानवीय धैर्य के शांत संगम पर लिखते हैं। उनकी रचनाएँ उन अनकहे पलों को छूती हैं—वे पत्र जो कभी भेजे नहीं गए, वे विदाइयाँ जो अधूरी रह गईं, और टूटने के बाद उपजने वाली शांत समझ। अंग्रेज़ी और हिंदी दोनों भाषाओं में लिखते हुए, वे उन पाठकों के लिए आत्मीय साहित्य रचते हैं जो सच्चे शब्दों की शक्ति में विश्वास रखते हैं।",
  },
  bioSections: [
    {
      id: "bio-1",
      key: "the_author",
      title: { en: "The Author", hi: "लेखक परिचय" },
      content: {
        en: "Anurag Verma is a contemporary Indian author and bilingual storyteller whose work explores love, loss, memory, and the quiet architecture of human relationships. Rather than chasing fleeting noise, his writing moves at the unhurried pace of reflection—inviting readers into rooms where silence speaks as loudly as dialogue.",
        hi: "अनुराग वर्मा एक समकालीन भारतीय लेखक और द्विभाषी कथाकार हैं, जिनकी रचनाएँ प्रेम, विरह, स्मृति और मानवीय रिश्तों की कोमल बुनावट को टटोलती हैं। क्षणिक कोलाहल से दूर, उनका लेखन आत्मचिंतन की सहज गति से चलता है—पाठकों को ऐसे भाव-लोक में ले जाता है जहाँ मौन भी संवाद की तरह बोलता है।",
      },
    },
    {
      id: "bio-2",
      key: "the_beginning",
      title: { en: "The Beginning", hi: "लेखन की शुरुआत" },
      content: {
        en: "Before there were manuscripts or chapters, there were late-night notebooks—pages filled with fragments of overheard conversations, half-remembered dreams, and questions too heavy for ordinary speech. What began as private sanctuary slowly grew into disciplined literary craft, shaped by years of observation and emotional honesty.",
        hi: "पांडुलिपियों और अध्यायों से पहले देर रात लिखी जाने वाली डायरियाँ थीं—अनसुनी बातचीत के टुकड़े, अधूरे सपने और ऐसे प्रश्न जो साधारण बोलचाल से कहीं अधिक गहरे थे। जो एकांत के सहारे के रूप में शुरू हुआ, वह वर्षों के अवलोकन और भावनात्मक ईमानदारी से एक साधित साहित्यिक यात्रा बन गया।",
      },
    },
    {
      id: "bio-3",
      key: "inspiration",
      title: {
        en: "The Inspiration Behind Writing",
        hi: "लेखन के पीछे की प्रेरणा",
      },
      content: {
        en: "Anurag draws inspiration from ordinary lives carrying extraordinary emotional weight: a train platform at dusk, an unanswered message, a parent's unspoken sacrifice, or the courage it takes to begin again after grief. Every story seeks the universal pulse hidden inside deeply personal moments.",
        hi: "अनुराग को प्रेरणा उन साधारण जीवन-प्रसंगों से मिलती है जो भीतर असाधारण भावनात्मक भार लिए होते हैं: गोधूलि वेला का एक रेलवे प्लेटफॉर्म, एक अनुत्तरित संदेश, किसी अपने का अनकहा त्याग, या दुःख के बाद फिर से संभलने का साहस। हर कहानी नितांत व्यक्तिगत क्षणों में छिपी सार्वभौमिक संवेदना को खोजती है।",
      },
    },
    {
      id: "bio-4",
      key: "philosophy",
      title: { en: "Literary Philosophy", hi: "साहित्यिक दृष्टिकोण" },
      content: {
        en: "To write well is to refuse emotional shortcuts. Whether composing a full-length book in English or a four-line Hindi reflection, Anurag believes literature is not an ornament—it is a mirror held steadily to the heart so that readers feel less alone in what they carry.",
        hi: "सच्चा लेखन भावनात्मक बनावट से परहेज़ करता है। चाहे वह अंग्रेज़ी में एक पूर्ण पुस्तक हो या हिंदी में चार पंक्तियों की कोई संवेदना, अनुराग मानते हैं कि साहित्य केवल अलंकरण नहीं है—यह हृदय के सामने रखा एक शांत दर्पण है, ताकि पाठक अपने भीतर के भावों में स्वयं को अकेला न पाएँ।",
      },
    },
    {
      id: "bio-5",
      key: "published_works",
      title: { en: "Published Works", hi: "प्रकाशित कृतियाँ" },
      content: {
        en: "His flagship literary work, The Last Goodbye I Never Got, traces the tender reckoning of unfinished farewells and enduring remembrance—crafted for readers across both English and Hindi editions.",
        hi: "उनकी प्रमुख कृति 'The Last Goodbye I Never Got' अधूरी विदाइयों और अमिट स्मृतियों की कोमल पड़ताल करती है—जिसे अंग्रेज़ी और हिंदी दोनों पाठकों के लिए संवेदनशीलता के साथ रचा गया है।",
      },
    },
    {
      id: "bio-6",
      key: "upcoming_works",
      title: { en: "Upcoming Works", hi: "आगामी कृतियाँ" },
      content: {
        en: "Two companion volumes are currently in development: Lessons of the Heart—distilling the emotional wisdom behind love and loss—and The Missing Chapters, uncovering the untold stories that lived in the margins of The Last Goodbye I Never Got.",
        hi: "दो आगामी पुस्तकें इस समय सृजन के चरण में हैं: 'Lessons of the Heart'—जो प्रेम और विरह के पीछे छिपे जीवन-दर्शन को समेटती है—और 'The Missing Chapters', जो 'The Last Goodbye I Never Got' के हाशिये पर रह गई अनकही कहानियों को सामने लाती है।",
      },
    },
  ],
  publisherName: {
    en: "Official Publishing House (Configure in Dashboard)",
    hi: "आधिकारिक प्रकाशन गृह (डैशबोर्ड से अपडेट करें)",
  },
  publisherTagline: {
    en: "Curating Literary Voices in English & Hindi",
    hi: "अंग्रेज़ी और हिंदी में सार्थक साहित्य का प्रकाशन",
  },
  publisherDescription: {
    en: "Anurag Verma's published editions are brought to readers through dedicated editorial craftsmanship, dual-language distribution, and worldwide print and digital availability. Update your publisher's official name, logo, imprint story, and direct bookstore URLs directly from the Author Dashboard.",
    hi: "अनुराग वर्मा की प्रकाशित पुस्तकें समर्पित संपादकीय गुणवत्ता, द्विभाषी वितरण और देश-विदेश में प्रिंट व डिजिटल उपलब्धता के साथ पाठकों तक पहुँचती हैं। आप लेखक डैशबोर्ड से अपने प्रकाशक का नाम, लोगो और वेबसाइट लिंक कभी भी अपडेट कर सकते हैं।",
  },
  publisherWebsite: "https://anuragverma.com/publisher",
  publisherEmail: "publishing@anuragverma.com",
  publisherCity: {
    en: "New Delhi, India",
    hi: "नई दिल्ली, भारत",
  },
  publisherLogoUrl: "",
  contactEmail: "contact@anuragverma.com",
  instagramUrl: "https://instagram.com",
  youtubeUrl: "https://youtube.com",
  xUrl: "https://x.com",
  goodreadsUrl: "https://goodreads.com",
  seoTitle: "Anurag Verma — Official Author Website | Books, Stories & Writings",
  seoDescription:
    "Official bilingual author website of Anurag Verma. Explore The Last Goodbye I Never Got, upcoming books, short stories, reflections, and poetry in English and Hindi.",
  copyrightNotice: {
    en: "© 2026 Anurag Verma. All Literary Rights Reserved.",
    hi: "© 2026 अनुराग वर्मा। सर्वाधिकार सुरक्षित।",
  },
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
    publisherName: "Literary Imprint (Editable in Admin)",
    publisherWebsite: "https://anuragverma.com/publisher",
    editions: {
      en: {
        language: "en",
        enabled: true,
        title: "The Last Goodbye I Never Got",
        subtitle: "Love, Memory, and the Silence Between Two Worlds",
        isbn: "978-93-00000-01-1 (Update in Admin)",
        publicationDate: "2025",
        pages: "214 Pages",
        format: "Paperback & Hardcover",
        description:
          "Some departures happen in a single breath, yet echo across an entire lifetime. The Last Goodbye I Never Got is an intimate, deeply moving journey through love, sudden absence, and the quiet resilience required to carry an unfinished conversation forward. Told with spare, lyrical precision, it speaks to everyone who has ever wished for five more minutes.",
        authorNote:
          "I wrote this book in the hours when grief felt too quiet to explain aloud. My hope is not to offer easy closure, but to sit beside you until the weight feels a little less lonely.",
        sampleExcerpt:
          "We assume goodbyes arrive with ceremony—a crowded platform, a lingering glance, a final sentence folded neatly into memory. In truth, the most unforgettable farewells are the ones life forgets to schedule. You walk out on an ordinary Tuesday, thinking tomorrow has already promised to wait.",
        frontCoverUrl: "/images/book-last-goodbye.jpg",
        backCoverUrl: "",
        amazonUrl: "https://www.amazon.in",
        flipkartUrl: "https://www.flipkart.com",
        publisherUrl: "https://anuragverma.com/publisher",
        priceDisplay: "₹299",
      },
      hi: {
        language: "hi",
        enabled: true,
        title: "वह आख़िरी अलविदा जो मुझे कभी न मिली",
        subtitle: "प्रेम, स्मृति और दो संसारों के बीच पसरा मौन",
        isbn: "978-93-00000-02-8 (एडमिन में अपडेट करें)",
        publicationDate: "2025",
        pages: "220 पृष्ठ",
        format: "पेपरबैक एवं हार्डकवर",
        description:
          "कुछ बिछोह एक पल में घटते हैं, लेकिन उनकी गूँज पूरी ज़िंदगी में ठहर जाती है। 'वह आख़िरी अलविदा जो मुझे कभी न मिली' प्रेम, अचानक आई रिक्तता और एक अधूरे संवाद को भीतर समेटकर आगे बढ़ने के शांत साहस की आत्मीय कथा है। सरल किंतु गहन काव्यमय गद्य में रची यह पुस्तक हर उस पाठक के हृदय को छूती है जिसने कभी पाँच और मिनटों की कामना की हो।",
        authorNote:
          "मैंने यह पुस्तक उन शांत रातों में लिखी जब दुःख शब्दों से बड़ा हो गया था। मेरा उद्देश्य आसान सांत्वना देना नहीं, बल्कि आपके मौन के पास चुपचाप बैठ जाना है।",
        sampleExcerpt:
          "हम मान लेते हैं कि विदाई हमेशा किसी दस्तक के साथ आती है—एक स्टेशन, एक मुड़ती हुई नज़र, एक अंतिम वाक्य। पर सच यह है कि सबसे गहरी विदाइयाँ वे होती हैं जिन्हें वक़्त तय करना भूल जाता है। हम एक आम मंगलवार को यूँ ही निकल पड़ते हैं, यह सोचकर कि कल तो हमारे इंतज़ार में खड़ा ही है।",
        frontCoverUrl: "/images/book-last-goodbye.jpg",
        backCoverUrl: "",
        amazonUrl: "https://www.amazon.in",
        flipkartUrl: "https://www.flipkart.com",
        publisherUrl: "https://anuragverma.com/publisher",
        priceDisplay: "₹275",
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
          "Healing is rarely the dramatic return of who you used to be. More often, it is the gentle courage to become someone who can hold both joy and memory in the same open hands.",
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
        frontCoverUrl: "/images/book-missing-chapters.jpg",
        backCoverUrl: "",
        amazonUrl: "",
        flipkartUrl: "",
        publisherUrl: "",
        priceDisplay: "Coming Soon",
      },
      hi: {
        language: "hi",
        enabled: true,
        title: "छूटे हुए अध्याय (The Missing Chapters)",
        subtitle: "'वह आख़िरी अलविदा' के पीछे की अनकही कहानियाँ",
        isbn: "शीघ्र प्रकाश्य",
        publicationDate: "आगामी संस्करण · 2027",
        pages: "आगामी कृति",
        format: "हार्डकवर एवं पेपरबैक",
        description:
          "हर प्रकाशित पृष्ठ के पीछे वे पल छिपे होते हैं जो किसी एक कथा की सीमा में समा नहीं पाते। 'The Missing Chapters' उन अनकहे पत्रों, समानांतर दृष्टिकोणों और विस्मृत संध्याओं का संग्रह है जो 'The Last Goodbye I Never Got' के हाशिये पर जीवित थीं।",
        authorNote:
          "कुछ अध्याय इसलिए नहीं छूटते कि वे कम महत्वपूर्ण होते हैं, बल्कि इसलिए कि लेखक को उन्हें दोबारा जीने का साहस जुटाने में समय लगता है।",
        sampleExcerpt:
          "हर मेज़ की निचली दराज़ में एक दो बार मुड़ा हुआ पन्ना रहता है—इतना सच्चा कि फेंका न जा सके, और इतना कोमल कि पहली किताब में रखा न जा सके।",
        frontCoverUrl: "/images/book-missing-chapters.jpg",
        backCoverUrl: "",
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
    year: "Early Years",
    phase: { en: "01 · Origins", hi: "01 · प्रारंभ" },
    title: {
      en: "Early Life & Silent Notebooks",
      hi: "प्रारंभिक जीवन और खामोश डायरियाँ",
    },
    description: {
      en: "Growing up amidst everyday conversations, timeless Hindi poetry, and late-evening observations, writing began as a quiet way to make sense of unspoken feelings.",
      hi: "रोज़मर्रा के संवादों, हिंदी काव्य और शाम की शांत स्मृतियों के बीच लेखन की शुरुआत उन भावनाओं को समझने के एक माध्यम के रूप में हुई जिन्हें ज़ुबान पर लाना कठिन था।",
    },
    highlight: {
      en: "Private journals & early verses",
      hi: "निजी डायरियाँ और शुरुआती कविताएँ",
    },
    sortOrder: 1,
  },
  {
    id: "j-2",
    year: "First Writings",
    phase: { en: "02 · Craft", hi: "02 · साधना" },
    title: {
      en: "First Stories & Bilingual Reflections",
      hi: "प्रथम कहानियाँ और द्विभाषी चिंतन",
    },
    description: {
      en: "Moving from personal fragments to complete short stories and reflections—discovering a distinct literary voice equally grounded in English clarity and Hindi emotional depth.",
      hi: "निजी नोट्स से आगे बढ़कर पूर्ण लघु कथाओं और निबंधों की रचना—एक ऐसी साहित्यिक आवाज़ की खोज जो अंग्रेज़ी की स्पष्टता और हिंदी की गहराई दोनों में रची-बसी थी।",
    },
    highlight: {
      en: "Short fiction, shayari & essays",
      hi: "लघु कथाएँ, शायरी और निबंध",
    },
    sortOrder: 2,
  },
  {
    id: "j-3",
    year: "The Manuscript",
    phase: { en: "03 · Turning Point", hi: "03 · निर्णायक मोड़" },
    title: {
      en: "Writing The Last Goodbye I Never Got",
      hi: "'The Last Goodbye I Never Got' का सृजन",
    },
    description: {
      en: "Years of lived emotion, memory, and grief crystallized into a full-length book exploring love, loss, and what remains when a farewell is left unfinished.",
      hi: "वर्षों की संवेदना, स्मृति और विरह की अनुभूति ने एक पूर्ण पुस्तक का रूप लिया—जो प्रेम, विछोह और अधूरी विदाइयों के अर्थ को टटोलती है।",
    },
    highlight: {
      en: "First full-length manuscript completed",
      hi: "प्रथम पूर्ण पुस्तक पांडुलिपि पूर्ण",
    },
    sortOrder: 3,
  },
  {
    id: "j-4",
    year: "2025",
    phase: { en: "04 · Publication", hi: "04 · प्रकाशन" },
    title: {
      en: "Becoming a Published Author",
      hi: "प्रकाशित लेखक के रूप में पहचान",
    },
    description: {
      en: "With the release of The Last Goodbye I Never Got across English and Hindi editions, private pages found their way into the hands and hearts of readers everywhere.",
      hi: "अंग्रेज़ी और हिंदी संस्करणों में 'The Last Goodbye I Never Got' के प्रकाशन के साथ, एकांत में लिखे पन्ने देश-विदेश के पाठकों के हाथों और हृदयों तक पहुँचे।",
    },
    highlight: {
      en: "Bilingual print & reader community",
      hi: "द्विभाषी प्रकाशन एवं पाठक संवाद",
    },
    sortOrder: 4,
  },
  {
    id: "j-5",
    year: "2026–2027",
    phase: { en: "05 · Forthcoming", hi: "05 · आगामी अध्याय" },
    title: {
      en: "Lessons of the Heart & The Missing Chapters",
      hi: "'Lessons of the Heart' और 'The Missing Chapters'",
    },
    description: {
      en: "Expanding the literary universe with two upcoming titles—one distilling the wisdom behind love and loss, and the other revealing the untold stories hidden in the margins.",
      hi: "दो आगामी कृतियों के साथ साहित्यिक यात्रा का विस्तार—एक जो प्रेम और विरह के जीवन-दर्शन को समेटती है, और दूसरी जो हाशिये पर छूटी अनकही कहानियाँ कहती है।",
    },
    highlight: {
      en: "Two companion books in progress",
      hi: "दो सह-पुस्तकें प्रकाशन की ओर",
    },
    sortOrder: 5,
  },
  {
    id: "j-6",
    year: "Ahead",
    phase: { en: "06 · Horizon", hi: "06 · भविष्य की राह" },
    title: {
      en: "The Reading Room & Future Literary Works",
      hi: "द रीडिंग रूम और आगामी साहित्यिक सफ़र",
    },
    description: {
      en: "Building an enduring bilingual home for short stories, poetry, reader conversations, and new novels that honor emotional truth over passing trends.",
      hi: "लघु कथाओं, कविताओं, पाठक संवादों और नए उपन्यासों के लिए एक स्थायी द्विभाषी मंच का निर्माण, जो क्षणिक प्रचलन से ऊपर भावनात्मक सत्य को समर्पित है।",
    },
    highlight: {
      en: "Ongoing stories & new manuscripts",
      hi: "निरंतर कहानियाँ और नई पांडुलिपियाँ",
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
