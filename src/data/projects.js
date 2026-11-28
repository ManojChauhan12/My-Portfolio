// ─────────────────────────────────────────────────────────────
//  Projects shown in the portfolio (from your resume).
//  - category: used by the filter tabs
//  - metrics:  big numbers shown on the card (optional)
//  - live / repo: leave "" to hide that button
// ─────────────────────────────────────────────────────────────
const projects = [
  {
    title: "AI Multilingual Medical Chatbot",
    category: "AI / ML",
    icon: "sparkles",
    featured: true,
    description:
      "A Retrieval-Augmented Generation (RAG) medical assistant that answers health queries and analyses medical reports in English and 7 Indian languages, with evidence-grounded, context-aware responses.",
    highlights: [
      "Processed 4,891+ pages of medical textbooks into 38,191 semantic chunks with FAISS vector search.",
      "Built a RAG pipeline with prompt engineering and conversational memory, reducing hallucinations.",
      "Interactive Streamlit app for real-time query answering and medical report analysis.",
    ],
    metrics: [
      { value: "4,891+", label: "pages processed" },
      { value: "38,191", label: "semantic chunks" },
      { value: "4.80/5", label: "fluency score" },
      { value: "4.70/5", label: "user safety" },
    ],
    note: "Evaluated on 50 multilingual medical queries.",
    tags: [
      "Python", "PyTorch", "Hugging Face", "LangChain", "FAISS", "Mistral-7B", "NLLB-200",
      "Sarvam AI", "Streamlit", "PostgreSQL", "Edge TTS",
    ],
    live: "",
    repo: "https://github.com/ManojChauhan12/Multilingual_Medical_Chatbot",
    stack: ["Python", "Streamlit", "PyTorch", "Hugging Face Transformers", "FAISS", "all-MiniLM-L6-v2", "Mistral-7B-Instruct", "LangChain", "NLLB-200", "Sarvam AI", "PostgreSQL", "Edge TTS"],
    bullets: [
      "Processed 4,891+ pages of medical textbook PDFs into 38,191 semantic chunks and generated vector embeddings for efficient FAISS-based semantic retrieval.",
      "Developed a Retrieval-Augmented Generation (RAG) pipeline with prompt engineering and conversational memory to generate context-aware, evidence-grounded medical responses across English and 7 Indian languages.",
      "Developed an interactive Streamlit application for real-time medical query answering and medical report analysis using retrieval-backed responses, significantly reducing hallucinations. The chatbot was evaluated on 50 multilingual medical queries, achieving 4.80/5 Fluency and 4.70/5 User Safety.",
    ],
  },
  {
    title: "Stayly: Full-Stack Property Rental Platform",
    category: "Full Stack",
    icon: "server",
    featured: true,
    description:
      "A full-stack property rental platform with listings, user profiles, booking management and reviews, backed by secure authentication and RESTful APIs.",
    highlights: [
      "JWT authentication with role-based authorization, plus REST APIs for properties, bookings, reviews and profiles.",
      "Cloudinary for image uploads; Twilio for OTP authentication and real-time SMS notifications.",
      "Optimised MongoDB schemas and indexing for better query performance.",
    ],
    metrics: [{ value: "30%", label: "faster frontend" }],
    note: "Gained through React optimisation, Redux state management and lazy loading.",
    tags: ["React.js", "Redux", "Node.js", "Express.js", "MongoDB", "JWT", "REST APIs", "Cloudinary", "Twilio"],
    live: "",
    repo: "",
    stack: ["React.js", "Redux", "Node.js", "Express.js", "MongoDB", "JWT", "REST APIs", "Cloudinary", "Twilio", "HTML", "CSS", "JavaScript"],
    bullets: [
      "Developed a full-stack property rental platform with property listings, user profiles, booking management, and reviews.",
      "Designed secure JWT authentication and role-based authorization while developing RESTful APIs for authentication, property management, bookings, reviews, and user profiles.",
      "Optimized frontend performance by 30% using React component optimization, Redux state management, lazy loading, and efficient API integration.",
      "Integrated Cloudinary for image uploads and Twilio API for OTP authentication and real-time SMS notifications and optimized MongoDB schemas and indexing for better performance.",
    ],
  },
  {
    title: "Next Word Prediction on WhatsApp Data",
    category: "AI / ML",
    icon: "cpu",
    description:
      "Sequence-prediction models trained on chat data with a full NLP pipeline, served through a real-time Streamlit app that predicts the next word as you type.",
    highlights: [
      "Compared RNN, LSTM, BiLSTM and GRU architectures end to end.",
      "GRU performed best, outperforming BiLSTM, LSTM and RNN.",
    ],
    metrics: [
      { value: "87.55%", label: "GRU accuracy" },
      { value: "86.36%", label: "BiLSTM" },
      { value: "81.42%", label: "LSTM" },
      { value: "79.02%", label: "RNN" },
    ],
    tags: ["Python", "TensorFlow", "Keras", "NumPy", "Pandas", "Streamlit", "Jupyter"],
    live: "",
    repo: "https://github.com/ManojChauhan12/Next_Word-prediction",
    stack: ["Python", "TensorFlow", "Keras", "NumPy", "Pandas", "Streamlit", "Jupyter Notebook"],
    bullets: [
      "Implemented RNN, LSTM, BiLSTM, GRU models for sequence prediction with full NLP pipeline.",
      "Achieved 87.55% accuracy using the GRU models, outperforming BiLSTM (86.36%) and LSTM (81.42%) and RNN (79.02%).",
      "Built a real-time Streamlit-based next-word prediction system that predicts the next word using trained models based on user input.",
    ],
  },
  {
    title: "This Portfolio",
    category: "Frontend",
    icon: "layout",
    description:
      "The site you are looking at: a responsive, accessible React portfolio with dark/light themes, scroll-spy navigation and a validated contact form.",
    highlights: [
      "Fluid layouts from 320px phones to ultra-wide screens.",
      "Keyboard accessible, with reduced-motion support.",
    ],
    tags: ["React", "Vite", "CSS"],
    live: "",
    repo: "",
    resume: false, // not part of the resume page
  },
];
export default projects;
