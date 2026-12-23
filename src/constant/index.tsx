import {
  SiGmail,
  SiTypescript,
  SiTensorflow,
  SiChakraui,
  SiMongodb,
  SiPusher,
  SiExpress,
  SiPostgresql,
  SiSpringboot,
  SiMicrosoftazure,
} from "react-icons/si";
import {
  FaJs,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaJava,
} from "react-icons/fa";
import { FiFileText } from "react-icons/fi";
import { TbBrandNextjs } from "react-icons/tb";
import { Company } from "../types/company";

const menuLinks = [
  { name: "About Me", route: "/" },
  { name: "Experience", route: "/experience" },
  { name: "Projects", route: "/project" },
  { name: "GitHub", route: "/github" },
  { name: "Contact", route: "/contact" },
];

const githubUrl = "https://github.com/kev0921";
const email = "kevinh.hu@mail.utoronto.ca";

const siteConfig = {
  copyright: `Copyright © ${new Date().getFullYear()} Kevin Hu. All Rights Reserved.`,
  webringMember: "kevin-hu",
  url: "https://kevinhu04.netlify.app",
  description:
    "Portfolio of Kevin Hu, a software engineer and Computer Science student at the University of Toronto: experience, projects and contact details.",
  author: {
    name: "Kevin Hu",
    avatar: "/profile_picture.png",
    bio: "Software engineer intern exploring new technologies and frameworks. In my free time, I enjoy basketball, running, and music.",
    email,
    accounts: [
      {
        url: githubUrl,
        icon: <FaGithub />,
        name: "GitHub",
        type: "gray",
      },
      {
        url: "https://www.linkedin.com/in/kevinhu04/",
        icon: <FaLinkedin />,
        name: "LinkedIn",
        type: "linkedin",
      },
      {
        url: "https://www.instagram.com/kevinhu04/",
        icon: <FaInstagram />,
        name: "Instagram",
        type: "pink",
      },
      {
        url: `mailto:${email}`,
        icon: <SiGmail />,
        name: "Email",
        type: "red",
      },
    ],
  },
};

const resume = {
  href: "/resume.pdf",
  icon: <FiFileText />,
  name: "Resume",
};

const techStacks = [
  {
    name: "Java",
    icon: <FaJava fontSize="20px" />,
    url: "https://www.java.com/",
  },
  {
    name: "Spring Boot",
    icon: <SiSpringboot fontSize="20px" />,
    url: "https://spring.io/projects/spring-boot",
  },
  {
    name: "Next.js",
    icon: <TbBrandNextjs fontSize="20px" />,
    url: "https://nextjs.org/",
  },
  {
    name: "TypeScript",
    icon: <SiTypescript fontSize="20px" />,
    url: "https://www.typescriptlang.org/",
  },
  {
    name: "TensorFlow",
    icon: <SiTensorflow fontSize="20px" />,
    url: "https://www.tensorflow.org/",
  },
  {
    name: "MongoDB",
    icon: <SiMongodb fontSize="20px" />,
    url: "https://www.mongodb.com/",
  },
  {
    name: "PostgreSQL",
    icon: <SiPostgresql fontSize="20px" />,
    url: "https://www.postgresql.org/",
  },
  {
    name: "Azure",
    icon: <SiMicrosoftazure fontSize="20px" />,
    url: "https://azure.microsoft.com/",
  },
];

