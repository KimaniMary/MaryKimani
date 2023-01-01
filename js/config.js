// Profile Configuration
// This file contains all customizable profile data
// To create a new profile, simply update the values in this object

const profileConfig = {
    // Personal Information
    name: "Mary Kimani",
    title: "Data Scientist",
    subtitle: "Open Source Contributor | 🏳️‍🌈 LGBTQI Tech Ambassador",
    location: "Botswana",
    email: "kimanimmarykm@outlook.com",
    phone: "", // Removed as requested
    
    // Education
    education: {
        institution: "Botswana",
        degree: "Masters in Data Science",
        status: "Completed"
    },
    
    // Current Work/Experience
    currentWork: {
        show: false, // Set to true if you want to show current work
        company: "",
        description: "",
        link: ""
    },
    
    // Skills and Technologies
    skills: [
        "Python",
        "R",
        "Machine Learning",
        "Deep Learning",
        "Data Engineering",
        "Kubernetes",
        "Docker",
        "MLOps",
        "AWS Cloud",
        "Azure Cloud",
        "GCP",
        "Apache Spark",
        "Hadoop",
        "TensorFlow",
        "PyTorch",
        "Scikit-learn",
        "Pandas",
        "NumPy",
        "SQL",
        "NoSQL",
        "Data Pipelines",
        "Kubeflow",
        "Helm Charts",
        "Git/GitHub",
        "Jupyter Notebooks",
        "Data Visualization",
        "Statistical Analysis",
        "Cloud ML Services"
    ],
    
    // Experience (years calculation)
    experience: {
        startDate: "January 1 2020 00:00", // Format: "Month Day Year HH:MM"
        show: true
    },
    
    // Interests/Hobbies
    interests: [
        "Open Source Contributions",
        "Data Science & Machine Learning",
        "Cloud Computing & Kubernetes",
        "MLOps & Model Deployment",
        "LGBTQI+ Tech Advocacy",
        "Diversity & Inclusion in Tech",
        "Data Engineering",
        "Big Data Analytics"
    ],
    
    // Social Media Links
    social: {
        github: "https://github.com/KimaniMary",
        linkedin: "", // Add if available
        medium: "", // Add if available
        twitter: "", // Add if available
        email: "kimanimmarykm@outlook.com"
    },
    
    // Open Source Contributions
    openSource: {
        highlight: true,
        description: "Active contributor to Kubernetes and data science projects. Contributing to projects like client-go, argo-cd, kubespray, and rook - focusing on cloud-native data science and ML workloads",
        projects: [
            {
                name: "client-go",
                description: "Contributing to Kubernetes Go client library - enabling better integration of data science workloads with Kubernetes",
                link: "https://github.com/KimaniMary/client-go"
            },
            {
                name: "argo-cd",
                description: "Contributing to ArgoCD for declarative continuous deployment - supporting ML model deployment pipelines",
                link: "https://github.com/KimaniMary/argo-cd"
            },
            {
                name: "kubespray",
                description: "Contributing to Kubernetes deployment automation - helping deploy production-ready clusters for data science workloads",
                link: "https://github.com/KimaniMary/kubespray"
            },
            {
                name: "rook",
                description: "Contributing to Rook storage orchestration for Kubernetes - supporting data storage solutions for ML pipelines",
                link: "https://github.com/KimaniMary/rook"
            }
        ]
    },
    
    // Typed.js Terminal Messages
    terminal: {
        skillSetQuestion: "Skill Set?",
        experienceQuestion: "Experience?",
        interestsQuestion: "My Interests?",
        coolStuffQuestion: "Open Source Contributions?"
    },
    
    // SEO Meta Tags
    seo: {
        description: "Mary Kimani, Data Scientist specializing in Cloud Computing, Kubernetes, and Machine Learning. Masters in Data Science from Botswana. LGBTQI tech ambassador and open source contributor.",
        keywords: "Mary Kimani, Data Scientist, Data Science, Machine Learning, Cloud Computing, Kubernetes, MLOps, Python, AWS, Azure, GCP, Open Source, LGBTQI Tech Ambassador, Botswana, ML Engineering",
        author: "Mary Kimani"
    },
    
    // Additional Info
    additionalInfo: "Passionate about leveraging data science and machine learning in cloud-native environments. Committed to promoting diversity and inclusion in tech as an LGBTQI tech ambassador. Active contributor to open source projects focusing on Kubernetes and data science ecosystems."
};

