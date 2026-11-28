import html from "../assets/skills/html.png";
import css from "../assets/skills/css.png";
import react from "../assets/skills/react.png";
import node from "../assets/skills/node.png";
import tensorflow from "../assets/skills/tensorflow.png";
import python from "../assets/skills/python.svg";
import javascript from "../assets/skills/javascript.svg";
import tailwind from "../assets/skills/tailwindcss.svg";
import mongodb from "../assets/skills/mongodb.svg";
import postgresql from "../assets/skills/postgresql.svg";
import pytorch from "../assets/skills/pytorch.svg";
import huggingface from "../assets/skills/huggingface.svg";
import sklearn from "../assets/skills/scikitlearn.svg";
import git from "../assets/skills/git.svg";

export const skills = [
  { title: "HTML", imageSrc: html },
  { title: "CSS", imageSrc: css },
  { title: "JavaScript", imageSrc: javascript },
  { title: "React", imageSrc: react },
  { title: "Tailwind", imageSrc: tailwind },
  { title: "Node.js", imageSrc: node },
  { title: "MongoDB", imageSrc: mongodb },
  { title: "PostgreSQL", imageSrc: postgresql },
  { title: "Python", imageSrc: python },
  { title: "PyTorch", imageSrc: pytorch },
  { title: "TensorFlow", imageSrc: tensorflow },
  { title: "Hugging Face", imageSrc: huggingface },
  { title: "Scikit-learn", imageSrc: sklearn },
  { title: "Git", imageSrc: git },
];

export const skillGroups = [
  {
    title: "Programming Languages",
    icon: "code",
    items: ["C", "Python", "SQL", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Libraries & Frameworks",
    icon: "layers",
    items: [
      "React.js", "Redux", "Node.js", "Express.js", "Tailwind CSS", "TensorFlow", "Keras", "PyTorch",
      "Hugging Face", "Transformers", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "FAISS",
    ],
  },
  {
    title: "Databases & Dev Tools",
    icon: "server",
    items: ["MongoDB", "PostgreSQL", "Git", "GitHub", "VS Code", "Jupyter Notebook", "Google Colab"],
  },
  {
    title: "Areas of Interest",
    icon: "sparkles",
    items: ["Generative AI", "LLMs", "RAG", "LangChain"],
  },
];
