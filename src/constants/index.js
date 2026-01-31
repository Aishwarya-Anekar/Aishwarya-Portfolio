import {
  c,
  python,
  java,
  cpp,
  javascript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  git,
  edunet,
  mathwork,
  weatherpedia,
  termpw,
  payloadmaster,
  threejs,
  mhft,
  ModelTrainer,
  CompileVortex,
  eduskill,
  QuizBox,
  QuizBox1,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

export const services = [
  { title: "C", icon: c },
  { title: "C++", icon: cpp },
  { title: "Python", icon: python },
  { title: "Java", icon: java },
];

export const technologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "Rect JS", icon: reactjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node JS", icon: nodejs },
  { name: "Three JS", icon: threejs },
  // { name: "git", icon: git },
];

export const experiences = [
  // {
  //   title: "Summer Internship (2 months)",
  //   company_name: "Cisco | Technical Intern I",
  //   icon: mathwork,
  //   iconBg: "#161329",
  //   date: "June 2025 - Aug 2025",
  //   points: [
  //     "Gained Hands-on Experience in Load Balancing (IOS-XR) - Worked within the Distributed System Engineering team to understand and explore load balancing mechanisms, focusing on performance and scalability in high-throughput router environments.",
  //     "Improved Test Stability and Contributed to Production Code - Resolved flaky test cases in Load Balancing General and Hashing Characterization modules by analyzing logs and identifying root causes. Implemented reliable fixes, raised detailed PRs, and ensured smooth integration through testing.",
  //   ],
    
    
  // },
  {
    title: "Industrial Training in Web",
    company_name: "Happy Visitors Dot Com | MSBTE",
    icon: eduskill,
    iconBg: "#161329",
    date: "July 2023 - Aug 2023",
    points: [
      "Completed a 6-week full-time industrial training program focused on Advanced trends in web development, gaining practical knowledge in modern web technologies."," Gained in-depth knowledge of web technologies like HTML and CSS, and acquired skills in hosting websites on servers,purchasing domains, and creating business accounts.",
    ],
  },
  // {
  //   title: "Upcoming Technical Intern in Cisco",
  //   company_name: "Technical Intern I | CWIP",
  //   icon: mathwork,
  //   iconBg: "#161329",
  //   date: "June 2025 - Aug 2025",
  //   points: [
  //     // "Completed virtual internship, gaining a strong foundation in MATLAB, including data analysis and processing.",
  //     // "Acquired practical skills in image and signal processing, including segmentation, batch processing, and spectral analysis.",
  //     // "Developed expertise in machine learning models for clustering, classification, and regression, and customized deep learning techniques for image classification.",
  //   ],
  // },
  
];

export const projects = [
  {
    name: "Smart ML Model Trainer",
    description:
      "A full-stack machine learning platform with a futuristic, terminal-inspired interface that enables users to upload or fetch datasets, automatically clean data, train supervised and unsupervised models, and compare model performance side-by-side with real-time progress tracking, visual analytics, and downloadable trained models for deployment.",
    tags: [
      { name: "JavaScript", color: "blue-text-gradient" },
      { name: "Python", color: "green-text-gradient" },
      { name: "Tailwind CSS", color: "pink-text-gradient" },
      { name: "FastAPI", color: "yellow-text-gradient" },
    ],
    image: ModelTrainer,
    source_code_link: "https://github.com/Anushka-Gurav/Tech_Titans_ML_Model_Trainer",
  },
  {
    name: "JeevanJyot (Health Care App)",
    description:
      " Enables doctor discovery, appointment booking, and emergency remedies within the app. Uses Location-Based Services to suggest nearby hospitals, pharmacies in real time. Users can scan and identify medicines instantly by uploading a photo, receiving detailed name and usage information",
    tags: [
      { name: "Image Recognition", color: "blue-text-gradient" },
      { name: "Google Map API", color: "green-text-gradient" },
      { name: "Gemini API", color: "pink-text-gradient" },
      { name: "Java", color: "pink-text-gradient" },
    ],
    image: termpw,
    source_code_link: "https://github.com/Anushka-Gurav/JeevanJyot",
  },
  {
    name: "QuizBox (Quiz Application)",
    description:
      " An Android-based Quiz Application with Firebase Authentication that allows users to securely sign up and log in, attempt quizzes in multiple categories, and receive instant score evaluation with a smooth and user-friendly interface.",
    tags: [
      { name: "Java", color: "blue-text-gradient" },
      { name: "Firebase", color: "blue-text-gradient" },
    ],
    image: QuizBox1,
    source_code_link: "https://github.com/Aishwarya-Anekar/DiplomaQuizApp",
  },
  {
    name: "Handwriting Machine",
    description:
      "Designed and built a handwriting machine using the Arduino UNO board to write or draw on paper.Converted human-formatted text to G-Code using G-Code Generator and Inkscape for accurate writing on paper.",
    tags: [
      { name: "Java", color: "blue-text-gradient" },
      { name: "Gcode ", color: "green-text-gradient" },
      { name: "Python", color: "pink-text-gradient" },
      { name: "Inkspace Application", color: "pink-text-gradient" },
      { name: "G-Code Generator", color: "pink-text-gradient" },
      { name: "Arduino UNO, Servo motor, Stepper Motor", color: "pink-text-gradient" },
    ],
    image: CompileVortex,
    source_code_link: "",
  },
];
