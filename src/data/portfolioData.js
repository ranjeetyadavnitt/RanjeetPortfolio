// Personal Information - UPDATE WITH YOUR DETAILS
export const personalInfo = {
  name: "Ranjeet kumar",
  role: "Software Development Engineer | Machine Learning Enthusiast",
  tagline: "Building scalable systems and intelligent solutions",
  email: "bharti3245@gmail.com",
  github: "https://github.com/ranjeetyadavnitt",
  linkedin: "https://linkedin.com/in/ranjeet-chhotu",
  college: "National Institute of Technology Tiruchirappalli",
  degree: "Master of computer application",
  graduationYear: "2027",
  photo: "/profile-photo.jpeg", // Place your photo in public/ folder and name it profile-photo.jpeg
  leetcode: "https://leetcode.com/ranjeetyadavnitt", // UPDATE with your LeetCode profile
  codeforces: "https://codeforces.com/profile/ranjeetyadavnitt", // UPDATE with your Codeforces profile
  gfg: "https://auth.geeksforgeeks.org/user/ranjeetyadavnitt", // UPDATE with your GFG profile
};

// Projects Data - UPDATE WITH YOUR PROJECTS
export const projects = [
  {
    id: 1,
    title: "Checksum Verification Toolkit",
    description: "A Java-based toolkit implementing multiple checksum algorithms (MD5, SHA-256, CRC32) for file integrity verification. Handles large files efficiently with streaming and provides a CLI interface for quick verification.",
    technologies: ["Java", "Cryptography", "CLI", "File I/O"],
    category: "SDE",
    featured: true,
    github: "https://github.com/yourusername/checksum-toolkit",
    live: null,
    impact: "Processes files up to 10GB+ with optimized memory usage",
    caseStudy: {
      problem: "Need for reliable file integrity verification in data transfer scenarios",
      approach: "Implemented multiple hashing algorithms with streaming to handle large files without loading them entirely into memory",
      challenges: "Memory optimization for large files, ensuring cross-platform compatibility",
      results: "Achieved 40% faster processing compared to standard implementations through buffer optimization"
    }
  },
  {
    id: 2,
    title: "Real-Time Multiplayer Game",
    description: "A browser-based multiplayer card game built with Socket.IO enabling real-time communication between players. Features lobby system, game state synchronization, and chat functionality.",
    technologies: ["Node.js", "Socket.IO", "React", "Express", "JavaScript"],
    category: "Full Stack",
    featured: true,
    github: "https://github.com/yourusername/multiplayer-game",
    live: "https://your-game-demo.vercel.app",
    impact: "Supports 100+ concurrent players with <50ms latency",
    caseStudy: {
      problem: "Creating a seamless real-time multiplayer experience with minimal latency",
      approach: "Used WebSocket connections via Socket.IO for bidirectional communication, implemented game state management on server",
      challenges: "Handling disconnections, preventing cheating, maintaining game state consistency",
      results: "Successfully handled 100+ concurrent players with sub-50ms response times"
    }
  },
  {
    id: 3,
    title: "Transaction Fraud Detection System",
    description: "Machine learning pipeline for detecting fraudulent transactions using ensemble methods. Includes data preprocessing, feature engineering, model training, and real-time prediction API.",
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Flask", "Machine Learning"],
    category: "Machine Learning",
    featured: true,
    github: "https://github.com/yourusername/fraud-detection",
    live: null,
    impact: "Achieved 94.5% accuracy with 0.92 AUC-ROC score",
    caseStudy: {
      problem: "Financial institutions lose millions annually to fraudulent transactions",
      approach: "Built an ensemble model combining Random Forest, XGBoost, and Logistic Regression with SMOTE for handling imbalanced data",
      challenges: "Highly imbalanced dataset (0.17% fraud), reducing false positives while maintaining high recall",
      results: "94.5% accuracy, 0.92 AUC-ROC, reduced false positives by 35% compared to baseline"
    }
  },
  {
    id: 4,
    title: "Personal Portfolio Website",
    description: "Modern, responsive portfolio website built with React and Tailwind CSS featuring smooth animations, dark mode, and optimized performance.",
    technologies: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    category: "Full Stack",
    featured: false,
    github: "https://github.com/yourusername/portfolio",
    live: "https://your-portfolio.vercel.app",
    impact: "Lighthouse performance score: 95+",
    caseStudy: {
      problem: "Need for a professional online presence to showcase skills and projects",
      approach: "Designed with mobile-first approach, implemented lazy loading, optimized bundle size",
      challenges: "Balancing visual appeal with performance, ensuring accessibility",
      results: "95+ Lighthouse score, fully responsive, <2s load time"
    }
  },
  {
    id: 5,
    title: "Sentiment Analysis on Social Media",
    description: "NLP-based sentiment analysis system for Twitter/Reddit data. Includes data collection, preprocessing, model training, and visualization dashboard.",
    technologies: ["Python", "NLTK", "Transformers", "Matplotlib", "Machine Learning"],
    category: "Machine Learning",
    featured: false,
    github: "https://github.com/yourusername/sentiment-analysis",
    live: null,
    impact: "Analyzed 100K+ tweets with 89% accuracy",
    caseStudy: {
      problem: "Understanding public sentiment on social media for brand monitoring",
      approach: "Fine-tuned BERT model on domain-specific data, implemented data pipeline for real-time analysis",
      challenges: "Handling sarcasm, slang, and context-dependent sentiments",
      results: "89% accuracy on test set, processed 100K+ tweets in under 5 minutes"
    }
  },
  {
    id: 6,
    title: "Task Management API",
    description: "RESTful API for task management with authentication, role-based access, and real-time notifications. Includes comprehensive documentation and testing.",
    technologies: ["Node.js", "Express", "MongoDB", "JWT", "Jest"],
    category: "SDE",
    featured: false,
    github: "https://github.com/yourusername/task-api",
    live: null,
    impact: "95% test coverage, handles 1000+ requests/sec",
    caseStudy: {
      problem: "Need for a scalable task management backend with proper authentication",
      approach: "Microservices-ready architecture, JWT authentication, comprehensive error handling",
      challenges: "Implementing real-time notifications, ensuring data consistency",
      results: "95% test coverage, handles 1000+ req/sec, comprehensive API documentation"
    }
  }
];

