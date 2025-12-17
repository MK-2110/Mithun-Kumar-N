export const resumeData = {
    header: {
        name: "Mithun Kumar N",
        role: "Application Developer",
        contact: {
            phone: "+91 8248963683",
            email: "mithuncs1160@gmail.com",
            linkedin: "linkedin.com/in/Mithun-mk",
            github: "MK-2110"
        }
    },
    overview: {
        education: {
            institution: "St. Joseph’s Institute Of Technology",
            degree: "Bachelor Of Engineering • Computer Science",
            year: "2021 - 2025",
            grade: "CGPA: 7.50/10"
        }
    },
    skills: [
        { category: "Languages", items: ["Java", "Python", "JavaScript", "SQL"] },
        { category: "Web & Full Stack", items: ["React.js", "Node.js", "HTML", "CSS"] },
        { category: "Backend", items: ["Spring Boot", "Hibernate/JPA"] },
        { category: "Databases", items: ["MySQL", "MongoDB"] },
        { category: "Tools", items: ["Git", "GitHub", "Postman", "Docker", "VS Code"] },
        { category: "Design", items: ["Figma", "Wireframing"] }
    ],
    experience: [
        {
            role: "Application Developer",
            company: "ALAMATICZ SOLUTIONS",
            period: "Jan 2025 – Present",
            description: "Owning company-driven problem statements, prototyping internal tools, experimenting with AI workflows, and Pega platform exposure."
        },
        {
            role: "Application Developer Intern",
            company: "Qpo Cabs",
            period: "Jun 2024 – Dec 2024",
            description: "Engineered modular mobile features (25% delivery consistency boost), Integrated map APIs (30% navigation accuracy improvement)."
        },
        {
            role: "Flutter Developer Intern",
            company: "AppSphere",
            period: "Dec 2023 – Feb 2024",
            description: "Delivered mobile modules, improved UI responsiveness, integrated Google Maps & Firebase."
        },
        {
            role: "UI/UX Designer Intern",
            company: "Velozity Global Solutions",
            period: "May 2023",
            description: "Facilitated design reviews, created wireframes, produced high-fidelity mockups."
        }
    ],
    projects: [
        {
            id: "rescue-rover",
            name: "Rescue Rover",
            subtitle: "Intelligent Emergency Response & Ambulance Dispatch System",
            tech: "Java (Spring Boot), Python, Machine Learning, OCR, Google Maps",
            details: "A dual-application platform (SOS + Driver) optimizing ambulance response times.",
            longDescription: [
                "Designed and developed a dual-application emergency response platform (SOS App + Driver/Ambulance App) similar to Uber/Ola for ambulances.",
                "Implemented an SOS-trigger mechanism that broadcasts accident alerts to nearby ambulance drivers using real-time geolocation.",
                "Enabled driver-side request acceptance and navigation to accident locations.",
                "Designed a paramedic-driven patient assessment workflow, where medical condition details determine hospital tier selection.",
                "Built automatic rerouting logic to the nearest suitable Tier-based hospital using live traffic data.",
                "Integrated OCR-based vehicle identification and ML logic to support traffic clearance and decision-making.",
                "Reduced ambulance response time from 8–20 minutes during testing."
            ],
            achievements: ["Awarded Best Innovative Project by the Computer Society of India (CSI)", "Ranked in top positions across national hackathons"],
            flagship: true
        },
        {
            id: "brain-tumor-detection",
            name: "Brain Tumor Detection System",
            subtitle: "AI-Powered Medical Imaging Application",
            tech: "Flutter, TensorFlow Lite, Google ML Kit, SQLite",
            details: "Mobile healthcare app for detecting brain tumors from MRI scans using on-device ML.",
            longDescription: [
                "Developed a mobile healthcare application to detect brain tumors from MRI scans using machine learning.",
                "Implemented image processing pipelines for medical image analysis.",
                "Integrated TensorFlow Lite and Google ML Kit for on-device inference.",
                "Stored patient medical history securely using SQLite.",
                "Improved diagnostic support through automated analysis."
            ]
        },
        {
            id: "parkmate",
            name: "ParkMate",
            subtitle: "Smart Parking Management System",
            tech: "Python, SQL, Flutter, Google Maps, HTML/CSS/JS",
            details: "AI-enabled parking solution using license plate recognition and automated access control.",
            longDescription: [
                "Built an AI-enabled smart parking solution using license plate recognition.",
                "Automated parking entry/exit and owner data retrieval.",
                "Integrated Google Maps for parking navigation and location tracking.",
                "Designed role-based parking management workflows."
            ],
            achievements: ["Achieved 3rd place in Startup TN Hackathon", "2nd place in CICS Ideathon for innovation"]
        },
        {
            id: "travelstory",
            name: "TravelStory",
            subtitle: "Travel Memory Portfolio Platform",
            tech: "MongoDB, React, Node.js",
            details: "Full-stack MERN application for documenting and sharing personal travel experiences.",
            longDescription: [
                "Developed a full-stack MERN application for creating personalized travel memory portfolios.",
                "Implemented secure user authentication and profile management.",
                "Enabled users to upload photos, tag locations, and document travel experiences.",
                "Designed an interactive UI for enhanced storytelling and engagement."
            ]
        },
        {
            id: "drone-landmine",
            name: "Integrated Drone Solutions",
            subtitle: "Landmine Detection System",
            tech: "Drone Technology, Sensors, Image Processing, ML",
            details: "Autonomous drone system integrating sensor fusion to map hazardous underground landmines.",
            longDescription: [
                "Developed an autonomous drone-based system to detect and map underground landmines.",
                "Integrated sensor fusion and image processing techniques for hazard detection.",
                "Enhanced safety in high-risk zones by eliminating manual inspection.",
                "Published research paper in an IEEE conference, demonstrating accuracy and real-world applicability."
            ],
            achievements: ["Published research paper in an IEEE conference"]
        },
        {
            id: "sports-booking",
            name: "Sports Booking Application",
            subtitle: "Turf & Ground Management Platform",
            tech: "Java (Spring Boot), React, MySQL, Postman",
            details: "Full-stack booking platform for sports grounds with user, owner, and admin modules.",
            longDescription: [
                "Built a full-stack sports ground and turf booking platform.",
                "Designed separate modules for users, turf owners, and ground administrators.",
                "Implemented RESTful APIs using Spring Boot and tested using Postman.",
                "Integrated MySQL for persistent data storage and booking management.",
                "Developed a responsive React-based frontend."
            ]
        },
        {
            id: "ui-ux-design",
            name: "Creative UI/UX Design Projects",
            subtitle: "User-Centric Interface Designs",
            tech: "Figma",
            details: "Collection of high-fidelity prototypes and wireframes focusing on accessibility.",
            longDescription: [
                "Designed modern, user-centric application interfaces focusing on accessibility and responsiveness.",
                "Created wireframes, prototypes, and high-fidelity UI designs.",
                "Built a personal portfolio website showcasing projects and design work."
            ]
        }
    ],
    achievements: [
        "Best Innovative Project Award (CSI) — Rescue Rover",
        "Top 5 — National Level 24-hour Hackathon (GNCE Hyderabad)",
        "3rd place — Startup TN Hackathon (ParkMate)",
        "2nd place — CICS Ideathon (ParkMate)",
        "IEEE Paper: Integrated Drone Solutions for Landmine Detection",
        "IEEE Paper: Deepfake Detection using ConvNets3D"
    ]
};
