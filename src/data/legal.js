// Text for the legal page (legal notice, privacy, cookies and storage,
// contact). The Spanish lives in src/locales/es/legal.js. Links are written
// inline as [text](address); LegalPage.jsx and scripts/prerender.js turn them
// into links. `analyticsOff` / `analyticsOn` are shown instead of each other,
// depending on whether `goatcounterCode` in src/site.js is set.

export const legal = {
  eyebrow: "LEGAL",
  title: ["Legal", "and privacy"],
  intro:
    "Who runs Airframe Archive, how its content may be used, and what happens to your data when you visit.",
  updated: "LAST UPDATED 4 DEC 2026",
  sections: [
    {
      id: "notice",
      label: "01 / LEGAL NOTICE",
      heading: "About this site",
      paragraphs: [
        "Airframe Archive is an independent digital exhibition of modern combat aircraft. It is run by Sergio Rodriguez Anton, a private individual in Spain, who can be reached at [zzsebb4@gmail.com](mailto:zzsebb4@gmail.com). It is not affiliated with any manufacturer, air force or government.",
        "The site is non-commercial. There are no sales, no advertising, no accounts, no sign-up and no forms.",
        "Figures come from public sources and are marked CONFIRMED, REPORTED or ESTIMATE. They are not official data and may be wrong or out of date. The performance model on the compare page is simplified and is not real performance.",
        "Everything here is for information only. There is no guarantee of accuracy, and nothing is intended for operational, professional or safety use.",
        "Milestones cite their sources with links. External links are given for information only: the site does not control or endorse their content and is not responsible for it. Any link found to lead to unlawful content will be removed.",
        "Photographs are by third parties. Each is shown with its photographer, licence and source, mostly Wikimedia Commons under free licences such as CC BY, CC BY-SA or public domain. Those licences apply to the photos. Trademarks and aircraft names belong to their owners and are used only to identify the aircraft, with no affiliation or endorsement implied. A missing or wrong credit will be corrected on request.",
      ],
    },
    {
      id: "privacy",
      label: "02 / PRIVACY",
      heading: "What happens to your data",
      paragraphs: [
        "The site is hosted on GitHub Pages (GitHub, Inc., USA). Like any web server, GitHub receives visitors' IP address and technical request data, such as browser and time, to serve the pages. This involves a transfer to the USA. See the [GitHub privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).",
        "Photographs load directly from upload.wikimedia.org, so the Wikimedia Foundation (USA) receives the IP address and request data when a photo loads. See the [Wikimedia privacy policy](https://foundation.wikimedia.org/wiki/Policy:Privacy_policy).",
        "The legal basis for serving the pages and their photographs is the owner's legitimate interest in publishing the exhibition (GDPR art. 6.1.f). For its transfers to the USA, GitHub states that it complies with the EU-US Data Privacy Framework. The Wikimedia Foundation processes data in the USA under its own privacy policy.",
        "Fonts are self-hosted. There are no other third parties, no advertising, no social plugins and no tracking scripts.",
        "The owner collects and stores no personal data through the site itself, so there is nothing for the owner to keep. GitHub and Wikimedia keep request data for the periods set in their own policies, linked above.",
        "Opening an issue on GitHub to report an error publishes your GitHub username and your message. The owner uses them only to answer the report, and GitHub's terms and privacy statement apply.",
        "Under the GDPR (RGPD) you have rights of access, rectification, erasure, restriction, objection and portability. Write to [zzsebb4@gmail.com](mailto:zzsebb4@gmail.com), or go directly to GitHub or Wikimedia for their processing. You may also lodge a complaint with the Spanish data protection authority, the [AEPD](https://www.aepd.es).",
      ],
      analyticsOff:
        "Visitor statistics are currently off. No statistics service is loaded and no visit data is collected.",
      analyticsOn:
        "Visitor statistics use GoatCounter ([privacy](https://www.goatcounter.com/help/privacy)). Each page view sends one request with the page address and title, plus the referring site on the first view if it is another site. GoatCounter also receives the IP address and browser string, used only to count unique visits and not stored. There are no cookies. Nothing is sent on localhost, or when your browser sends Do Not Track or Global Privacy Control.",
    },
    {
      id: "storage",
      label: "03 / COOKIES AND STORAGE",
      heading: "Cookies and browser storage",
      paragraphs: [
        "The site sets no cookies.",
        "It stores two items in your browser, and neither is ever sent anywhere.",
        "The first is your language preference, in localStorage under the key \"airframe-language-choice\". It is saved only after you pick a language or dismiss the language suggestion.",
        "The second is the flag \"airframe-booted\" in sessionStorage, so the opening animation plays once per tab. It is deleted when the tab closes.",
        "Both are functional and exempt from consent under LSSI art. 22.2. You can delete them at any time by clearing site data in your browser.",
        "Because of this, no cookie banner is shown.",
      ],
    },
    {
      id: "contact",
      label: "04 / CONTACT",
      heading: "Getting in touch",
      paragraphs: [
        "Write to [zzsebb4@gmail.com](mailto:zzsebb4@gmail.com) for anything about the site, including privacy requests. The public GitHub repository is at [SergioRA1/Digital-Airframe-Archive](https://github.com/SergioRA1/Digital-Airframe-Archive).",
        "To report an error in the data, open an issue with the [data error form](https://github.com/SergioRA1/Digital-Airframe-Archive/issues/new?template=data-error.yml). For anything else, use the email address above or the repository.",
        "Issues are public and are governed by GitHub's own terms and privacy statement.",
        "If any part of the site is hard to use with a keyboard, a screen reader or other assistive technology, report it the same way and it will be fixed where possible.",
      ],
    },
  ],
};
