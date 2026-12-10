"use client";

import React from "react";
import { useLocale } from "./LocaleProvider";

export function LegalClient({ kind }: { kind: "privacy" | "copyright" }) {
  const { locale } = useLocale();

  if (kind === "privacy") {
    return (
      <div className="cinematic-vignette py-16 text-[#1F1B18] md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="literary-card rounded-3xl p-8 sm:p-12">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#2E6F5E] uppercase">
              {locale === "hi" ? "गोपनीयता एवं सुरक्षा" : "Privacy & Reader Trust"}
            </p>
            <h1 className="mt-2 font-literary text-4xl font-semibold text-[#1F1B18] sm:text-5xl">
              {locale === "hi" ? "गोपनीयता नीति" : "Privacy Policy"}
            </h1>
            <div className="mt-8 space-y-6 text-sm leading-[1.9] text-[#4E463F] sm:text-base">
              {locale === "hi" ? (
                <>
                  <p>
                    यह आधिकारिक लेखक वेबसाइट पाठकों की गोपनीयता का पूर्ण सम्मान करती है। संपर्क फ़ॉर्म या साहित्यिक पत्रिका (न्यूज़लेटर) के माध्यम से साझा किया गया आपका नाम और ईमेल केवल पाठक संवाद, पुस्तक सूचनाओं और आपके प्रश्नों के उत्तर के लिए उपयोग किया जाता है।
                  </p>
                  <p>
                    हम आपकी व्यक्तिगत जानकारी किसी भी तृतीय पक्ष को बेचते या किराए पर नहीं देते। किसी भी समय अपनी सदस्यता हटाने या जानकारी मिटाने के लिए आप संपर्क पृष्ठ के माध्यम से अनुरोध कर सकते हैं।
                  </p>
                  <p>
                    भाषा चयन (अंग्रेज़ी/हिंदी) को सहज रखने के लिए केवल एक आवश्यक ब्राउज़र कुकी का उपयोग किया जाता है।
                  </p>
                </>
              ) : (
                <>
                  <p>
                    This official author website respects reader privacy. Information submitted through the Contact form or Literary Dispatch newsletter—such as your name, email address, and message—is used solely to respond to enquiries and share updates on Anurag Verma’s books and writings.
                  </p>
                  <p>
                    Reader information is never sold, rented, or traded with third parties. You may request removal of your details or newsletter subscription at any time via the Contact page.
                  </p>
                  <p>
                    Essential cookies are used only to remember your preferred reading language (English or Hindi) and protect author dashboard sessions.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cinematic-vignette py-16 text-[#1F1B18] md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="literary-card rounded-3xl p-8 sm:p-12">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#C2592B] uppercase">
            {locale === "hi" ? "बौद्धिक संपदा" : "Literary Rights"}
          </p>
          <h1 className="mt-2 font-literary text-4xl font-semibold text-[#1F1B18] sm:text-5xl">
            {locale === "hi" ? "कॉपीराइट सूचना" : "Copyright & Content Protection"}
          </h1>
          <div className="mt-8 space-y-6 text-sm leading-[1.9] text-[#4E463F] sm:text-base">
            {locale === "hi" ? (
              <>
                <p>
                  इस वेबसाइट पर प्रकाशित सभी पुस्तकें, अंश, लघु कथाएँ, कविताएँ, शायरी, निबंध और संपादकीय सामग्री अनुराग वर्मा की मौलिक बौद्धिक संपदा हैं (© 2026 अनुराग वर्मा। सर्वाधिकार सुरक्षित।)।
                </p>
                <p>
                  लेखक या प्रकाशक की पूर्व लिखित अनुमति के बिना किसी भी रचना का व्यावसायिक पुनर्प्रकाशन, अनुवाद, ऑडियो रूपांतरण या संपूर्ण वितरण निषिद्ध है। पाठक और समीक्षक उचित श्रेय एवं मूल लिंक के साथ संक्षिप्त उद्धरण साझा कर सकते हैं।
                </p>
                <p>
                  प्रकाशन अधिकार, अनुवाद एवं मीडिया अनुमतियों के लिए कृपया संपर्क पृष्ठ के माध्यम से प्रकाशक एवं मीडिया श्रेणी में लिखें।
                </p>
              </>
            ) : (
              <>
                <p>
                  All original books, excerpts, short stories, poetry, shayari, reflections, and editorial texts published on this website are the intellectual property of Anurag Verma (© 2026 Anurag Verma. All Rights Reserved.).
                </p>
                <p>
                  No portion of these literary works may be reproduced commercially, republished in full, translated, or adapted into audio or visual media without prior written consent from the author or official publisher. Brief quotations with clear attribution and a link back to the original Reading Room page are welcome.
                </p>
                <p>
                  For subsidiary rights, translation enquiries, or media permissions, please reach out via the Contact page under Publisher & Media Enquiry.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
