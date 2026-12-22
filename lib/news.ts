export type NewsCategory =
  | "conference"
  | "publication"
  | "award"
  | "press"
  | "lab-update"
  | "newsletter";

export type NewsImageEntry = {
  src: string;
  alt: string;
  caption?: string;
};

export type NewsRelatedLink = {
  label: string;
  url: string;
};

/** A social media post about the item, shown as a link card on the article. */
export type NewsSocialPost = {
  platform: "x" | "linkedin" | "instagram";
  url: string;
  author?: string;
  handle?: string;
  /** Date the post went up (YYYY-MM-DD). */
  date?: string;
};

export type NewsItem = {
  slug: string;
  title: string;
  date: string;
  category: NewsCategory;
  image?: string;
  imageAlt?: string;
  images?: NewsImageEntry[];
  summary: string;
  details: string;
  excerpt: string;
  body: string;
  people: string[];
  projects: string[];
  publications: string[];
  tags: string[];
  externalLink?: string;
  relatedLinks?: NewsRelatedLink[];
  socialPosts?: NewsSocialPost[];
  featured: boolean;
  /** Set to false to omit this item from the combined News & Events timeline
   *  (e.g. a write-up that duplicates a dedicated Journal Club entry). */
  displayInTimeline?: boolean;
};

export const news: NewsItem[] = [
  {
    slug: "ibc-oxford-webinar-145-2026",
    title:
      "Dr. Simon J. Laplante Chairs the 145th IBC\u2013University of Oxford Surgery Webinar on Touch Surgery, AI and Gastrointestinal Surgery",
    date: "2026-12-08",
    category: "lab-update",
    image: "/news/ibc-oxford-webinar-145-2026.jpg",
    imageAlt:
      "Title card for the 145th IBC\u2013University of Oxford Surgery Webinar, Touch Surgery, AI and Gastrointestinal Surgery, chaired by Dr. Simon J. Laplante, with the program of three talks.",
    images: [
      {
        src: "/news/ibc-oxford-webinar-145-2026.jpg",
        alt: "Title card for the 145th IBC\u2013University of Oxford Surgery Webinar, Touch Surgery, AI and Gastrointestinal Surgery, chaired by Dr. Simon J. Laplante, with the program of three talks.",
        caption:
          "Dr. Simon J. Laplante chaired the 145th IBC\u2013University of Oxford Surgery Webinar, \u201cTouch Surgery, AI and Gastrointestinal Surgery.\u201d",
      },
    ],
    summary:
      "Dr. Simon J. Laplante chaired the 145th IBC\u2013University of Oxford Surgery Webinar, \u201cTouch Surgery, AI and Gastrointestinal Surgery,\u201d with talks on connected surgical intelligence, AI video review, and AI-assisted anatomy identification in cholecystectomy.",
    details:
      "The International Bariatric Club (IBC) webinar was streamed live on December 8, 2026, with moderators Prof. Luiz Alfredo d'Almeida and Dr. Aung Myint Oo. The full recording is available on YouTube.",
    excerpt:
      "Dr. Simon J. Laplante chaired the 145th IBC\u2013University of Oxford Surgery Webinar, \u201cTouch Surgery, AI and Gastrointestinal Surgery,\u201d streamed live on December 8, 2026.",
    body: `On December 8, 2026, Dr. Simon J. Laplante chaired the 145th IBC\u2013University of Oxford Surgery Webinar, "Touch Surgery, AI and Gastrointestinal Surgery," hosted by the International Bariatric Club (IBC) and streamed live to an international audience.

The session was moderated by Prof. Luiz Alfredo d'Almeida (America Medical City, Rio de Janeiro, and IRCAD Latin America) and Dr. Aung Myint Oo (Tan Tock Seng Hospital, Singapore), and its program looked at how artificial intelligence and connected technology are changing the operating room:

- "Beyond Robotics: From today's robotic ecosystem to the next generation of connected surgical intelligence," by Dr. Gabriel Diaz Del Gobbo (Althaia Foundation, Spain)
- "Learning From Every Operation: How AI Video Review Is Changing Surgical Practice," by Dr. Sunil Bhoyrul (Olde Del Mar Surgical and Scripps Health, California, USA)
- "Advancing Surgical Intelligence Through Responsible Collaboration: Clinical Proof of Concept for AI-Assisted Anatomical Identification in Cholecystectomy," by Ms. Aimee Bambury and Dr. Hrishiraj Sen (Digital Technologies, Medtronic)

These themes, from surgical video review to AI-assisted recognition of anatomy during cholecystectomy, sit close to the A-STAR Lab's own work on surgical computer vision, including [GoNoGoNet](/projects/gonogonet).

The full session is available to watch on [YouTube](https://www.youtube.com/live/IeFepmApbWI), and the program is listed on the [IBC website](https://www.ibcclub.org/event-info/145-th-ibc-oxford-university-webinar-1).`,
    people: ["simon-laplante"],
    projects: [],
    publications: [],
    tags: [
      "Webinar",
      "Oxford",
      "International Bariatric Club",
      "Session Chair",
      "Touch Surgery",
      "Surgical AI",
      "Surgical Video",
      "Gastrointestinal Surgery",
    ],
    externalLink: "https://www.youtube.com/live/IeFepmApbWI",
    relatedLinks: [
      { label: "Watch the recording", url: "https://www.youtube.com/live/IeFepmApbWI" },
      {
        label: "IBC event page",
        url: "https://www.ibcclub.org/event-info/145-th-ibc-oxford-university-webinar-1",
      },
    ],
    featured: false,
    // Shown via the Talks list on /events; omit from the news side of the timeline to avoid duplication.
    displayInTimeline: false,
  },

  {
    slug: "mayo-clinic-news-network-mosi-2026",
    title: "Mayo Clinic News Network Features MOSI, the Mayo Obesity Staging Index",
    date: "2026-12-07",
    category: "press",
    image: "/news/mayo-clinic-news-network-mosi-2026.jpg",
    imageAlt:
      "The Mayo Clinic News Network headline on MOSI, with Medscape, KTTC, KIMT, KAAL, and Newsy Today listed as additional coverage.",
    images: [
      {
        src: "/news/mayo-clinic-news-network-mosi-2026.jpg",
        alt: "The Mayo Clinic News Network headline on MOSI, with Medscape, KTTC, KIMT, KAAL, and Newsy Today listed as additional coverage.",
        caption:
          "Mayo Clinic News Network's story on MOSI, also covered by Medscape, KTTC, KIMT, KAAL, and Newsy Today.",
      },
    ],
    summary:
      "Mayo Clinic News Network reported on MOSI, the lab's staging system that rates obesity severity using more than BMI, following its publication in Obesity Surgery.",
    details:
      "MOSI combines BMI class, metabolic conditions, and organ involvement to assign one of four stages. Medscape, KTTC, KIMT, and KAAL also covered the story.",
    excerpt:
      "\u201cMayo Clinic develops obesity staging system to assess disease severity beyond BMI\u201d: Mayo Clinic News Network on MOSI, the Mayo Obesity Staging Index.",
    body: `On December 7, 2026, Mayo Clinic News Network published "Mayo Clinic develops obesity staging system to assess disease severity beyond BMI," a story on [MOSI](/projects/mosi), the Mayo Obesity Staging Index developed by the A-STAR Lab and colleagues in the Division of Metabolic and Abdominal Wall Reconstructive Surgery.

BMI alone says little about how much obesity is affecting a person's health. MOSI combines BMI class, the number of metabolic conditions a patient has, such as high blood pressure, abnormal blood sugar including type 2 diabetes, obstructive sleep apnea, and high cholesterol, and the extent of organ involvement to assign one of four stages.

The story describes the first evaluation of MOSI, the [study published in Obesity Surgery](/news/mosi-published-obesity-surgery-2026), which reviewed 3,192 adults who had their first bariatric surgery at Mayo Clinic between 2008 and 2023. Patients in higher stages were less likely to reach at least 20% total body weight loss at one year. Because that evaluation covers surgical patients, the team's longer-term goal is to study the framework across other obesity treatments, including medications and endoscopic therapies.

Local news also covered the story: KTTC with "[Mayo Clinic researchers develop obesity staging system that looks beyond BMI](https://www.kttc.com/2026/12/07/mayo-clinic-researchers-develop-obesity-staging-system-that-looks-beyond-bmi/)" and KIMT with "[Mayo Clinic creates new tool to measure obesity severity](https://www.kimt.com/news/mayo-clinic-creates-new-tool-to-measure-obesity-severity/article_a93f6bb5-6016-48a8-a928-01712c2fa545.html)," and KAAL with "[Mayo Clinic develops new system to track obesity](https://www.kaaltv.com/news/top-news/mayo-clinic-develops-new-system-to-track-obesity/)." The study also reached clinicians through [Medscape](https://www.medscape.com/viewarticle/beyond-bmi-new-index-sorts-weight-loss-response-surgery-2026a1001bpq), and was covered by [Newsy Today](https://www.newsy-today.com/mayo-clinic-researchers-develop-staging-index-to-predict-bariatric-surgery-success/). Mayo Clinic also shared the story on X, and it was posted on Instagram.`,
    people: ["abdulrahman-alomar", "reza-shahriarirad", "omar-ghanem", "simon-laplante"],
    projects: ["mosi"],
    publications: ["mosi-obesity-surgery-2026"],
    tags: ["Press", "Mayo Clinic News Network", "MOSI", "Obesity Staging", "Bariatric Surgery", "Metabolic Surgery"],
    relatedLinks: [
      {
        label: "Read on Mayo Clinic News Network",
        url: "https://newsnetwork.mayoclinic.org/discussion/mayo-clinic-develops-obesity-staging-system-to-assess-disease-severity-beyond-bmi/",
      },
      {
        label: "KTTC: Mayo Clinic researchers develop obesity staging system",
        url: "https://www.kttc.com/2026/12/07/mayo-clinic-researchers-develop-obesity-staging-system-that-looks-beyond-bmi/",
      },
      {
        label: "KIMT: Mayo Clinic creates new tool to measure obesity severity",
        url: "https://www.kimt.com/news/mayo-clinic-creates-new-tool-to-measure-obesity-severity/article_a93f6bb5-6016-48a8-a928-01712c2fa545.html",
      },
      {
        label: "KAAL: Mayo Clinic develops new system to track obesity",
        url: "https://www.kaaltv.com/news/top-news/mayo-clinic-develops-new-system-to-track-obesity/",
      },
      {
        label: "Medscape coverage",
        url: "https://www.medscape.com/viewarticle/beyond-bmi-new-index-sorts-weight-loss-response-surgery-2026a1001bpq",
      },
      {
        label: "Newsy Today coverage",
        url: "https://www.newsy-today.com/mayo-clinic-researchers-develop-staging-index-to-predict-bariatric-surgery-success/",
      },
      { label: "Read the paper", url: "https://link.springer.com/article/10.1007/s11695-026-09052-y" },
    ],
    socialPosts: [
      {
        platform: "x",
        url: "https://x.com/mayoclinic/status/2129984373248368834",
        author: "Mayo Clinic",
        handle: "mayoclinic",
        date: "2026-12-07",
      },
      {
        platform: "instagram",
        url: "https://www.instagram.com/p/Dgp6lPuDwtU/",
        date: "2026-12-07",
      },
      {
        platform: "linkedin",
        url: "https://lnkd.in/p/gnegUywW",
      },
    ],
    featured: false,
  },
  {
    slug: "mosi-published-obesity-surgery-2026",
    title: "MOSI Published in Obesity Surgery",
    date: "2026-11-21",
    category: "publication",
    image: "/news/mosi-obesity-surgery-2026.jpg",
    imageAlt:
      "Visual abstract of the MOSI study: three domains (BMI class, metabolic organ disease burden, systemic impairment) and optimal clinical response falling from 91.6% in Stage I to 58.5% in Stage IV.",
    images: [
      {
        src: "/news/mosi-obesity-surgery-2026.jpg",
        alt: "Visual abstract of the MOSI study: three domains (BMI class, metabolic organ disease burden, systemic impairment) and optimal clinical response falling from 91.6% in Stage I to 58.5% in Stage IV.",
        caption:
          "Visual abstract: in 3,192 patients, the share reaching at least 20% total weight loss at 12 months fell from 91.6% in Stage I to 87.4%, 80.3%, and 58.5% in Stages II to IV.",
      },
    ],
    summary:
      "\u201cThe Mayo Obesity Staging Index (MOSI): A Novel Staging Framework for Metabolic Surgery\u201d has been published in Obesity Surgery.",
    details:
      "In 3,192 bariatric surgery patients, MOSI separated candidates into four stages with meaningfully different weight-loss outcomes, offering a framework for severity-adjusted comparisons across treatments.",
    excerpt:
      "The A-STAR Lab's Mayo Obesity Staging Index (MOSI), a staging framework for metabolic surgery, has been published in Obesity Surgery.",
    body: `The A-STAR Lab's study "The Mayo Obesity Staging Index (MOSI): A Novel Staging Framework for Metabolic Surgery" was published online in Obesity Surgery on November 21, 2026. Dr. Abdulrahman Alomar is the first author and Dr. Simon J. Laplante the senior author, with Dr. Reza Shahriarirad, Dr. Omar M. Ghanem, and colleagues from the Division of Metabolic and Abdominal Wall Reconstructive Surgery and the Division of Endocrinology at Mayo Clinic.

Patients with obesity vary widely in metabolic burden and end-organ involvement, yet no widely adopted framework captures that complexity. [MOSI](/projects/mosi) stages bariatric surgery candidates across three domains: BMI class (M), metabolic organ disease burden (O), and systemic impairment (Si).

In a retrospective cohort of 3,192 adults who underwent primary sleeve gastrectomy, Roux-en-Y gastric bypass, or BPD-DS/SADI-S at Mayo Clinic between 2008 and 2023, the share of patients reaching an optimal clinical response, at least 20% total weight loss at 12 months, fell steadily with stage: 91.6% in Stage I, 87.4% in Stage II, 80.3% in Stage III, and 58.5% in Stage IV. Higher stage remained independently associated with lower odds of that response after adjusting for procedure, age, and sex.

The authors conclude that MOSI offers a clinically interpretable way to separate candidates into distinct severity groups, and a foundation for comparing outcomes across today's surgical, endoscopic, and medical treatments for obesity.

The publication follows MOSI's recognition this fall, including a Poster of Distinction at the [32nd Annual Balfour Surgery Research Symposium](/news/balfour-symposium-2026) and Best Oral Presentation at the [2026 Minnesota Surgical Society Annual Meeting](/news/minnesota-surgical-society-2026).`,
    people: ["abdulrahman-alomar", "reza-shahriarirad", "omar-ghanem", "simon-laplante"],
    projects: ["mosi"],
    publications: ["mosi-obesity-surgery-2026"],
    tags: ["Publication", "MOSI", "Obesity Surgery", "Bariatric Surgery", "Metabolic Surgery", "Obesity Staging"],
    externalLink: "https://link.springer.com/article/10.1007/s11695-026-09052-y",
    relatedLinks: [
      { label: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/43066824/" },
      {
        label: "Mayo Clinic News Network story",
        url: "https://newsnetwork.mayoclinic.org/discussion/mayo-clinic-develops-obesity-staging-system-to-assess-disease-severity-beyond-bmi/",
      },
      { label: "MOSI web tool", url: "https://sorrad.github.io/MOSI-System/" },
    ],
    featured: false,
  },
  {
    slug: "minnesota-surgical-society-2026",
    title:
      "Dr. Abdulrahman Alomar Wins Best Oral Presentation at the 2026 Minnesota Surgical Society Annual Meeting",
    date: "2026-10-23",
    category: "conference",
    image: "/news/mss-annual-meeting-2026.jpg",
    imageAlt:
      "Dr. Abdulrahman Alomar and Dr. Reza Shahriarirad on stage beside the Minnesota Surgical Society 2026 Annual Meeting podium.",
    images: [
      {
        src: "/news/mss-annual-meeting-2026.jpg",
        alt: "Dr. Abdulrahman Alomar and Dr. Reza Shahriarirad on stage beside the Minnesota Surgical Society 2026 Annual Meeting podium.",
        caption:
          "Dr. Abdulrahman Alomar and Dr. Reza Shahriarirad after their oral presentations at the Minnesota Surgical Society 2026 Annual Meeting.",
      },
      {
        src: "/news/mss-annual-meeting-2026-2.jpg",
        alt: "Dr. Abdulrahman Alomar at the podium presenting MOSI results, with a bar chart of serious adverse events by MOSI stage on screen.",
        caption:
          "Dr. Abdulrahman Alomar presents MOSI, the Mayo Obesity Staging Index, in the talk named Best Oral Presentation.",
      },
      {
        src: "/news/mss-annual-meeting-2026-3.jpg",
        alt: "Dr. Reza Shahriarirad at the podium, with the title slide of his talk on the Area Deprivation Index and bariatric surgery outcomes on screen.",
        caption:
          "Dr. Reza Shahriarirad presents his study of the Area Deprivation Index, social determinants of health, and weight loss after bariatric surgery.",
      },
    ],
    summary:
      "A-STAR Lab members gave two oral presentations at the 2026 Minnesota Surgical Society Annual Meeting, and Dr. Abdulrahman Alomar's talk on MOSI, the Mayo Obesity Staging Index, won Best Oral Presentation.",
    details:
      "Dr. Abdulrahman Alomar presented MOSI, a staging framework for metabolic surgery, and won Best Oral Presentation. Dr. Reza Shahriarirad presented a referral-center cohort study of the Area Deprivation Index, social determinants of health, and weight-loss outcomes after bariatric surgery.",
    excerpt:
      "Dr. Abdulrahman Alomar won Best Oral Presentation for his talk on MOSI, the Mayo Obesity Staging Index, one of two A-STAR Lab oral presentations at the 2026 Minnesota Surgical Society Annual Meeting.",
    body: `The Minnesota Surgical Society, a chapter of the American College of Surgeons, held its 2026 Annual Meeting on October 22–23 at the Hilton Rochester in Rochester, Minnesota. Two A-STAR Lab members gave oral presentations, and one was named Best Oral Presentation.

Dr. Abdulrahman Alomar presented "The Mayo Obesity Staging Index (MOSI): A Novel Staging Framework for Metabolic Surgery" and won the award for Best Oral Presentation. [MOSI](/projects/mosi) stages patients across BMI, comorbidities, and disease severity to support procedure selection and weight-loss targets in metabolic surgery.

Dr. Reza Shahriarirad presented "Area Deprivation Index, Social Determinants of Health, and Weight-Loss Outcomes After Bariatric Surgery: A Retrospective Referral-Center Cohort Study," which looks at how neighborhood deprivation and other social determinants of health relate to weight loss after bariatric surgery.

The award comes two weeks after MOSI was named a Poster of Distinction at the [32nd Annual Balfour Surgery Research Symposium](/news/balfour-symposium-2026).`,
    people: ["abdulrahman-alomar", "reza-shahriarirad"],
    projects: ["mosi"],
    publications: [],
    tags: [
      "Conference",
      "Oral Presentation",
      "Award",
      "Minnesota Surgical Society",
      "MOSI",
      "Bariatric Surgery",
      "Metabolic Surgery",
      "Social Determinants of Health",
    ],
    featured: false,
  },
  {
    slug: "new-york-times-gonogonet-2026",
    title: "GoNoGoNet Featured in The New York Times",
    date: "2026-10-07",
    category: "press",
    image: "/news/new-york-times-gonogonet-2026.jpg",
    imageAlt:
      "GoNoGoNet overlay on laparoscopic cholecystectomy video, with the safe Go zone shaded green and the No-Go zone shaded red.",
    images: [
      {
        src: "/news/new-york-times-gonogonet-2026.jpg",
        alt: "GoNoGoNet overlay on laparoscopic cholecystectomy video, with the safe Go zone shaded green and the No-Go zone shaded red.",
        caption:
          "GoNoGoNet's overlay during a laparoscopic cholecystectomy: green marks where it is safe to dissect (“Go”) and red marks where it is not (“No-Go”). Frame from the GoNoGoNet demo video.",
      },
    ],
    summary:
      "The New York Times featured GoNoGoNet in “Can Artificial Intelligence Learn the Art of Surgery?”, watching Dr. Amin Madani use its Go/No-Go overlay during a gallbladder removal at Toronto General Hospital.",
    details:
      "GoNoGoNet shades the laparoscopic view in green and red to show where it is and is not safe to cut during gallbladder removal, with the aim of preventing bile duct injuries. The Times described it as working “like a GPS for the operating table.”",
    excerpt:
      "In “Can Artificial Intelligence Learn the Art of Surgery?”, The New York Times went into the operating room at Toronto General Hospital, where Dr. Amin Madani uses GoNoGoNet to show surgeons where it is and is not safe to cut.",
    body: `On October 7, 2026, The New York Times published "Can Artificial Intelligence Learn the Art of Surgery?" by Vjosa Isai, a report on how Canadian surgeons and researchers are testing artificial intelligence in the operating room. At the center of the story is [GoNoGoNet](/projects/gonogonet).

The Times watched a laparoscopic gallbladder removal at Toronto General Hospital with [Dr. Amin Madani](/team/amin-madani), an endocrine and acute care surgeon who founded the Surgical Artificial Intelligence Research Academy (SARA) at the University Health Network. When the AI was switched on, the camera view filled with green and red zones showing where it was and was not safe to cut. The article describes GoNoGoNet as working "like a GPS for the operating table": it recognizes anatomical patterns and predicts the "no-go zones" where an incision could cause a major complication.

GoNoGoNet learns from laparoscopic surgery videos and was built to help surgeons avoid bile duct injuries during gallbladder removal. These injuries are rare, but the article notes they are the leading cause of malpractice lawsuits against general surgeons in Canada, the United States, and the United Kingdom. "All the work that I had done was like a perfect setup to train A.I. algorithms to think and behave like expert surgeons," Dr. Madani told the Times.

The Toronto surgeons said GoNoGoNet has been quite accurate. Dr. Madani uses it for guidance in about two gallbladder removals a month, as part of a clinical trial that requires consent from participants, and views with and without the overlay are always available to the surgeons. His colleague Dr. Timothy Jackson suggested the overlay may need a third color, a caution yellow for the zones that still call for human judgment: "there's a yellow zone there, and that's the art of surgery that can't sort of be calculated in zeros and ones yet in an A.I. model."

GoNoGoNet is also one of the A-STAR Lab's projects. [Dr. Simon J. Laplante](/team/simon-laplante) has worked with Dr. Madani on the model, including as first author of the 2023 Surgical Endoscopy study validating it for guidance during laparoscopic cholecystectomy, and the lab continues this work with its collaborators at SARA and the Surgical AI² Lab.`,
    people: ["amin-madani", "simon-laplante"],
    projects: ["gonogonet"],
    publications: [
      "gonogonet-validation-laparoscopic-cholecystectomy-2023",
      "gonogonet-high-risk-behaviors-cholecystectomy-2023",
    ],
    tags: [
      "Press",
      "The New York Times",
      "GoNoGoNet",
      "Computer Vision",
      "Laparoscopic Cholecystectomy",
      "Bile Duct Injury",
      "Surgical Safety",
    ],
    relatedLinks: [
      {
        label: "Read in The New York Times",
        url: "https://www.nytimes.com/2026/10/07/world/canada/surgery-artificial-intelligence-canada.html",
      },
    ],
    featured: false,
  },
  {
    slug: "balfour-symposium-2026",
    title:
      "A-STAR Lab Earns Two Posters of Distinction at the 32nd Annual Balfour Surgery Research Symposium",
    date: "2026-10-09",
    category: "conference",
    image: "/news/balfour-symposium-2026.jpg",
    imageAlt:
      "Dr. Abdulrahman Alomar and Dr. Reza Shahriarirad beside the MOSI poster, marked with a Poster of Distinction ribbon.",
    images: [
      {
        src: "/news/balfour-symposium-2026.jpg",
        alt: "Dr. Abdulrahman Alomar and Dr. Reza Shahriarirad beside the MOSI poster, marked with a Poster of Distinction ribbon.",
        caption:
          "Dr. Abdulrahman Alomar and Dr. Reza Shahriarirad with the MOSI poster, named a Poster of Distinction.",
      },
      {
        src: "/news/balfour-symposium-2026-2.jpg",
        alt: "Dr. Reza Shahriarirad beside the AI-ECG biological aging poster, marked with a Poster of Distinction ribbon.",
        caption:
          "Dr. Reza Shahriarirad with his Poster of Distinction on AI-ECG changes following bariatric surgery.",
      },
      {
        src: "/news/balfour-symposium-2026-3.jpg",
        alt: "Dr. Abdulrahman Alomar beside the lab's systematic review poster on computer vision in laparoscopic cholecystectomy.",
        caption:
          "Dr. Abdulrahman Alomar with the lab's systematic review of computer vision in laparoscopic cholecystectomy.",
      },
    ],
    summary:
      "A-STAR Lab presented five projects at the 32nd Annual Balfour Surgery Research Symposium, and two, on MOSI and on AI-ECG changes after bariatric surgery, were named Posters of Distinction.",
    details:
      "Dr. Abdulrahman Alomar presented MOSI, the Mayo Obesity Staging Index, and Dr. Reza Shahriarirad presented AI-ECG changes following bariatric surgery; both were named Posters of Distinction. The lab also presented work on plastic surgery after bariatric surgery, a CT-based computer vision system for abdominal wall reconstruction, and a systematic review of computer vision in laparoscopic cholecystectomy.",
    excerpt:
      "A-STAR Lab presented five projects at the 32nd Annual Balfour Surgery Research Symposium, with Dr. Abdulrahman Alomar's MOSI poster and Dr. Reza Shahriarirad's AI-ECG poster named Posters of Distinction.",
    body: `On October 9, 2026, the A-STAR Lab presented five projects at the 32nd Annual Balfour Surgery Research Symposium, and two of them were named Posters of Distinction.

Dr. Abdulrahman Alomar presented MOSI, the Mayo Obesity Staging Index, a staging framework for metabolic surgery. Dr. Reza Shahriarirad presented work on AI-ECG changes following bariatric surgery, using AI-derived ECG age as a measure of biological aging after surgery. Both were recognized as Posters of Distinction.

The lab also presented a five-year look at the use of plastic surgery after bariatric surgery, including its predictors and the weight-loss thresholds involved; an AI-based computer vision system that uses CT imaging to support surgical decision-making in abdominal wall reconstruction; and a systematic review asking whether computer vision is ready for laparoscopic cholecystectomy.

Together, the five projects reflect the lab's work across the surgical journey, from planning and patient selection to intraoperative guidance, recovery, and long-term outcomes.`,
    people: ["abdulrahman-alomar", "reza-shahriarirad"],
    projects: ["mosi"],
    publications: [],
    tags: [
      "Conference",
      "Poster",
      "Award",
      "Balfour Symposium",
      "MOSI",
      "AI-ECG",
      "Bariatric Surgery",
      "Abdominal Wall Reconstruction",
      "Computer Vision",
      "Laparoscopic Cholecystectomy",
      "Systematic Review",
    ],
    socialPosts: [
      {
        platform: "x",
        url: "https://x.com/SimonLaplante/status/2108681318901199258",
        author: "Dr. Simon J. Laplante",
        handle: "SimonLaplante",
        date: "2026-10-09",
      },
    ],
    featured: false,
  },
  {
    slug: "acs-clinical-congress-2026",
    title: "A-STAR Lab Teaches Hands-On Computer Vision at the ACS Clinical Congress 2026",
    date: "2026-09-27",
    category: "conference",
    image: "/news/acs-clinical-congress-2026.jpg",
    imageAlt:
      "Dr. Simon J. Laplante presenting a slide titled What AI sees in surgical video at the ACS Clinical Congress.",
    images: [
      {
        src: "/news/acs-clinical-congress-2026.jpg",
        alt: "Dr. Simon J. Laplante presenting a slide titled What AI sees in surgical video at the ACS Clinical Congress.",
        caption:
          "Dr. Simon J. Laplante presenting \u201cWhat AI sees in surgical video\u201d during the course\u2019s introductory talks.",
      },
      {
        src: "/news/acs-clinical-congress-2026-2.jpg",
        alt: "Course faculty from the hands-on AI course at the ACS Clinical Congress.",
        caption:
          "Course faculty, among them Santosh Iyer (Moonshot AI), Chloe Nobuhara (Stanford University), Dr. Marc L. Melcher, Dr. Filippo Filicori, and A-STAR\u2019s Dr. Simon J. Laplante, Dr. Abdulrahman Alomar, and Dr. Reza Shahriarirad.",
      },
    ],
    summary:
      "A-STAR Lab members joined faculty from Moonshot AI and Stanford University to lead the computer vision session of the ACS hands-on AI course for clinicians and surgeons in Washington, DC.",
    details:
      "The course ran as an afternoon session in which participants built and trained their own AI tools rather than only hearing about them. The computer vision session had teams annotate laparoscopic cholecystectomy frames, then trained a model on each team's labels and compared the results side by side.",
    excerpt:
      "A-STAR Lab members led the computer vision session of the ACS hands-on AI course, where participants annotated laparoscopic cholecystectomy frames and trained models on their own labels.",
    body: `The A-STAR Lab contributed to "AI Skills: What Can I Do Now and What's Coming in the Future?" at the 2026 American College of Surgeons Clinical Congress in Washington, DC, an afternoon course in which participants built and trained their own AI tools rather than only hearing about them.

Dr. Simon J. Laplante opened the course's introductory talks with "What AI sees in surgical video," covering what AI can read from surgical video and how that supports intraoperative understanding.

Later in the afternoon, Dr. Laplante led the computer vision session alongside a faculty team of Santosh Iyer (Moonshot AI), Chloe Nobuhara (Stanford University), Dr. Abdulrahman Alomar, and Dr. Reza Shahriarirad. Participants learned what computer vision is and how surgical AI models are trained, then annotated laparoscopic cholecystectomy frames themselves, labeling anatomy and instruments in teams.

Each team's annotations were used to train a model during the course. At the end of the afternoon the resulting models were shown side by side, giving participants a direct look at how the quality of their own labels shaped what the AI learned to see.`,
    people: ["simon-laplante", "abdulrahman-alomar", "reza-shahriarirad"],
    projects: [],
    publications: [],
    tags: [
      "Conference",
      "ACS Clinical Congress",
      "Course",
      "Computer Vision",
      "Surgical Education",
      "Annotation",
    ],
    featured: false,
  },
  {
    slug: "research-fellows-awards-2026",
    title: "A-STAR Lab Members Honored at the Mayo Research Fellows' Association Awards",
    date: "2026-09-18",
    category: "award",
    image: "/news/research-fellows-awards-2026.jpg",
    imageAlt:
      "Dr. Abdulrahman Alomar and Dr. Reza Shahriarirad holding their Mayo Research Fellows' Association award certificates.",
    images: [
      {
        src: "/news/research-fellows-awards-2026.jpg",
        alt: "Dr. Abdulrahman Alomar and Dr. Reza Shahriarirad holding their Mayo Research Fellows' Association award certificates.",
        caption: "Dr. Abdulrahman Alomar and Dr. Reza Shahriarirad with their award certificates.",
      },
      {
        src: "/news/research-fellows-awards-2026-2.jpg",
        alt: "Five people on stage at the Mayo Research Fellows' Association awards, two holding award trophies.",
        caption:
          "From left: Drs. Farzad Pourghazi, Reza Shahriarirad, Abdulrahman Alomar, Parvin Kalhor, and Asad Maqbool.",
      },
    ],
    summary:
      "Dr. Abdulrahman Alomar received the Excellence in AI, Data Science, and Computational Biology Award, and the Bariatric Surgery and Aging Team received the Team Collaboration Award.",
    details:
      "The Excellence in AI, Data Science, and Computational Biology Award recognized work applying computer vision to computed tomography for hernia evaluation and surgical planning. The Team Collaboration Award recognized the Bariatric Surgery and Aging Team for the AI-ECG bariatric surgery project, a cross-disciplinary collaboration with Cardiology.",
    excerpt:
      "A-STAR Lab members were recognized at the Mayo Research Fellows' Association awards, with honors for computer vision applied to hernia surgical planning and for the AI-ECG bariatric surgery collaboration with Cardiology.",
    body: `A-STAR Lab members were recognized at the Mayo Research Fellows' Association awards.

Dr. Abdulrahman Alomar received the Excellence in AI, Data Science, and Computational Biology Award for work applying computer vision to computed tomography for hernia evaluation and surgical planning.

The Bariatric Surgery and Aging Team received the Team Collaboration Award for the AI-ECG bariatric surgery project, a cross-disciplinary collaboration with Cardiology. Dr. Reza Shahriarirad and Dr. Abdulrahman Alomar were among the recipients.

Both awards reflect the lab's emphasis on pairing clinical questions with rigorous computational methods, and on building the cross-disciplinary partnerships that translational surgical AI depends on.`,
    people: ["abdulrahman-alomar", "reza-shahriarirad"],
    projects: [],
    publications: [],
    tags: [
      "Award",
      "Computer Vision",
      "Hernia Surgery",
      "Surgical Planning",
      "AI-ECG",
      "Bariatric Surgery",
      "Cardiology",
      "Mayo Clinic",
    ],
    socialPosts: [
      {
        platform: "x",
        url: "https://x.com/SimonLaplante/status/2101860062754963960",
        author: "Dr. Simon J. Laplante",
        handle: "SimonLaplante",
        date: "2026-09-20",
      },
    ],
    featured: false,
  },
  {
    slug: "surgery-family-day-2026",
    title: "A-STAR Lab Volunteers at Mayo Clinic Surgery Family Day",
    date: "2026-08-22",
    category: "lab-update",
    image: "/news/surgery-family-day-2026.jpg",
    imageAlt:
      "Two participants working through laparoscopic tasks on box trainers at Surgery Family Day.",
    images: [
      {
        src: "/news/surgery-family-day-2026.jpg",
        alt: "Two participants working through laparoscopic tasks on box trainers at Surgery Family Day.",
        caption:
          "Visitors trying basic laparoscopic tasks on the box trainers at the hands-on skills station.",
      },
      {
        src: "/news/surgery-family-day-2026-2.jpg",
        alt: "Dr. Simon J. Laplante and Dr. Abdulrahman Alomar demonstrating laparoscopic instruments to a visitor.",
        caption:
          "Dr. Simon J. Laplante and Dr. Abdulrahman Alomar walking a visitor through the instruments and the view from the laparoscope.",
      },
    ],
    summary:
      "Dr. Simon J. Laplante and Dr. Abdulrahman Alomar led a hands-on laparoscopic skills station at Mayo Clinic's Surgery Family Day.",
    details:
      "Surgery Family Day welcomes staff and their families into the simulation center to learn more about the surgical discipline and the people behind it. The A-STAR station let visitors pick up the instruments, work through basic tasks on the trainers, and get a feel for the precision and coordination surgery demands.",
    excerpt:
      "Dr. Simon J. Laplante and Dr. Abdulrahman Alomar volunteered at Mayo Clinic's Surgery Family Day, leading a hands-on laparoscopic skills station that drew a steady stream of visitors into the simulation center.",
    body: `Dr. Simon J. Laplante and Dr. Abdulrahman Alomar of the A-STAR Lab volunteered at Mayo Clinic's Surgery Family Day, an event that welcomes staff and their families into the simulation center to learn more about the surgical discipline and the people behind it.

The two led a hands-on laparoscopic skills station, where families and members of the wider healthcare team could pick up the instruments, work through basic tasks on the trainers, and get a feel for the precision and coordination surgery demands.

For many visitors it was a first look at what happens behind the OR doors, and the station drew a steady stream of curious participants throughout the day.

Events like this are a small but meaningful way of connecting the lab's work back to the community it serves.`,
    people: ["simon-laplante", "abdulrahman-alomar"],
    projects: [],
    publications: [],
    tags: [
      "Lab News",
      "Outreach",
      "Surgical Education",
      "Simulation",
      "Laparoscopy",
      "Mayo Clinic",
    ],
    featured: false,
  },
  {
    slug: "laplante-asmbs-ai-webinar-2025",
    title: "Dr. Simon J. Laplante Featured in ASMBS Webinar on AI in Surgery",
    date: "2025-01-24",
    category: "lab-update",
    image: "/news/laplante-asmbs-ai-webinar-2025.jpg",
    imageAlt:
      "Title card for the ASMBS Bariatric Happy Hour webinar on AI in surgery, featuring Dr. Simon J. Laplante as guest panelist.",
    images: [
      {
        src: "/news/laplante-asmbs-ai-webinar-2025.jpg",
        alt: "Title card for the ASMBS Bariatric Happy Hour webinar on AI in surgery, featuring Dr. Simon J. Laplante as guest panelist.",
        caption:
          "Dr. Simon J. Laplante joined the ASMBS Bariatric Happy Hour as a guest panelist on AI in surgery.",
      },
    ],
    summary:
      "Dr. Simon J. Laplante appeared as a guest panelist in an ASMBS Bariatric Happy Hour webinar on AI in surgery.",
    details:
      "The recorded session focused on how artificial intelligence may contribute to smarter, safer, and faster surgical procedures.",
    excerpt:
      "Dr. Simon J. Laplante appeared as a guest panelist in an ASMBS Bariatric Happy Hour session on AI for smarter, safer, and faster surgical procedures.",
    body: `On January 24, 2025, Dr. Simon J. Laplante appeared as a guest panelist in the ASMBS Bariatric Happy Hour session titled "Bariatric Happy Hour! The Future of Surgery: Harnessing AI for Smarter, Safer, and Faster Procedures."

The recorded session runs 01:02:06 and focuses on artificial intelligence in surgery, including how AI may contribute to smarter, safer, and faster surgical procedures.`,
    people: ["simon-laplante"],
    projects: [],
    publications: [],
    tags: ["Talk", "Webinar", "Bariatric Surgery", "Surgical AI", "Education"],
    externalLink:
      "https://asmbs.org/videos/bariatric-happy-hour-the-future-of-surgery-harnessing-ai-for-smarter-safer-and-faster-procedures/",
    relatedLinks: [
      {
        label: "ASMBS recording",
        url: "https://asmbs.org/videos/bariatric-happy-hour-the-future-of-surgery-harnessing-ai-for-smarter-safer-and-faster-procedures/",
      },
      {
        label: "YouTube video",
        url: "https://www.youtube.com/watch?v=4quVILuHnnw",
      },
    ],
    featured: false,
    // Shown via the Talks list on /events; omit from the news side of the timeline to avoid duplication.
    displayInTimeline: false,
  },
  {
    slug: "balfour-symposium-2025",
    title: "A-STAR Lab Presents at the 31st Annual Balfour Surgery Research Symposium",
    date: "2025-10-10",
    category: "conference",
    image: "/news/balfour-symposium-2025.jpg",
    imageAlt: "A-STAR Lab poster presentation at Balfour Symposium",
    summary:
      "A-STAR Lab presented an abstract poster at the 31st Annual Balfour Surgery Research Symposium.",
    details:
      'The poster, titled "Development of a Computer Vision Deep Learning Model to Predict Optimal Surgical Management in Abdominal Wall Reconstruction," highlighted computer vision and deep learning work for surgical decision support.',
    excerpt:
      'A-STAR Lab presented an abstract poster titled "Development of a Computer Vision Deep Learning Model to Predict Optimal Surgical Management in Abdominal Wall Reconstruction" at the 31st Annual Balfour Surgery Research Symposium.',
    body: `On October 10, 2025, the A-STAR Lab presented an abstract poster at the 31st Annual Balfour Surgery Research Symposium.

The poster, titled "Development of a Computer Vision Deep Learning Model to Predict Optimal Surgical Management in Abdominal Wall Reconstruction," highlighted ongoing work focused on applying computer vision and deep learning to support surgical decision-making in complex abdominal wall reconstruction.

The presentation reflects the A-STAR Lab's continued commitment to developing innovative AI-driven tools that can enhance operative planning and improve patient-centered surgical care.`,
    people: [],
    projects: [],
    publications: [],
    tags: ["Conference", "Poster", "Computer Vision", "Surgical AI"],
    featured: false,
  },
  {
    slug: "madani-visit-2025",
    title: "A-STAR Lab Welcomes Dr. Amin Madani to Mayo Clinic",
    date: "2025-11-10",
    category: "lab-update",
    image: "/news/madani-visit-2025.jpg",
    imageAlt: "Dr. Amin Madani delivering a lecture at Mayo Clinic",
    images: [
      {
        src: "/news/madani-visit-2025.jpg",
        alt: "Dr. Amin Madani delivering a lecture at Mayo Clinic",
        caption: "Dr. Amin Madani visiting Mayo Clinic for a Department of Surgery lecture",
      },
      {
        src: "/news/madani-visit-2025-2.jpg",
        alt: "A-STAR Lab team members with Dr. Amin Madani during his Mayo Clinic visit",
        caption: "A-STAR Lab team members with Dr. Madani during his Mayo Clinic visit",
      },
    ],
    summary:
      "Dr. Amin Madani visited Mayo Clinic and delivered a Department of Surgery lecture on AI in surgery.",
    details:
      "His visit reflected growing collaboration between Mayo Clinic and UHN Toronto around surgical AI research, education, and performance improvement.",
    excerpt:
      "Dr. Amin Madani, founder of the Surgical Artificial Intelligence Research Academy (SARA) at UHN Toronto, visited Mayo Clinic and delivered a Department of Surgery lecture on AI in surgery.",
    body: `On November 10, 2025, Dr. Amin Madani, founder of the Surgical Artificial Intelligence Research Academy (SARA) at the University Health Network (UHN) in Toronto and a collaborator of the A-STAR Lab, visited Mayo Clinic.

During his visit, Dr. Madani delivered a Department of Surgery lecture titled "Artificial Intelligence for Augmentation of Surgical Performance: Promises, Perils, and Realistic Expectations." His talk explored the evolving role of artificial intelligence in surgery, highlighting both the opportunities and challenges of integrating AI tools into surgical practice, education, and performance improvement.

Dr. Madani's visit reflected the growing collaboration between Mayo Clinic and UHN in advancing surgical AI research and innovation.`,
    people: ["amin-madani"],
    projects: [],
    publications: [],
    tags: ["Lab News", "Lecture", "Surgical AI", "Collaboration"],
    featured: false,
  },
  {
    slug: "sages-2026",
    title: "A-STAR Lab Attends the 2026 SAGES Annual Meeting",
    date: "2026-03-27",
    category: "conference",
    image: "/news/sages-2026.jpg",
    imageAlt: "A-STAR Lab members at SAGES 2026 in Tampa",
    summary:
      "Dr. Simon J. Laplante and Dr. Abdulrahman Alomar represented A-STAR Lab at the 2026 SAGES Annual Meeting.",
    details:
      "The meeting provided opportunities to engage with minimally invasive surgery leaders, explore surgical technology, and connect with colleagues advancing AI-enabled surgical care.",
    excerpt:
      "Dr. Simon J. Laplante and Dr. Abdulrahman Alomar represented the A-STAR Lab at the 2026 SAGES Annual Meeting in Tampa, Florida (March 24-27, 2026).",
    body: `From March 24-27, 2026, members of the A-STAR Lab attended the annual conference of the Society of American Gastrointestinal and Endoscopic Surgeons (SAGES), held in Tampa, Florida.

Dr. Simon J. Laplante, founder of the A-STAR Lab, and Dr. Abdulrahman Alomar, research fellow in the A-STAR Lab, represented the team at the meeting. Their attendance provided an opportunity to engage with leaders in minimally invasive surgery, explore emerging innovations in surgical technology, and connect with colleagues advancing the future of surgical care.

The A-STAR Lab's participation reflects its continued commitment to collaboration, innovation, and the integration of artificial intelligence into surgical practice.`,
    people: ["simon-laplante", "abdulrahman-alomar"],
    projects: [],
    publications: [],
    tags: ["Conference", "SAGES", "Surgical AI", "Bariatric Surgery"],
    featured: false,
  },
  {
    slug: "astar-ai-summit-2026",
    title: "A-STAR Team Attends the 2026 AI Research Summit",
    date: "2026-06-04",
    category: "conference",
    image: "/news/aisummit2026-1.jpg",
    imageAlt: "A-STAR team members attending the 2026 AI Research Summit.",
    images: [
      {
        src: "/news/aisummit2026-1.jpg",
        alt: "A-STAR team members attending the 2026 AI Research Summit.",
        caption: "A-STAR team at the 2026 AI Research Summit.",
      },
      {
        src: "/news/aisummit2026-2.jpg",
        alt: "Poster presentation at the 2026 AI Research Summit.",
        caption:
          "Research posters presented during the AI Summit, including work on AI-derived biological age following bariatric surgery.",
      },
    ],
    summary:
      "The A-STAR team attended the 2026 AI Research Summit, where Dr. Reza Shahriarirad presented three posters.",
    details:
      "One poster evaluated improvement in biological age following bariatric surgery using AI-derived biomarkers. The presentations reflect A-STAR's broader work applying artificial intelligence to surgical outcomes, physiologic recovery, patient-centered questions, and responsible validation.",
    excerpt:
      "The A-STAR team attended the 2026 AI Research Summit, where Dr. Reza Shahriarirad presented three posters, including work evaluating biological age improvement following bariatric surgery.",
    body: `The A-STAR team attended the 2026 AI Research Summit to share ongoing work at the intersection of artificial intelligence, surgical outcomes, and translational clinical research.

Dr. Reza Shahriarirad presented three posters during the meeting, including a study evaluating improvement in biological age following bariatric surgery using AI-derived biomarkers.

The presentations reflect A-STAR's broader effort to apply artificial intelligence to clinically meaningful questions in surgery, spanning risk modeling, physiologic recovery, patient-centered outcomes, and responsible validation.`,
    people: ["reza-shahriarirad"],
    projects: [],
    publications: [],
    tags: [
      "Conference",
      "AI Summit",
      "Bariatric Surgery",
      "Biological Age",
      "Research Presentation",
      "Poster",
      "A-STAR",
    ],
    featured: true,
  },
  {
    slug: "asmbs-2026",
    title: "A-STAR Lab Represents Mayo Clinic at the 2026 ASMBS Annual Meeting",
    date: "2026-05-07",
    category: "conference",
    image: "/news/asmbs-2026.jpg",
    imageAlt: "Dr. Laplante presenting at ASMBS 2026 in San Antonio",
    images: [
      {
        src: "/news/asmbs-2026.jpg",
        alt: "Dr. Laplante presenting at ASMBS 2026 in San Antonio",
        caption: "A-STAR Lab representation at the 2026 ASMBS Annual Meeting",
      },
      {
        src: "/news/asmbs-poster1-2026.jpg",
        alt: "MOSI abstract poster presented by the A-STAR Lab at the 2026 ASMBS Annual Meeting",
        caption:
          "MOSI abstract poster: Mayo Obesity Staging Index, a novel obesity classification system",
      },
    ],
    summary:
      "A-STAR Lab represented Mayo Clinic at the 2026 ASMBS Annual Meeting in San Antonio.",
    details:
      "Dr. Simon J. Laplante delivered invited education on quantum computing and intelligent surgical robotics, moderated innovation sessions, and the lab presented MOSI abstract work in bariatric surgery.",
    excerpt:
      'Dr. Simon J. Laplante delivered an invited talk on "Quantum Computing: Solving Complex Surgical Data Challenges" and the A-STAR Lab presented the MOSI abstract poster at the 2026 ASMBS Annual Meeting in San Antonio, Texas.',
    body: `From May 4-7, 2026, Dr. Simon J. Laplante and Dr. Abdulrahman Alomar represented the A-STAR Lab at the annual American Society for Metabolic and Bariatric Surgery (ASMBS) conference, held this year in San Antonio, Texas.

During the meeting, Dr. Laplante delivered an invited talk titled "Quantum Computing: Solving Complex Surgical Data Challenges" as part of the session "No Longer The Future: AI, Digital Surgery, Machine Learning and Quantum Computing in Today's OR." He also served as moderator for the Innovation Without Borders session, contributing to discussions on emerging technologies and their role in the future of surgery.

The A-STAR Lab also presented an abstract poster titled "[Mayo Obesity Staging Index: A Novel Obesity Classification System](https://www.soard.org/article/S1550-7289(26)00376-X/fulltext)," highlighting ongoing work to develop a clinically meaningful framework for obesity classification and surgical decision-making.

The lab's participation at ASMBS reflects its growing role in advancing innovation at the intersection of bariatric surgery, artificial intelligence, and emerging computational technologies.`,
    people: ["simon-laplante", "abdulrahman-alomar"],
    projects: ["mosi"],
    publications: ["mosi-novel-classification-2026"],
    tags: ["Conference", "Talk", "Poster", "Bariatric Surgery", "MOSI", "Surgical AI"],
    relatedLinks: [
      {
        label: "Published abstract - SOARD",
        url: "https://www.soard.org/article/S1550-7289(26)00376-X/fulltext",
      },
    ],
    featured: false,
  },
];

export const allNews = [...news].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);

