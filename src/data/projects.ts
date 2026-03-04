export interface Project {
    id: number;
    title: string;
    description: string;
    technologies: string[];
    image?: string;
    link?: string;
    github?: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "GrocEye: Groceries Object Identifier for Blind Person",
        description: "Final Year Project focused on real-time grocery item recognition for blind and visually impaired users. The mobile app uses CameraX and TensorFlow Lite (YOLO) for object detection, combined with Text-to-Speech (TTS) for instant audio feedback. Includes dataset management, secure user authentication, and structured data handling for improved accessibility.",
        technologies: ["Android", "Flutter", "Firebase", "TensorFlow", "YOLO", "CameraX", "Text-to-Speech"],
        image: "/groceye.png",
        link: "#",
        github: "https://github.com/romsae95"
    },
    {
        id: 2,
        title: "CaterEase: Catering Booking System",
        description: "A web-based catering booking system developed using PHP and MySQL. The platform allows customers to browse catering packages, submit event bookings, and track order status. Includes secure user authentication, admin dashboard management, and database-driven order processing for efficient customer and booking management.",
        technologies: ["PHP", "HTML", "CSS", "MySQL", "JavaScript"],
        image: "/caterease.png",
        link: "#",
        github: "https://github.com/romsae95"
    },
    {
        id: 3,
        title: "CNN Animal Classification System",
        description: "A deep learning project that implements a Convolutional Neural Network (STON, CNN) model to classify animal images into multiple categories. The system includes dataset preprocessing, data augmentation, model training, validation, and performance evaluation using accuracy and loss metrics. Developed using TensorFlow and Keras for supervised image classification.",
        technologies: ["Python", "TensorFlow", "Keras", "CNN", "NumPy", "Matplotlib"],
        link: "#",
        github: "https://github.com/romsae95"
    }
];
