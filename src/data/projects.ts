import { Project } from "@/types/portfolio";

// Order matters: "selected" projects appear in this order in the homepage index.
export const projects: Project[] = [
  {
    slug: "ai-cv-screener",
    title: "AI CV screener",
    category: "product",
    tier: "selected",
    kind: "Internal tool in production",
    context: "Hibank Indonesia, Human Capital department",
    period: "2026",
    status: "Internal tool, no public demo",
    result: "About 13 s per CV, down from 10 min",
    description:
      "A Google Apps Script tool that turns a batch of PDF CVs into structured candidate profiles using the Gemini API.",
    problem:
      "Recruiters read each CV by hand and took notes, or pasted CVs into ChatGPT or Gemini one at a time. A careful read took about ten minutes per candidate.",
    solution:
      "The tool converts each PDF to a Google Doc, sends the text to the Gemini API, and returns the same profile for every candidate: two recommended roles, a profile summary, main experience, skills, education, and any publications, certifications or volunteering the CV mentions. It handles three CVs per batch in about 40 seconds.",
    contribution:
      "I built it alone, from gathering requirements with the Human Capital team to testing it with them. It's one of four internal apps I shipped for the department, alongside a letter generator with automated emails, a recruitment tracker and an internal job board, now used by 10+ staff.",
    role: "Sole developer",
    technologies: ["Google Apps Script", "Gemini API", "Google Docs"],
    metrics: [
      { value: "~13 s", label: "per CV, from ~10 min by hand" },
      { value: "3", label: "CVs per batch" },
      { value: "10+", label: "staff using the four HR apps" },
    ],
  },
  {
    slug: "corn-disease-doctor",
    title: "Corn Disease Doctor",
    category: "ai",
    tier: "selected",
    kind: "Computer vision",
    result: "96.7% accuracy",
    description:
      "A YOLOv8 classifier that tells three corn leaf diseases apart from a photo, served as a Streamlit web app.",
    problem:
      "Early detection of blight, common rust and gray leaf spot protects crop yield, and inspecting leaves by hand is slow and error-prone.",
    solution:
      "The model is YOLOv8s-cls, tuned to balance accuracy against inference speed. A Streamlit app takes a photo of a leaf and returns the predicted disease.",
    role: "AI engineer and model developer",
    technologies: ["Python", "PyTorch", "YOLOv8", "Streamlit"],
    metrics: [
      { value: "96.7%", label: "accuracy" },
      { value: "~12.7 ms", label: "inference time" },
    ],
    thumbnail: "https://res.cloudinary.com/dlr8ib0xj/image/upload/v1763778124/corndoctor-thumb_q0avgg.png",
    media: [{ type: "image", src: "/images/corndoctor-photo.png", alt: "Corn Disease Doctor running in Streamlit" }],
    links: [
      { type: "live", label: "Try the demo", url: "https://cornleafdiseasesems5.streamlit.app/" },
      { type: "github", label: "Source on GitHub", url: "https://github.com/StuntLead/corn_leaf_disease_sems5" },
    ],
  },
  {
    slug: "hybrid-ensemble-forecasting",
    title: "Hybrid ensemble stock forecasting",
    category: "research",
    tier: "selected",
    kind: "Published research",
    context: "Procedia Computer Science (Elsevier), presented at ICCSCI 2025",
    period: "2025",
    result: "Published by Elsevier, 2025",
    description:
      "A stacked ensemble that combines ARIMA, Random Forest and LSTM stock price forecasts, with linear regression as the meta-learner.",
    problem:
      "ARIMA, Random Forest and LSTM each model a price series differently: ARIMA as a linear time series, Random Forest through non-linear feature splits, and LSTM as a learned sequence. The paper combines them rather than choosing one.",
    solution:
      "The data is daily prices for five US stocks (Apple, Tesla, Exxon Mobil, Goldman Sachs and JPMorgan Chase) from January 2010 to December 2024, pulled from Yahoo Finance with Python's yfinance library, using the open, close, high, low and volume for each day. Each base model produces its own forecast, and a linear regression meta-learner learns how to weight those forecasts into the final prediction.",
    contribution: "I co-authored the paper, second of five authors, and presented it at ICCSCI 2025.",
    team: [
      { name: "Wisnutomo Adji Nugroho", role: "Author" },
      { name: "Fernando Darren Rachman", role: "Author" },
      { name: "Brainardo Kenneth Siahu", role: "Author" },
      { name: "Irene Anindaputri Iswanto", role: "Author" },
      { name: "Setiawan Joddy", role: "Author" },
    ],
    technologies: ["Python", "yfinance", "ARIMA", "Random Forest", "LSTM", "Stacked ensemble"],
    media: [
      { type: "image", src: "/images/presentation-photo.jpg", alt: "Presenting the dataset slide at ICCSCI 2025" },
      { type: "embed", src: "https://www.youtube.com/embed/s-wL6aDFVEQ", title: "Presentation video" },
    ],
    links: [
      { type: "paper", label: "Read on ScienceDirect", url: "https://www.sciencedirect.com/science/article/pii/S1877050925026948" },
    ],
  },
  {
    slug: "ticketing-api-disclosure",
    title: "E-ticketing API disclosure",
    category: "security",
    tier: "selected",
    kind: "Security research",
    context: "Aula Simfonia Jakarta",
    period: "Mar to Apr 2026",
    status: "Reported, fixed and re-tested",
    result: "18,000+ orders no longer exposed",
    description:
      "Two flaws in a live concert-ticketing API, reported with a proof of concept and verified as fixed.",
    problem:
      "The site enforced payment and ownership in the browser rather than on the server. That left two gaps: tickets could be issued for orders that were never paid, and any order's ticket could be downloaded by changing a sequential order ID, which covered more than 18,000 orders.",
    solution:
      "I reproduced both issues in Postman, wrote up the steps and the fix (check payment status and order ownership on the server before issuing a ticket), and reported them to the venue's management and IT vendor. After the patch I re-tested and confirmed both were closed.",
    contribution:
      "I worked alone, from discovery to verification. The venue acknowledged the report officially and gave two VIP concert tickets as a reward.",
    role: "Independent researcher",
    technologies: ["Postman", "Browser dev tools", "REST APIs"],
    metrics: [
      { value: "2", label: "flaws reported and fixed" },
      { value: "18,000+", label: "orders that were exposed" },
    ],
  },
  {
    slug: "dreamtalk",
    title: "DreamTalk",
    category: "ai",
    tier: "selected",
    kind: "Language model fine-tuning",
    result: "BERTScore F1 0.85",
    description: "GPT-2 Small fine-tuned on 27,000+ dream reports from DreamBank to write dream-like narratives.",
    problem:
      "Language models learn from structured, logical text. Dream reports jump between scenes and break logic, and the aim was to generate text with that quality without it collapsing into nonsense.",
    solution:
      "GPT-2 Small fine-tuned on the DreamBank dataset, a regex-based complete_dream() function that ends each generation at a natural stopping point, and a Streamlit app with controls for creativity and randomness. Quality was measured with perplexity and BERTScore.",
    role: "AI engineer and full-stack developer",
    technologies: ["Python", "PyTorch", "GPT-2", "Hugging Face", "Streamlit"],
    metrics: [
      { value: "~23.17", label: "perplexity" },
      { value: "0.85", label: "BERTScore F1" },
    ],
    thumbnail: "https://res.cloudinary.com/dlr8ib0xj/image/upload/v1763778124/dreamtalk-thumb_ytofpr.png",
    media: [{ type: "image", src: "/images/dreamtalk-photo.png", alt: "DreamTalk running in Streamlit" }],
    links: [
      { type: "live", label: "Try the demo", url: "https://dreamgeneratorappsems4.streamlit.app/" },
      { type: "huggingface", label: "Model on Hugging Face", url: "https://huggingface.co/StuntLead/dream_generator_gpt2" },
      { type: "github", label: "Source on GitHub", url: "https://github.com/StuntLead/dream_generator_app_sems4" },
    ],
  },
  {
    slug: "movie-recommendation",
    title: "Movie recommendation system",
    category: "ai",
    tier: "selected",
    kind: "Recommender system",
    description:
      "A hybrid recommender that combines collaborative filtering (SVD) with content-based recommendations from TMDB metadata.",
    problem:
      "Streaming catalogs are large, and new users have no rating history for collaborative filtering to learn from, which is the cold-start problem.",
    solution:
      "Collaborative filtering with SVD personalizes recommendations for users with ratings, and content-based filtering on movie metadata covers new users. It runs as a Streamlit app with data from the TMDB API.",
    contribution: "Team project. I helped implement the hybrid workflow and evaluated the models.",
    role: "Implementation contributor and model analyst",
    technologies: ["Python", "Pandas", "scikit-learn", "SVD", "TMDB API", "Streamlit"],
    thumbnail: "https://res.cloudinary.com/dlr8ib0xj/image/upload/v1763778124/recommend-thumb_n0wdc3.png",
    media: [
      { type: "image", src: "/images/recommender-app.png", alt: "The recommender app showing suggested movies" },
      { type: "video", src: "/videos/recommender-demo.mp4", title: "Demo recording" },
      { type: "image", src: "/images/recommender-team-photo.JPG", alt: "The project team" },
    ],
    links: [
      { type: "live", label: "Try the demo", url: "https://ml-project-recommender-kel5.streamlit.app/" },
      { type: "github", label: "Source on GitHub", url: "https://github.com/Varixen98/ml_uap_project_recommender_system_smst_4" },
    ],
  },
  {
    slug: "danain",
    title: "DANAin",
    category: "software",
    tier: "earlier",
    kind: "Frontend prototype",
    description:
      "A crowdfunding prototype connecting young entrepreneurs and SMEs in Indonesia with investors.",
    problem: "Young entrepreneurs and SMEs in Indonesia struggle to reach investors directly.",
    solution:
      "A working frontend that simulates the whole experience before the backend API existed: registration for both investors and founders, the investment flow, and notifications, with localStorage standing in for the server.",
    role: "Lead frontend developer and UX researcher",
    team: [
      { name: "Fernando Darren R.", role: "Lead frontend developer and UX researcher" },
      { name: "Vania Azalia", role: "Frontend developer" },
      { name: "Vincent Tanjaya", role: "Frontend developer" },
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    thumbnail: "https://res.cloudinary.com/dlr8ib0xj/image/upload/v1763778123/danain-thumb_uqu8mk.png",
    media: [
      { type: "image", src: "/images/danain-1.jpeg", alt: "DANAin screen 1" },
      { type: "image", src: "/images/danain-2.jpeg", alt: "DANAin screen 2" },
      { type: "image", src: "/images/danain-3.jpeg", alt: "DANAin screen 3" },
      { type: "image", src: "/images/danain-4.jpeg", alt: "DANAin screen 4" },
      { type: "embed", src: "https://drive.google.com/file/d/1VOHOaEzvxKzu3KDVQYbw7daBOvx6JYp3/preview", title: "DANAin walkthrough" },
    ],
    links: [{ type: "github", label: "Source on GitHub", url: "https://github.com/Felix-Panjaitan/DanaIn" }],
  },
  {
    slug: "gigitaja",
    title: "GigitAja",
    category: "product",
    tier: "earlier",
    kind: "Product prototype",
    status: "Ongoing",
    description: "A mobile-first prototype for a platform that connects surplus food with people who can use it.",
    problem:
      "Indonesia throws away more than 20 million tons of food a year. The idea ties to Sustainable Development Goals 2, 12 and 13.",
    solution:
      "A high-fidelity, clickable prototype of the full user journey, built with HTML, CSS and JavaScript, using localStorage in place of a backend.",
    role: "Technical co-founder and lead prototyper",
    technologies: ["HTML", "CSS", "JavaScript", "localStorage"],
    thumbnail: "https://res.cloudinary.com/dlr8ib0xj/image/upload/v1763778123/gigitaja-thumb_nwr40k.png",
    media: [
      { type: "image", src: "https://res.cloudinary.com/dlr8ib0xj/image/upload/v1763778123/gigitaja-thumb_nwr40k.png", alt: "GigitAja prototype" },
      { type: "image", src: "/images/sdg12.png", alt: "Sustainable Development Goal 12" },
      { type: "image", src: "/images/sdg2.png", alt: "Sustainable Development Goal 2" },
      { type: "image", src: "/images/sdg13.webp", alt: "Sustainable Development Goal 13" },
    ],
    links: [{ type: "live", label: "Open the prototype", url: "https://stuntlead.github.io/GigitAjaPrototype/index.html" }],
  },
];
