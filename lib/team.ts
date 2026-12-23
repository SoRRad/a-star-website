export type TeamRole =
  | "Principal Investigator"
  | "AI Lead"
  | "Research Fellow"
  | "Fellow"
  | "Resident"
  | "Engineer"
  | "Collaborator"
  | "Alumni";

export type TeamMember = {
  slug: string;
  name: string;
  role: TeamRole;
  affiliation: string;
  bio: string;
  photo: string;
  initials: string;
  links: {
    profile?: string;
    email?: string;
    github?: string;
    linkedin?: string;
    twitter?: string;
    scholar?: string;
    cv?: string;
    pubmed?: string;
    orcid?: string;
  };
  researchFocus?: string[];
  featured?: boolean;
  order: number;
  isOpenPosition?: boolean;
  openPositionUrl?: string;
};

export const team: TeamMember[] = [
  {
    slug: "simon-laplante",
    name: "Simon J. Laplante, M.D.",
    role: "Principal Investigator",
    affiliation: "Mayo Clinic",
    bio: "Simon J. Laplante, M.D., is a board-certified surgeon in the Division of Metabolic and Abdominal Wall Reconstructive Surgery at Mayo Clinic in Rochester, Minnesota. His work focuses on translating surgical artificial intelligence, computer vision, simulation, and augmented reality into practical tools that improve surgical safety, guidance, coaching, education, and quality improvement. With advanced training in minimally invasive, bariatric, gastrointestinal, and abdominal wall reconstructive surgery, Dr. Laplante combines clinical expertise with rigorous validation of AI systems for real-world surgical decision support and performance assessment.",
    photo: "/team/simon-laplante.jpg",
    initials: "S.L.",
    links: {
      profile: "https://www.mayoclinic.org/biographies/laplante-simon-j-m-d/bio-20573005",
      twitter: "https://x.com/SimonLaplante",
    },
    researchFocus: [
      "Surgical AI & computer vision",
      "Bariatric surgery decision support",
      "Clinical translation & external validation",
      "Surgical video assessment & coaching",
      "Quantum computing in surgery",
    ],
    featured: true,
    order: 1,
  },
  {
    slug: "hojjat-salehinejad",
    name: "Hojjat Salehinejad, Ph.D.",
    role: "AI Lead",
    affiliation: "Mayo Clinic",
    bio: "Leads the AI and machine learning research at A-STAR. Dr. Salehinejad is an Associate Professor of Health Care Systems Engineering at Mayo Clinic. His research focuses on practical, trustworthy AI for healthcare, especially systems that remain reliable in real-world settings and support clinical decision-making under uncertainty. He earned his PhD from the University of Toronto, where he also completed a postdoctoral fellowship in machine learning. He founded and leads the IEEE AI in Healthcare Task Force and serves as an associate editor for leading IEEE journals.",
    photo: "/team/hojjat-salehinejad.jpg",
    initials: "H.S.",
    links: {
      profile: "https://www.mayo.edu/research/faculty/salehinejad-hojjat-ph-d/bio-20547448"
    },
    researchFocus: [
      "Surgical computer vision",
      "Deep learning for medical imaging",
      "Generative models in surgery",
    ],
    featured: true,
    order: 2,
  },
  {
    slug: "reza-shahriarirad",
    name: "Reza Shahriarirad, M.D.",
    role: "Research Fellow",
    affiliation: "Mayo Clinic",
    bio: "Reza Shahriarirad is a physician-researcher and Research Fellow in Surgical Innovation in the Department of Surgery at Mayo Clinic in Rochester, Minnesota. His work sits at the intersection of surgery, data science, and emerging technology, with a focus on how artificial intelligence, computer vision, and wearable sensing can advance surgical decision-making, intraoperative precision, and patient-centered care. He has authored more than 190 peer-reviewed publications spanning surgical innovation, minimally invasive and reconstructive surgery, surgical AI and predictive modeling, and infectious disease. His work also includes two issued patents and recognition among the World’s Top 2% Scientists by Stanford/Elsevier. He has completed 149 peer reviews across more than 60 international journals and serves as Guest Editor for PLOS ONE and Associate Editor for Shiraz E-Medical Journal. He is also the developer of the A-STAR platform and SIRIS, and co-developer of MOSI.",
    photo: "/team/reza-shahriarirad.jpg",
    initials: "R.S.",
    links: {
      email: "mailto:Shahriarirad.reza@mayo.edu",
      github: "https://github.com/SoRRad",
      linkedin: "https://www.linkedin.com/in/reza-shahriarirad/",
      scholar: "https://scholar.google.com/citations?user=mOE1KmEAAAAJ&hl=en",
      cv: "https://sorrad.github.io/RezaShahriarirad_CV/",
      pubmed: "https://www.ncbi.nlm.nih.gov/myncbi/reza.shahriari.1/bibliography/public/",
      orcid: "https://orcid.org/0000-0001-5454-495X",
    },
    researchFocus: [
      "Surgical AI & computer vision",
      "Surgical Innovation",
      "Outcome Research",
      "Large Language Models",
      "Minimally Invasive Surgery",
    ],
    featured: true,
    order: 3,
  },
  {
    slug: "abdulrahman-alomar",
    name: "Abdulrahman Alomar, M.D.",
    role: "Research Fellow",
    affiliation: "Mayo Clinic",
    bio: "Abdulrahman Alomar is a Research Fellow in the Division of Metabolic and Abdominal Wall Reconstructive Surgery at Mayo Clinic and the A-STAR Surgical AI Lab. He graduated with First Honors from the Royal College of Surgeons in Ireland – Bahrain, where he ranked among the top of his class. His research focuses on artificial intelligence in surgery, computer vision, robotic surgery, surgical education, and outcomes research. He co-leads the Mayo Obesity Staging Index project, with a broader interest in advancing AI-driven clinical decision support and surgical innovation. Outside of work, Abdulrahman enjoys visiting aquariums in every city he travels to; his favorite so far is SeaWorld Abu Dhabi.",
    photo: "/team/abdulrahman-alomar.jpg",
    initials: "A.A.",
    links: {
      linkedin: "https://www.linkedin.com/in/abdulrahman-alomar-aba47a233/",
    },
    researchFocus: [
      "Metabolic and bariatric surgery",
      "Abdominal wall reconstruction",
      "Surgical AI in complex abdominal surgery",
    ],
    featured: true,
    order: 4,
  },
  {
    slug: "intekhab-hossain",
    name: "Intekhab Hossain",
    role: "Alumni",
    affiliation: "University of Toronto",
    bio: "Dr. Intekhab Hossain is an A-STAR Lab alumnus. He is a Minimally Invasive and Bariatric Surgery fellow and is completing his Master of Science in Health Systems Leadership and Innovation, both through the University of Toronto. He completed his General Surgery Residency at Memorial University. His research interests include bariatric surgery, endobariatrics, artificial intelligence and quality improvement in surgery.",
    photo: "/team/intekhab-hossain.jpg",
    initials: "I.H.",
    links: {},
    researchFocus: [
      "Minimally Invasive Surgery",
      "Bariatric Surgery",
    ],
    featured: true,
    order: 5,
  },
  {
    slug: "omar-ghanem",
    name: "Omar M. Ghanem, M.D.",
    role: "Collaborator",
    affiliation: "Mayo Clinic · MARS",
    bio: "Omar M. Ghanem, M.D., is a metabolic surgeon and Chair of the Division of Metabolic and Abdominal Wall Reconstructive Surgery Division at Mayo Clinic in Rochester, Minnesota. He has authored numerous journal articles, book chapters, abstracts, and other written publications. In addition to his clinical and research activities, Dr. Ghanem is the associate program director of the Mayo Clinic Minimally Invasive Surgery fellowship program. He is the associate editor of the Surgery for Obesity and Related Diseases Journal (SOARD), Clinical Obesity Journal and Surgical Innovation Journal. He is also on the editorial board of multiple journals including Annals of Surgery, Obesity Surgery, Surgical Laparoscopy & Percutaneous Techniques (SLEPT) journals. He is the Co-Chair of the Metabolic and Bariatric Surgery Committee at The Society of American Gastrointestinal and Endoscopic Surgeons (SAGES) Metabolic and Bariatric Committee.",
    photo: "/team/omar-ghanem.jpg",
    initials: "O.M.G.",
    links: {
      profile: "https://www.mayoclinic.org/biographies/ghanem-omar-m-m-d/bio-20491179",
    },
      researchFocus: [
      "Minimally Invasive Surgery",
      "Bariatric Surgery",
      "Complex & re-operative bariatric revisions",
      "Median arcuate ligament release",
      "Duodenal switch & gastric bypass revisions",
    ],
    featured: true,
    order: 6,
  },
  {
    slug: "amin-madani",
    name: "Amin Madani, M.D., Ph.D.",
    role: "Collaborator",
    affiliation: "University Health Network · SARA Lab",
    bio: "Director of the Surgical Artificial Intelligence Research Academy (SARA) at the University Health Network, Toronto. Dr. Madani is a leading figure in surgical AI, focusing on real-time operative guidance, computer vision for the OR, and the translation of surgical AI into clinical practice.",
    photo: "/team/amin-madani.jpg",
    initials: "A.M.",
    links: {
      profile: "https://www.uhnresearch.ca/researcher/amin-madani",
    },
    featured: true,
    order: 7,
  },
  {
    slug: "jubair-rifat",
    name: "Jubair Rifat",
    role: "Engineer",
    affiliation: "A-STAR Lab · University of North Texas",
    bio: "Jubair Rifat is an AI engineer with the A-STAR Lab. He is a Ph.D. student in Computer Science and Engineering at the University of North Texas, where his research in the Biocomputing Lab centers on machine learning, deep learning, and bioinformatics, including interpretable deep learning models that integrate multi-omics data to predict disease.",
    photo: "/team/jubair-rifat.jpg",
    initials: "J.R.",
    links: {
      linkedin: "https://www.linkedin.com/in/jubair-ibn-malik-rifat-a5b576109/",
      scholar: "https://scholar.google.com/citations?user=FGjE6vcAAAAJ",
    },
    researchFocus: [
      "Machine learning & deep learning",
      "Interpretable AI models",
      "Bioinformatics & multi-omics",
    ],
    featured: true,
    order: 8,
  },
];


export const mainTeam = team
  .filter((m) => m.role !== "Collaborator" && m.role !== "Alumni")
  .sort((a, b) => a.order - b.order);

export const activeMainTeam = mainTeam.filter((m) => !m.isOpenPosition);

export const collaboratorTeam = team
  .filter((m) => m.role === "Collaborator")
  .sort((a, b) => a.order - b.order);

export const alumniTeam = team
  .filter((m) => m.role === "Alumni")
  .sort((a, b) => a.order - b.order);

export const activeTeamMembers = team
  .filter((m) => !m.isOpenPosition)
  .sort((a, b) => a.order - b.order);