export const featuredNews = allNews.find((n) => n.featured) ?? allNews[0];

export function getNewsImages(item: NewsItem): NewsImageEntry[] {
  if (item.images?.length) return item.images;
  if (item.image) {
    return [{ src: item.image, alt: item.imageAlt ?? item.title }];
  }
  return [];
}

export function getNewsPrimaryImage(item: NewsItem): NewsImageEntry | undefined {
  return getNewsImages(item)[0];
}

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return allNews.find((item) => item.slug === slug);
}

export function getRelatedNews(item: NewsItem, limit = 3): NewsItem[] {
  return allNews
    .filter((candidate) => candidate.slug !== item.slug)
    .map((candidate) => {
      const peopleMatches = candidate.people.filter((slug) => item.people.includes(slug)).length;
      const projectMatches = candidate.projects.filter((slug) =>
        item.projects.includes(slug),
      ).length;
      const publicationMatches = candidate.publications.filter((slug) =>
        item.publications.includes(slug),
      ).length;
      const tagMatches = candidate.tags.filter((tag) => item.tags.includes(tag)).length;
      const categoryMatch = candidate.category === item.category ? 1 : 0;

      return {
        item: candidate,
        score:
          peopleMatches * 3 +
          projectMatches * 3 +
          publicationMatches * 2 +
          tagMatches +
          categoryMatch,
      };
    })
    .sort(
      (a, b) =>
        b.score - a.score || new Date(b.item.date).getTime() - new Date(a.item.date).getTime(),
    )
    .slice(0, limit)
    .map(({ item }) => item);
}

