// Everything shown on the "My Work" page (from your resume).

export const highlights = [
  {
    id: "leet", icon: "code", end: 350, suffix: "+",
    label: "LeetCode problems solved", note: "Data Structures & Algorithms practice.",
  },
  {
    id: "cgpa", ring: 79.344, end: 7.93, decimals: 2, unit: "/ 10",
    label: "CGPA", note: "B.Tech AIML, till 6th semester.",
  },
  {
    id: "inter", ring: 98.3, end: 98.3, decimals: 1, suffix: "%",
    label: "Intermediate", note: "Narayana Junior College · TSBIE.",
  },
  {
    id: "jee", icon: "award", end: 761,
    label: "JEE Advanced 2023", note: "All India ST Category Rank.",
  },
];

export const education = [
  {
    degree: "B.Tech in Artificial Intelligence & Machine Learning",
    school: "National Institute of Technology, Kurukshetra",
    years: "2023 – 2027",
    score: "CGPA 7.9344 (till 6th semester)",
    gauge: { pct: 79.344, text: "7.93", sub: "CGPA" },
    current: true,
  },
  {
    degree: "Intermediate",
    school: "Narayana Junior College · TSBIE",
    years: "2021 – 2023",
    score: "98.3%",
    gauge: { pct: 98.3, text: "98.3%", sub: "score" },
  },
  {
    degree: "Matriculation",
    school: "Sri Chaitanya School · SSC",
    years: "2020 – 2021",
    score: "10.0 GPA",
    gauge: { pct: 100, text: "10.0", sub: "GPA" },
  },
];

export const certifications = [
  { title: "LaTeX Programming for Academic and Scientific Writing (LP-ASW 2026)", issuer: "NIT Kurukshetra" },
  { title: "Flipkart GRiD 6.0 · Software Development Track", issuer: "Unstop" },
];

export const coursework = [
  "Data Structures & Algorithms", "Artificial Intelligence", "Machine Learning", "Deep Learning",
  "Neural Networks", "Operating Systems", "Probability & Statistics", "DBMS", "Generative AI",
];