const companies: Company[] = [
  {
    title: "Government of Ontario",
    alt: "Government of Ontario image",
    url: "https://www.ontario.ca/page/government-ontario",
    role: "Software Engineer Intern",
    skills: [
      "Java",
      "Spring Boot",
      "Microsoft SQL Server",
      "Next.js",
      "Azure",
      "SQL",
      "TypeScript",
      "Microsoft Entra ID",
      "JUnit",
    ],
    period: "Jan 2026 - Aug 2026",
    logo: "/GovernmentOntarioLogo.jpg",
    logoFill: true,
  },
  {
    title: "PointClickCare",
    alt: "PointClickCare image",
    url: "https://pointclickcare.com/",
    role: "Software Engineer Intern",
    skills: [
      "Java",
      "Spring Boot",
      "Microsoft SQL Server",
      "SQL",
      "React",
      "TypeScript",
      "GraphQL",
      "Power BI",
      "Jenkins",
      "JUnit",
    ],
    period: "May 2025 - Dec 2025",
    logo: "/pointClickCareLogo.png",
  },
  {
    title: "Mengalo",
    alt: "Mengalo image",
    url: "https://www.mengalo.com/",
    role: "Full Stack Developer",
    skills: [
      "React",
      "Tailwind CSS",
      "JavaScript",
      "PostgreSQL",
      "Node.js",
      "Express",
      "Jest",
      "Git",
    ],
    period: "Sep 2024 - Apr 2025",
    logo: "/mengaloLogo.png",
  },
  {
    title: "Digital Cloud Service Pte. Ltd.",
    alt: "Digital Cloud Service image",
    url: "http://www.cloud-service.com.cn/",
    role: "Software Developer Intern",
    skills: [
      "React",
      "Tailwind CSS",
      "JavaScript",
      "Vue",
      "Ant Design",
      "Swagger UI",
      "Git",
    ],
    period: "Jun 2024 - Aug 2024",
    logo: "/digitalCloudServiceLogo.png",
  },
  {
    title: "Orchard Family Dentistry",
    alt: "Orchard Family Dentistry image",
    url: "https://orchardfamilydentistry.ca/",
    role: "Software Developer",
    skills: ["React", "Tailwind CSS", "JavaScript", "Git"],
    period: "Jul 2023 - Mar 2024",
    logo: "/OrchardFamilyDentistryLogo.png",
  },
  {
    title: "Rotman Commerce Human Resources Association",
    alt: "RCHRA image",
    url: "https://www.rchumanresourcesassociation.ca/",
    role: "Web Developer",
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "React", "Git"],
    period: "Nov 2022 - Apr 2023",
    logo: "/uoftLogo.png",
  },
  {
    title: "RHHS Robotics",
    alt: "RHHS Robotics image",
    url: "https://rhhsstuco.ca/clubs",
    role: "General Executive",
    skills: ["Arduino", "C++"],
    period: "Oct 2021 - Apr 2022",
    logo: "/rhhsRobotics.png",
  },
  {
    title: "Trillium Woods",
    alt: "TWPS image",
    url: "http://www.yrdsb.ca/schools/trilliumwoods.ps/Pages/default.aspx",
    role: "Volunteer",
    skills: ["Communication", "Leadership", "Team Work", "Organization"],
    period: "Sep 2018 - Feb 2019",
    logo: "/yrdsbLogo.png",
  },
];

const educations: Company[] = [
  {
    title: "University of Toronto (UTSG)",
    alt: "utsg image",
    url: "https://www.utoronto.ca/",
    role: "Bachelor's Degree in Computer Science",
    skills: [
      "Data Structures & Algorithms",
      "Software Design",
      "OOP",
      "Software Tools and Systems Programming",
      "ASIP",
    ],
    period: "Sep 2022 - May 2027",
    logo: "/uoftLogo.png",
  },
];