export function getNewsByPerson(slug: string): NewsItem[] {
  return allNews.filter((n) => n.people.includes(slug));
}

export function getNewsByProject(slug: string): NewsItem[] {
  return allNews.filter((n) => n.projects.includes(slug));
}

export function getNewsByPublication(slug: string): NewsItem[] {
  return allNews.filter((n) => n.publications.includes(slug));
}

export function hasRecentNews(daysWindow = 14): boolean {
  const now = Date.now();
  const windowMs = daysWindow * 24 * 60 * 60 * 1000;
  return allNews.some((item) => {
    const itemDate = new Date(item.date).getTime();
    return now - itemDate <= windowMs;
  });
}

export const CATEGORY_LABELS: Record<NewsCategory, string> = {
  conference: "Conference / Summit",
  publication: "Publication",
  award: "Award",
  press: "Press",
  "lab-update": "Lab News",
  newsletter: "Newsletter",
};

export const CATEGORY_COLORS: Record<NewsCategory, string> = {
  conference: "border-[#64B5F6]/40 bg-[#64B5F6]/10 text-[#64B5F6]",
  publication: "border-blue-300/40 bg-blue-300/10 text-blue-300",
  award: "border-yellow-400/40 bg-yellow-400/10 text-yellow-300",
  press: "border-purple-400/40 bg-purple-400/10 text-purple-300",
  "lab-update": "border-violet-300/40 bg-violet-300/10 text-violet-300",
  newsletter: "border-white/20 bg-white/[0.05] text-white/70",
};
