import projects from "./projects";
import { education, certifications } from "./education";

// Mirrors the PDF resume exactly, so the animated page and the PDF never disagree.
export const summary =
  "Artificial Intelligence and Machine Learning undergraduate with a strong foundation in machine learning, deep learning, NLP, and generative AI, along with software development skills, gained through coursework and hands-on projects. Proficient in applying neural network architectures and modern frameworks to deliver scalable solutions to real-world problems. Strong analytical and problem-solving abilities, with a willingness to keep learning. Seeking AI/ML engineering, software development, or applied AI roles where technical depth can drive impactful solutions.";

export const resumeEducation = education;
export const resumeProjects = projects.filter((p) => p.resume !== false);
export const resumeCertifications = certifications;

export const resumeSkills = [
  { title: "Programming Languages", items: ["C", "Python", "SQL", "HTML", "CSS", "JavaScript"] },
  { title: "Databases & Developer Tools", items: ["MongoDB", "PostgreSQL", "Git", "GitHub", "VS Code", "Jupyter Notebook", "Google Colab"] },
  {
    title: "Libraries & Frameworks",
    items: ["TensorFlow", "Keras", "PyTorch", "Hugging Face", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Transformers", "FAISS", "React.js", "Tailwind CSS"],
  },
  {
    title: "Coursework",
    items: ["DSA", "AI", "ML", "Deep Learning", "Neural Networks", "Operating System", "Probability & Statistics", "DBMS", "GenAI"],
  },
  { title: "Area of Interest", items: ["Generative AI", "LLMs", "RAG", "LangChain"] },
];

export const resumeAchievements = [
  { label: "LeetCode", text: "Solved 350+ Data Structures and Algorithms problems" },
  { label: "JEE Advanced", text: "Achieved All India ST Category Rank 761 in JEE Advanced 2023" },
];