const sideProjects = [
  {
    name: "Subhub",
    imageUrl: "/Subhub.png",
    alt: "Subhub",
    summary:
      "Subhub is a full-stack subletting platform that helps students find and post sublets. Users can browse listings, chat in real time, and manage their rental posts with ease.",
    link: "https://subhub.ca/",
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Tailwind CSS",
      "AWS",
      "Heroku",
      "Socket.IO",
    ],
  },
  {
    name: "Caspr",
    imageUrl: "/Caspr1.jpg",
    alt: "Caspr",
    summary:
      "Caspr (Causal Analysis and Structure Path Relationships) is a web application that empowers users to explore complex causal diagrams in an intuitive 3D environment.",
    link: "https://github.com/kev0921/Caspr/",
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "Firebase",
      "Three.js",
      "Tailwind CSS",
      "Jest",
    ],
  },
  {
    name: "GoodEats",
    imageUrl: "/GoodEats.png",
    alt: "GoodEats",
    summary:
      "GoodEats is an application that can determine the freshness of a fruit. It uses your device's camera to take a picture of the fruit and uses a machine learning model to determine the freshness of the fruit.",
    link: "https://github.com/kev0921/GoodEats",
    tech: ["Python", "Flask", "TensorFlow", "React"],
  },
  {
    name: "MyAudiobook",
    imageUrl: "/MyAudiobook.png",
    alt: "MyAudiobook",
    summary:
      "MyAudiobook enables users to easily convert text into audio. Users can type in or paste any text—whether it's from online articles, academic papers, or personal notes—and save it as a custom Audiobook object with a title of their choice.",
    link: "https://github.com/kev0921/MyAudiobook",
    tech: ["React", "Tailwind CSS", "MongoDB", "Express", "Node.js", "OpenAI"],
  },
  {
    name: "CSCShell",
    imageUrl: "/CSCShell.png",
    alt: "CSCShell",
    summary:
      "CSCShell is a shell similar to POSIX sh and BASH. It supports common functions such as comments, variable assignment and usage, script execution, cd commands, using system calls to start executables, file redirection, piping, and more.",
    link: "https://github.com/kev0921/CSCShell",
    tech: ["C"],
  },
  {
    name: "TextMe",
    imageUrl: "/text-me.png",
    alt: "TextMe",
    summary:
      "TextMe is a full stack chat app. Users can create their own account using their Google account, add friends, and chat in real time with their friends.",
    link: "https://github.com/kev0921/text-me",
    tech: [
      "TypeScript",
      "Upstash Redis",
      "React",
      "Next.js",
      "Node.js",
      "NextAuth.js",
      "Tailwind CSS",
      "Pusher",
    ],
  },
  {
    name: "MyRecipeMate",
    imageUrl: "/MyRecipeMate.png",
    alt: "MyRecipeMate",
    summary:
      "MyRecipeMate is a recipe organizer application. Users can create their own accounts to save and organize recipes from a large database of popular recipes",
    link: "https://github.com/pratzyushd/csc207-course-project",
    tech: ["Java", "Swing"],
  },
  {
    name: "MelodyMatch",
    imageUrl: "/MelodyMatch.png",
    alt: "MelodyMatch",
    summary:
      "MelodyMatch is a Spotify song recommendation app. Connect your Spotify account to our app and, with a click of a button, generate a list of songs that are tailored to your preferences.",
    link: "https://github.com/Manal-jpg/csc111-group-project",
    tech: ["Python", "Spotipy", "Tkinter", "Bottle"],
  },
  {
    name: "Dental Clinic Website",
    imageUrl: "/DentistWebsite.png",
    alt: "Dental Clinic Website",
    summary:
      "This is the website I created with a team of web developers for the Orchard Family Dentistry clinic. This website allows patients to book dental appointments, learn more about dental treatments, and more.",
    link: "https://github.com/kev0921/orchard-family-dentistry-website",
    tech: ["React", "Tailwind CSS", "JavaScript"],
  },
  {
    name: "HomeworkPal",
    imageUrl: "/HomeworkPal.png",
    alt: "HomeworkPal",
    summary:
      "HomeworkPal is a homework task tracker. It allows users to create their own accounts and save and create their own tasks and track the completion of those tasks.",
    link: "https://github.com/kev0921/Homework-Pal",
    tech: ["TypeScript", "MongoDB", "Express", "React", "Node.js", "Chakra UI"],
  },
  {
    name: "Portfolio Website",
    imageUrl: "/PortfolioWebsite.png",
    alt: "Portfolio Website",
    summary:
      "My portfolio website where I illustrate all my projects, work experiences, and some cool information about myself",
    link: "https://github.com/kev0921/portfolio",
    tech: [
      "TypeScript",
      "Next.js",
      "React",
      "Chakra UI",
      "Spotify API",
      "GitHub API",
    ],
  },
  {
    name: "Club Website",
    imageUrl: "/ClubWebsite.png",
    alt: "Club Website",
    summary:
      "This is the website I created with a team of web developers for the RCHRA club at UofT. This website provides information on upcoming club events, information about the club, and more.",
    link: "https://github.com/jaeyonglee3/RCHRA-Website",
    tech: ["JavaScript", "Bootstrap", "CSS", "HTML", "React"],
  },
  {
    name: "Maze Solver Robot",
    imageUrl: "/MazeSolverRobot.png",
    alt: "Maze Solver Robot",
    summary:
      "Using Arduino robot parts and the Arduino IDE, I created a robot that is able to solve simple mazes using data gathered by its ultrasonic sensor.",
    // ADD A THE CODE FOR THE MAZE SOLVER ROBOT TO A GITHUB REPO AND ADD THE GITHUB LINK HERE
    tech: ["C++", "Arduino"],
  },
];

export {
  menuLinks,
  techStacks,
  siteConfig,
  githubUrl,
  resume,
  companies,
  educations,
  sideProjects,
};
