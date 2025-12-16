import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Haqim Haslee",
  initials: "HH",
  url: "https://haqimhaslee.my",
  location: "San Francisco, CA",
  locationLink: "https://www.google.com/maps/place/sanfrancisco",
  description:
    "Software Engineer building things that make a difference in people's lives.",
  summary:
    "I am a dedicated [Software Engineering student](). My expertise in app and web development has been cultivated through extensive freelance work, where [I have successfully delivered a variety of projects for clients](). I am also committed to collaborative development, demonstrated by my [active participation in several open-source projects.]()\n\nIn mid-2025, I transitioned from a freelancer [to an entrepreneur by founding Qim Lab](), a company focused on providing professional software, system, and application development services.",
  avatarUrl: "/me.webp",
  skills: [
    "Flutter",
    "Dart",
    "React",
    "Next.js",
    "Typescript",
    "Node.js",
    "Python",
    "Java",
    "C++",
    "Google Cloud Console",
    "Gemini",
    "Firebase",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "haqimhaslee26@gmail.com",
    tel: "+60107114177",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/haqimhaslee",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/haqim-haslee/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/haqim_haslee",
        icon: Icons.x,

        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://www.youtube.com/@haqimhaslee",
        icon: Icons.youtube,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:haqimhaslee26@gmail.com",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [



    {
      company: "Qim Lab ",
      href: "https://qimlab.web.app",
      badges: [],
      location: "Selangor, Malaysia",
      title: "Founder/Manager @ Qim Lab",
      logoUrl: "/qim_lab.webp",
      start: "March 2025",
      end: "Now",
      description:
        "Founded and managed Qim Lab, a company offering software and system development, managed development services, and technical training. My responsibilities encompassed all aspects of the business, including development, project management, and strategic planning.",
    },
    {
      company: "Pengembara Nomad",
      href: "https://www.pengembaranomad.com.my",
      badges: [],
      location: "Selangor, Malaysia",
      title: "Web Developer (Contract)",
      logoUrl: "/pengembara_nomad.webp",
      start: "July 2024",
      end: "August 2024",
      description:
        "Developed website for Pengembara Nomad, a startup focused on travel. My role involved the full-stack development of their official website, from initial web design to managing hosting, domain, and cloud services. The project was a success, culminating in the site's high ranking at the Malaysia Website Award (MWA) 2024, where its elegant UI and robust blogging capabilities surpassed the online presence of established organizations like Permodalan Nasional Berhad (PNB).",
    },
    {
      company: "Campus Postal Hub",
      href: "https://www.postalhub.my",
      badges: [],
      location: "Perak, Malaysia",
      title: "Full Stack Developer (Contract)",
      logoUrl: "/postal_hub.webp",
      start: "October 2024",
      end: "March 2025",
      description:
        "Full Stack Developer for Campus Postal Hub and I was responsible for the end-to-end development of their web and mobile applications. My key accomplishment was a complete system overhaul that resulted in a 145% performance improvement over the previous system. I also successfully developed and published the company's official mobile app on Google Play. My work involved leveraging the Flutter framework for cross-platform development, utilizing Firestore for real-time data management, and integrating the Gemini AI to create an AI-powered help center.",
    },
  ],
  education: [
    {
      school: "Universiti Tenaga Nasional (UNITEN)",
      href: "https://www.uniten.edu.my/",
      degree: "Bachelor's Degree of Software Engineering",
      logoUrl: "/uniten.webp",
      start: "2025",
      end: "Now",
    },
    {
      school: "Universiti Teknologi PETRONAS (UTP)",
      href: "https://www.utp.edu.my/",
      degree: "Bachelor's Degree of Computer Engineering",
      logoUrl: "/utp.webp",
      start: "2021",
      end: "2024",
    },
    {
      school: "Universiti Teknologi PETRONAS (UTP)",
      href: "https://www.utp.edu.my/",
      degree: "Foundation",
      logoUrl: "/utp.webp",
      start: "2020",
      end: "2021",
    },
    {
      school: "Maktab Rendah Sains MARA, Muar",
      href: "https://muar.mrsm.edu.my/",
      degree: "Secondary School",
      logoUrl: "/mrsm.webp",
      start: "2015",
      end: "2019",
    },

  ],
  projects: [
    {
      title: "MyMET",
      href: "https://mymet.qimlab.my",
      dates: "Aug 2025 - Now",
      active: true,
      description:
      "[MyMET](https://mymet.qimlab.my) is a centralized hub for near real-time weather, space weather, and earthquake tracking. Available on the [Play Store](https://play.google.com/store/apps/details?id=com.qimlab.my_met&hl=en), it aggregates reliable data from [NASA](https://www.nasa.gov/), [USGS](https://www.usgs.gov/), [EMSC](https://www.emsc-csem.org/), [MET Malaysia](https://www.met.gov.my/), and [MET Norway](https://www.met.no/). This project aims to make vital environmental safety insights completely free and accessible to those who need them."
        ,
      technologies: [
        "Firebase",
        "Material Design 3",
        "JavaScript",
        "Flutter",
        "Google Cloud Console",
      ],
      links: [
        {
          type: "Web",
          href: "https://mymet.qimlab.my",
          icon: <Icons.globe className="size-4" />,
        },

        {
          type: "Play Store",
          href: "https://play.google.com/store/apps/details?id=com.qimlab.my_met&hl=en",
          icon: <Icons.globe className="size-4" />,
        },
      ],
      image: "",
      video:
        "https://firebasestorage.googleapis.com/v0/b/haqim-haslee.appspot.com/o/portfolio_video_banner_loop%2Fmy_met_loop.mp4?alt=media&token=98a94e13-fc4a-4105-9349-3f0619ddef8c",
    },
    {
      title: "Postal Hub",
      href: "https://www.postalhub.my",
      dates: "May 2023 - Now",
      active: true,
      description:
        "Full-stack centralized warehouse management system for a postal hub. I developed this using the [Flutter](https://flutter.dev/) framework and [Google Cloud](https://cloud.google.com) technologies to ensure a smooth, secure, and scalable system. The project includes a 'super app' that offers extra services, demonstrating my ability to build modern, feature-rich applications that meet the latest industry standards.",
      technologies: [
        "Firebase",
        "Material Design 3",
        "JavaScript",
        "Flutter",
        "Gemini",
        "Google Cloud Console",
      ],
      links: [
        {
          type: "Web",
          href: "https://www.postalhub.my",
          icon: <Icons.globe className="size-4" />,
        },

        {
          type: "Play Store",
          href: "https://play.google.com/store/apps/details?id=com.postalhub.tracker&hl=en",
          icon: <Icons.globe className="size-4" />,
        },
      ],
      image: "",
      video:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/chat-collect.mp4",
    },
    {
      title: "SELIA+",
      href: "https://magicui.design",
      dates: "June 2025 - August 2025",
      active: true,
      description:
        "A system that leverages on-device machine learning with [TensorFlow Lite](https://ai.google.dev/edge/litert) for face recognition. The system securely records student attendance as they enter and leave school, stored in a [Google Cloud](). It automatically notifies parents or guardians, enhancing student safety and streamlining administrative tasks.",
      technologies: [
        "Firebase",
        "Material Design 3",
        "JavaScript",
        "Flutter",
        "TensorFlow",
        "Face Recognition API",
        "Google Cloud Console",

      ],
      links: [
        {
          type: "Web",
          href: "https://selia-plus.web.app/",
          icon: <Icons.globe className="size-4" />,
        },
        {
          type: "Source",
          href: "https://github.com/haqimhaslee/SELIA-Plus",
          icon: <Icons.github className="size-4" />,
        },
      ],
      image: "",
      video: "https://cdn.magicui.design/bento-grid.mp4",
    },
    {
      title: "ADHTP Gemini Psychoanalysis",
      href: "https://automatic.chat",
      dates: "April 2023 - March 2024",
      active: true,
      description:
        "Developed for the [Google Solution Challenge APAC](https://vision.hack2skill.com/event/apacsolutionchallenge?utm_source=hack2skill&utm_medium=homepage), utilizes the [Gemini API](https://aistudio.google.com) for psychoanalysis tool to [ADHTP (Art Drawing-House Tree Person)](https://www.researchgate.net/publication/334258824_Development_Validity_and_Reliability_of_the_Art_Drawing_House-Tree-Person_AD-HTP_Module_among_the_Counselors_in_Malaysia) drawings to provide mental health insights. Also featuring AI Chatbot for mental health support and an integrated [DASS21 (Depression, Anxiety, and Stress Scales) test](https://ujianpsikologi.jpm.gov.my/ujian.ujianDass) to provide comprehensive analysis to respondents.",
      technologies: [
        "Firebase",
        "Material Design 3",
        "JavaScript",
        "Flutter",
        "Gemini",
        "Face Recognition API",
        "Google Cloud Console",
      ],
      links: [
        {
          type: "Web",
          href: "https://adhtp-general-analysis.web.app/",
          icon: <Icons.globe className="size-4" />,
        },
        {
          type: "Source",
          href: "https://github.com/haqimhaslee/adhtp_general_analysis",
          icon: <Icons.github className="size-4" />,
        },
      ],
      image: "",
      video:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/automatic-chat.mp4",
    },
    {
      title: "Pengembara Nomad",
      href: "https://llm.report",
      dates: "July 2024 - August 2024",
      active: true,
      description:
        "Business website developed to unite traveler communities. The platform serves as a hub for travelers to share experiences and knowledge, with the goal of creating more knowledgeable and responsible explorers. I was responsible for the entire setup, including [domain](https://www.exabytes.my/) and [hosting services](https://www.wix.com/free/web-hosting), and integrated a blog/article feature to facilitate the sharing of high-quality travel content.",
      technologies: [
        "Hosting",
        "Web Development",
        "CMS",
        "Cloud Services",
      ],
      links: [
        {
          type: "Web",
          href: "https://www.pengembaranomad.com.my/",
          icon: <Icons.globe className="size-4" />,
        },

      ],
      image: "",
      video: "https://firebasestorage.googleapis.com/v0/b/haqim-haslee.appspot.com/o/portfolio_video_banner_loop%2Fpengembara_nomad_loop.mp4?alt=media&token=fbc57633-e2c4-4059-9976-d2aa48cae067",
    },

  ],
  hackathons: [
    {
      title: "MyMET",
      dates: "August 21st, 2025 - Now (Ongoing)",
      location: "Malaysia",
      description: "A centralized hub for near real-time weather, space weather, and earthquake tracking. This project aims to make vital environmental safety insights completely free and accessible to those who need them.",
      image:
        "/my_met.webp",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [

        {
          title: "Download (Play Store)",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://play.google.com/store/apps/details?id=com.qimlab.my_met",
        },
        {
          title: "More Info",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://mymet.qimlab.my",
        },
      ],
    },
    {
      title: "SELIA+",
      dates: "July 1st, 2025 - August 30th, 2025",
      location: "Selangor Malaysia",
      description: "Developed SELIA+, a face recognition system for SMKSAAS to improve student safety by logging student entry and exit.",
      image:
        "/selia_plus.webp",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [

        {
          title: "Parent Panel",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://selia-plus.web.app/",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/haqimhaslee/SELIA-Plus",
        },
        {
          title: "Source (Production)",
          icon: <Icons.googleDrive className="h-4 w-4" />,
          href: "",
        },
      ],
    },
    {
      title: "ADHTP Psychoanalysis using Gemini | Google's Solution Challange APAC",
      dates: "May 19th - 21st, 2025",
      location: "Asia Pacific",
      description: "Developed an AI-powered system using the Gemini API to perform psychoanalysis on ADHTP drawings, analyzing key psychological indicators.",
      image:
        "/solution_challenge.webp",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Web",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://adhtp-general-analysis.web.app/",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/haqimhaslee/adhtp_general_analysis",
        },
      ],
    },
    {
      title: "Pengembara Nomad",
      dates: "July 1st, 2025 - August 30th, 2024",
      location: "Selangor, Malaysia",
      description: "Developed a website that gathers a community of travelers to share global knowledge and experiences for the benefit of their country.",
      image:
        "/pengembara_nomad.webp",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://www.pengembaranomad.com.my/",
        },

      ],
    },
    {
      title: "Campus Postal Hub",
      dates: "May, 2023 - Now (Ongoing)",
      location: "Perak, Malaysia",
      description: "Developed a centralized system (under Qim Lab) for campus postal services, including a warehouse management platform and a super app for users.",
      image:
        "/postal_hub.webp",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://www.postalhub.my",
        },
        {
          title: "Google Play Store",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://play.google.com/store/apps/details?id=com.postalhub.tracker&hl=en",
        },

      ],
    },
    {
      title: "STEMXplore",
      dates: "January, 2024",
      location: "Universiti Teknologi PETRONAS",
      description: "A CSR program exposing high school students to STEM with an AI chatbot powered by the Gemini API for subject learning.",
      image:
        "/stemxplore.webp",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Web",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://stemxplore-utp.web.app/",
        },
        {
          title: "YouTube",
          icon: <Icons.youtube className="h-4 w-4" />,
          href: "https://www.youtube.com/@UTPSTEMXplore",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/haqimhaslee/stemxplore",
        },
      ],
    },
    {
      title: "FloodML | Engineering Team Project",
      dates: "May - August, 2023",
      location: "Universiti Teknologi PETRONAS",
      description: "A university project for a flood prediction system, utilizing TensorFlow and open weather data to forecast potential floods.",
      image:
        "/utp.webp",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Web",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://etp-group1.web.app/",
        },
      ],
    },
    {
      title: "UAssist",
      dates: "2023",
      location: "Universiti Teknologi PETRONAS",
      description: "Developed an AI chatbot powered by the Gemini API to be the central information hub for university staff and students.",
      image:
        "/utp.webp",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [

        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/haqimhaslee/uassist",
        },
      ],
    },
    {
      title: "ULive",
      dates: "2023",
      location: "Universiti Teknologi PETRONAS",
      description: "Developed a super app that centralizes all university functions—from student profiles and courses to a help center—into a single platform.",
      image:
        "/utp.webp",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/haqimhaslee/utpinme",
        },
        {
          title: "Figma",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://www.figma.com/proto/6J041Adg39t6FeDyQukwJx/App-Design-Example?node-id=50995-3235&starting-point-node-id=50995%3A3235",
        },
      ],
    },
    {
      title: "Inter V",
      dates: "2017",
      location: "Muar, Johor",
      description: "Developed an immersive VR learning application for science students, allowing them to safely conduct dangerous experiments in a simulated environment.",
      image:
        "/mrsm.webp",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [

      ],
    },


  ],
} as const;
