// Project status values: 'completed', 'in-progress', 'proposed'

export const projectsData = [
  {
    id: 1,
    title: "TransitGuard",
    shortDesc: "Biometric passenger boarding and verification system for transport companies and border operations.",
    overview: "TransitGuard is a comprehensive biometric-based passenger verification system designed for transport companies and border control operations. It streamlines the boarding process while enhancing security through fingerprint authentication.",
    problem: "Transport companies and border operations face challenges with manual passenger verification, leading to delays, security risks, and inefficient boarding processes.",
    solution: "Built a full-stack biometric verification platform that integrates fingerprint scanners with a modern web interface, enabling real-time passenger authentication and boarding management.",
    contribution: "Led full-stack development including database design, RESTful API implementation, React frontend, and biometric integration.",
    technologies: ["React", "Node.js", "Express.js", "MariaDB", "Biometric SDK"],
    features: [
      "Real-time biometric passenger verification",
      "Boarding management dashboard",
      "Passenger registration and profile management",
      "Trip scheduling and tracking",
      "Security audit logs"
    ],
    category: "Software Engineering",
    status: "completed",
    image: null,
    github: null,
    demo: null
  },
  {
    id: 2,
    title: "CertiChain BioVerify",
    shortDesc: "Blockchain-based document verification system with biometric authentication.",
    overview: "CertiChain BioVerify combines blockchain technology with biometric verification to create an immutable document authentication system. It ensures document integrity and prevents forgery through decentralized verification.",
    problem: "Document fraud and forgery remain significant challenges in education and professional certification. Traditional verification methods are slow and vulnerable to manipulation.",
    solution: "Developed a decentralized application (dApp) using Ethereum smart contracts for document storage and verification, integrated with biometric authentication for enhanced security.",
    contribution: "Architected and implemented the complete solution including smart contracts, blockchain integration, backend API, and React frontend.",
    technologies: ["React", "Node.js", "MongoDB Atlas", "Solidity", "Hardhat", "Ethereum Sepolia", "Web3.js"],
    features: [
      "Blockchain-based document storage",
      "Smart contract verification",
      "Biometric authentication",
      "QR code-based verification",
      "Immutable audit trail",
      "Multi-signature authorization"
    ],
    category: "IoT & Blockchain",
    status: "completed",
    image: null,
    github: null,
    demo: null
  },
  {
    id: 3,
    title: "AI Weather Advisory System",
    shortDesc: "Machine learning agricultural weather advisory platform for farmers.",
    overview: "An intelligent agricultural platform that uses machine learning to provide farmers with weather forecasts, crop recommendations, and climate-based agricultural advisories.",
    problem: "Farmers struggle with unpredictable weather patterns and lack access to timely, actionable agricultural advice tailored to their specific location and crops.",
    solution: "Built a machine learning system using Random Forest algorithms to analyze weather patterns and provide personalized agricultural recommendations based on location, season, and crop type.",
    contribution: "Designed and implemented the ML pipeline, weather API integration, prediction models, and Flask-based REST API.",
    technologies: ["Python", "Flask", "Scikit-learn", "Random Forest", "SQLite", "Weather API", "Pandas", "NumPy"],
    features: [
      "ML-powered weather forecasting",
      "Crop-specific recommendations",
      "Location-based advisories",
      "Historical weather analysis",
      "Alert system for extreme weather",
      "Mobile-responsive interface"
    ],
    category: "AI & Machine Learning",
    status: "completed",
    image: null,
    github: null,
    demo: null
  },
  {
    id: 4,
    title: "Patient Pay (HMS)",
    shortDesc: "Healthcare management and patient payment application.",
    overview: "Patient Pay is a comprehensive healthcare management system that integrates patient records, appointment scheduling, and payment processing through Flutterwave integration.",
    problem: "Healthcare facilities in Rwanda need efficient systems for managing patient information, appointments, and payments in a secure and user-friendly manner.",
    solution: "Developed a full-featured hospital management system with integrated payment processing, allowing patients to book appointments, access records, and make payments online.",
    contribution: "Full-stack development including database schema design, payment gateway integration, and responsive UI implementation.",
    technologies: ["PHP", "MySQL", "Bootstrap", "Flutterwave API", "JavaScript", "jQuery"],
    features: [
      "Patient registration and profile management",
      "Appointment scheduling",
      "Medical records management",
      "Integrated payment processing",
      "Doctor dashboard",
      "Payment history and receipts"
    ],
    category: "Web Development",
    status: "completed",
    image: "Patient Pay System.png",
    github: null,
    demo: null
  },
  {
    id: 5,
    title: "Crop Disease Detection",
    shortDesc: "Agricultural machine learning project for identifying crop diseases.",
    overview: "A machine learning application that helps farmers identify crop diseases through image analysis, providing early detection and treatment recommendations.",
    problem: "Farmers often lack expertise to identify crop diseases early, leading to reduced yields and economic losses.",
    solution: "Implemented a computer vision model that analyzes crop images to detect diseases and suggest appropriate treatments.",
    contribution: "Developed the image classification model, training pipeline, and inference API.",
    technologies: ["Python", "TensorFlow", "CNN", "Flask", "OpenCV"],
    features: [
      "Image-based disease detection",
      "Treatment recommendations",
      "Confidence scoring",
      "Disease history tracking"
    ],
    category: "AI & Machine Learning",
    status: "in-progress",
    image: null,
    github: null,
    demo: null
  },
  {
    id: 6,
    title: "Duhigure",
    shortDesc: "Docker-based platform for digital services.",
    overview: "Duhigure is a containerized digital platform built with Docker for scalable deployment and microservices architecture.",
    problem: "Need for a scalable, easily deployable platform that can run consistently across different environments.",
    solution: "Architected a Docker-based platform with containerized services for improved scalability and deployment efficiency.",
    contribution: "Designed the Docker architecture, configured containers, and implemented CI/CD pipeline.",
    technologies: ["Docker", "Node.js", "Docker Compose", "Nginx"],
    features: [
      "Containerized microservices",
      "Scalable architecture",
      "Easy deployment",
      "Service isolation"
    ],
    category: "IT Infrastructure",
    status: "in-progress",
    image: null,
    github: null,
    demo: null
  },
  {
    id: 7,
    title: "Safari-Celeb Tours",
    shortDesc: "Tourism website for safari and tour bookings.",
    overview: "A modern, responsive tourism website showcasing safari packages and tour services with online booking capabilities.",
    problem: "Tourism companies need attractive, user-friendly platforms to showcase their services and facilitate online bookings.",
    solution: "Built a responsive React-based tourism website with dynamic tour packages, booking system, and content management.",
    contribution: "Frontend development, UI/UX design, and booking form implementation.",
    technologies: ["React", "Tailwind CSS", "Framer Motion"],
    features: [
      "Tour package showcase",
      "Online booking system",
      "Gallery and testimonials",
      "Responsive design",
      "Contact forms"
    ],
    category: "Web Development",
    status: "completed",
    image: null,
    github: null,
    demo: null
  },
  {
    id: 8,
    title: "Eden Terrace",
    shortDesc: "Property management web application.",
    overview: "Eden Terrace is a property management platform for listing, searching, and managing real estate properties.",
    problem: "Property owners and seekers need a centralized platform for listing and finding properties efficiently.",
    solution: "Developed a full-featured property management system with search functionality, listings management, and user authentication.",
    contribution: "Full-stack development including database design, backend API, and frontend interface.",
    technologies: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    features: [
      "Property listings management",
      "Advanced search and filters",
      "User authentication",
      "Property details and galleries",
      "Contact and inquiry system"
    ],
    category: "Web Development",
    status: "completed",
    image: null,
    github: null,
    demo: null
  },
  {
    id: 9,
    title: "Sales & Customer Behavior Analysis",
    shortDesc: "Data mining project using customer segmentation and association rules.",
    overview: "A comprehensive data warehousing and data mining project that analyzes sales patterns and customer behavior to provide business intelligence insights.",
    problem: "Businesses need to understand customer purchasing patterns and behavior to make informed marketing and inventory decisions.",
    solution: "Implemented data mining techniques including clustering algorithms for customer segmentation and association rule mining for product recommendations.",
    contribution: "Data preprocessing, model development, clustering analysis, and visualization of insights.",
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "SQL"],
    features: [
      "Customer segmentation using clustering",
      "Association rule mining",
      "Sales trend analysis",
      "Data visualization dashboards",
      "Predictive analytics"
    ],
    category: "Data & Analytics",
    status: "completed",
    image: null,
    github: null,
    demo: null
  },
  {
    id: 10,
    title: "DevOps Service",
    shortDesc: "Containerized development environment with Docker and Minikube.",
    overview: "A DevOps infrastructure project demonstrating containerization, orchestration, and deployment automation using modern DevOps tools.",
    problem: "Development teams need consistent, reproducible environments across development, testing, and production stages.",
    solution: "Built a complete DevOps pipeline using Docker for containerization and Minikube for local Kubernetes orchestration and testing.",
    contribution: "Infrastructure setup, Docker configuration, Kubernetes manifests, and CI/CD pipeline implementation.",
    technologies: ["Node.js", "Docker", "Minikube", "Kubernetes", "GitHub Actions"],
    features: [
      "Containerized applications",
      "Local Kubernetes cluster",
      "Automated deployments",
      "Service orchestration",
      "CI/CD pipeline"
    ],
    category: "IT Infrastructure",
    status: "completed",
    image: null,
    github: null,
    demo: null
  },
  {
    id: 11,
    title: "Adaptive Learning Platform",
    shortDesc: "Proposed ML-powered educational platform with personalized learning paths.",
    overview: "An intelligent educational platform concept that uses machine learning to identify student misconceptions and recommend personalized exercises and learning materials.",
    problem: "Traditional education systems often fail to address individual learning gaps, leaving students struggling with foundational concepts.",
    solution: "Proposed adaptive learning system that analyzes student performance, identifies knowledge gaps, and generates personalized learning paths with targeted exercises.",
    contribution: "Conceptual design, system architecture planning, and ML model research.",
    technologies: ["Python", "Machine Learning", "NLP", "React", "Node.js", "PostgreSQL"],
    features: [
      "Misconception detection through ML",
      "Personalized exercise recommendations",
      "Adaptive difficulty adjustment",
      "Progress tracking and analytics",
      "Interactive learning modules",
      "Teacher dashboard"
    ],
    category: "AI & Machine Learning",
    status: "proposed",
    image: null,
    github: null,
    demo: null
  }
];

export const categories = [
  "All",
  "Web Development",
  "Software Engineering",
  "AI & Machine Learning",
  "IoT & Blockchain",
  "Data & Analytics",
  "IT Infrastructure"
];