// Skills Data
export const skills = {
  languages: [
    { name: "Java", level: 90 },
    { name: "Python", level: 85 },
    { name: "C++", level: 75 },
    { name: "JavaScript", level: 80 },
  ],
  web: [
    { name: "React", level: 85 },
    { name: "Node.js", level: 80 },
    { name: "HTML/CSS", level: 90 },
    { name: "Tailwind CSS", level: 85 },
  ],
  machineLearning: [
    { name: "Scikit-learn", level: 85 },
    { name: "Pandas", level: 90 },
    { name: "NumPy", level: 85 },
    { name: "TensorFlow", level: 70 },
  ],
  tools: [
    { name: "Git", level: 90 },
    { name: "Docker", level: 75 },
    { name: "Linux", level: 80 },
    { name: "VS Code", level: 95 },
  ],
};

// Blog Posts Data
export const blogPosts = [
  {
    id: 1,
    title: "Building a Multiplayer Game using Socket.IO",
    excerpt: "Deep dive into real-time communication, game state management, and handling concurrent players in a browser-based multiplayer game.",
    fullContent: `Building a multiplayer game from scratch was one of the most challenging and rewarding projects I've undertaken. The core challenge was creating a seamless real-time experience where multiple players could interact simultaneously with minimal latency.

I chose Socket.IO because it provides a robust abstraction over WebSockets, offering features like automatic reconnection, rooms, and broadcasting out of the box. The architecture consists of a Node.js server that manages game state and React clients that render the UI.

The first major challenge was game state synchronization. I implemented a authoritative server model where all game logic runs on the server, and clients simply send inputs and receive updates. This prevents cheating and ensures consistency across all players.

Handling disconnections was another critical aspect. When a player disconnects mid-game, the server needs to handle this gracefully - either by pausing the game, replacing the player with an AI, or ending the game. I implemented a timeout system that gives players 30 seconds to reconnect before the game state is preserved and they're marked as disconnected.

Performance optimization was crucial. With 100+ concurrent players, I had to optimize the network traffic by implementing delta compression (only sending state changes) and update throttling (sending updates at 20fps instead of every frame).

The result was a smooth multiplayer experience with sub-50ms latency that could handle concurrent games simultaneously. This project taught me invaluable lessons about distributed systems, real-time communication, and the importance of thorough testing under various failure conditions.`,
    date: "2026-03-15",
    tags: ["Socket.IO", "Node.js", "React", "WebSockets"],
    readTime: "8 min read",
    url: "#"
  },
  {
    id: 2,
    title: "Fraud Detection using Machine Learning Models",
    excerpt: "Exploring ensemble methods, handling imbalanced datasets with SMOTE, and optimizing for both precision and recall in financial fraud detection.",
    fullContent: `Financial fraud costs billions annually, and detecting it in real-time is a critical challenge. In this project, I built an end-to-end machine learning pipeline to detect fraudulent transactions with high accuracy and minimal false positives.

The dataset I worked with was highly imbalanced - only 0.17% of transactions were fraudulent. This presented a significant challenge because a naive model that always predicts "not fraud" would achieve 99.83% accuracy but be completely useless. I needed to focus on precision, recall, and the AUC-ROC metric instead.

My approach involved extensive feature engineering. I created features like transaction velocity (how quickly transactions occur), amount deviation from user's typical spending, time-of-day patterns, and merchant category risk scores. These derived features significantly improved model performance compared to using raw transaction data.

To handle the class imbalance, I experimented with several techniques: random undersampling, SMOTE (Synthetic Minority Over-sampling Technique), and class weights. SMOTE performed best, generating synthetic fraudulent transactions that preserved the statistical properties of real fraud cases.

I built an ensemble model combining Random Forest, XGBoost, and Logistic Regression. Each model was trained with cross-validation, and their predictions were combined using weighted averaging. XGBoost contributed the most to the final predictions due to its superior handling of tabular data.

The final model achieved 94.5% accuracy with an AUC-ROC of 0.92. More importantly, it reduced false positives by 35% compared to the baseline, which is crucial because false positives frustrate legitimate customers and increase manual review costs.

This project reinforced the importance of understanding the business context in ML - accuracy alone isn't enough; the right metric depends on what you're trying to optimize for.`,
    date: "2026-02-20",
    tags: ["Machine Learning", "Python", "Scikit-learn", "Data Science"],
    readTime: "10 min read",
    url: "#"
  },
  {
    id: 3,
    title: "Optimizing Java Applications for Performance",
    excerpt: "Tips and techniques for writing efficient Java code, including memory management, stream processing, and algorithm optimization.",
    fullContent: `Java is widely used in enterprise applications, but poorly written Java code can lead to significant performance bottlenecks. Through my experience building the Checksum Verification Toolkit and other Java projects, I learned several optimization techniques that dramatically improve performance.

Memory management is often overlooked. In my checksum toolkit, the initial implementation loaded entire files into memory, which caused OutOfMemoryError for large files. I refactored to use streaming with BufferedInputStream, processing files in chunks. This reduced memory usage from O(file size) to O(buffer size), enabling processing of files up to 10GB+ with just 16MB heap.

Algorithm optimization made a huge difference. I replaced naive string concatenation in loops with StringBuilder, reducing time complexity from O(n²) to O(n). I also used parallel streams for CPU-intensive operations, leveraging multi-core processors effectively.

JVM tuning is another powerful lever. By adjusting the garbage collector (switching from G1GC to ZGC for low-latency applications) and setting appropriate heap sizes based on the working set, I achieved 40% improvement in throughput.

Profiling is essential - you can't optimize what you don't measure. I used JVisualVM and Java Flight Recorder to identify bottlenecks. In one case, I discovered that 60% of execution time was spent in a single method that was being called in a tight loop. Caching the result brought execution time down from 2 seconds to 200ms.

These optimizations aren't just academic - they translate directly to better user experience, lower infrastructure costs, and the ability to scale to larger workloads.`,
    date: "2026-01-10",
    tags: ["Java", "Performance", "Optimization"],
    readTime: "6 min read",
    url: "#"
  }
];

// Resume Data
export const resume = {
  summary: "Passionate Software Development Engineer with strong problem-solving skills and a keen interest in Machine Learning. Experienced in building scalable systems and intelligent solutions.",
  experience: [
    {
      role: "Software Development Intern",
      company: "Tech Company",
      period: "May 2025 - Aug 2025",
      description: "Worked on backend services, optimized API response times by 40%"
    }
  ],
  education: {
    degree: personalInfo.degree,
    institution: personalInfo.college,
    period: `${personalInfo.graduationYear - 4} - ${personalInfo.graduationYear}`,
    gpa: "07.55/10" // Update with your CGPA
  },
  achievements: [
    "Solved 500+ problems on LeetCode/CodeChef",
    "Built 10+ full-stack projects",
    "Achieved 94.5% accuracy on Fraud Detection ML model"
  ]
};
