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
   
  ],
  projects: [
    {
      title: "Postal Hub",
      href: "https://www.postalhub.my",
      dates: "Jan 2024 - Feb 2024",
      active: true,
      description:
        "With the release of the [OpenAI GPT Store](https://openai.com/blog/introducing-the-gpt-store), I decided to build a SaaS which allows users to collect email addresses from their GPT users. This is a great way to build an audience and monetize your GPT API usage.",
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
          type: "Admin",
          href: "https://lms.postalhub.my",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "User",
          href: "https://tracker.postalhub.my",
          icon: <Icons.globe className="size-3" />,
        },
         {
          type: "Play Store",
          href: "https://abc.xyz",
          icon: <Icons.globe className="size-3" />,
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
        "Designed, developed and sold animated UI components for developers.",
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
          type: "Website",
          href: "https://magicui.design",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/magicuidesign/magicui",
          icon: <Icons.github className="size-3" />,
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
        "Developed an AI Customer Support Chatbot which automatically responds to customer support tickets using the latest GPT models.",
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
          type: "Website",
          href: "https://automatic.chat",
          icon: <Icons.globe className="size-3" />,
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
        "Developed an open-source logging and analytics platform for OpenAI: Log your ChatGPT API requests, analyze costs, and improve your prompts.",
      technologies: [
        "Hosting",
        "Web Development",
        "CMS",
        "Cloud Services",
      ],
      links: [
        {
          type: "Website",
          href: "https://llm.report",
          icon: <Icons.globe className="size-3" />,
        },
       
      ],
      image: "",
      video: "https://cdn.llm.report/openai-demo.mp4",
    },
    
  ],
  hackathons: [
    {
      title: "Insight (Open project)",
      dates: "August 21st, 2025 - Now (Ongoing)",
      location: "Selangor Malaysia",
      description: "Improved PocketDoc and submitted to online competition",
      image:
        "#",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Live Demo",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
     {
      title: "SELIA+",
      dates: "July 1st, 2025 - August 30th, 2025",
      location: "Selangor Malaysia",
      description: "Improved PocketDoc and submitted to online competition",
      image:
        "/selia_plus.webp",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Live Demo",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
    {
      title: "ADHTP Psychoanalysis using Gemini | Google's Solution Challange APAC",
      dates: "May 19th - 21st, 2025",
      location: "Asia Pacific",
      description: "Improved PocketDoc and submitted to online competition",
      image:
        "/solution_challenge.webp",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Live Demo",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
     {
      title: "Pengembara Nomad",
      dates: "July 1st, 2025 - August 30th, 2024",
      location: "Selangor, Malaysia",
      description: "Improved PocketDoc and submitted to online competition",
      image:
        "/pengembara_nomad.webp",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Live Demo",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
     {
      title: "Campus Postal Hub",
      dates: "September, 2024 - Now (Ongoing)",
      location: "Perak, Malaysia",
      description: "Improved PocketDoc and submitted to online competition",
      image:
        "/postal_hub.webp",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
        },
        {
          title: "Google Play Store",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
    {
      title: "STEMXplore",
      dates: "January, 2024",
      location: "Universiti Teknologi PETRONAS",
      description: "Improved PocketDoc and submitted to online competition",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/make-school-hackathon.png",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Live Demo",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
    {
      title: "FloodML | Engineering Team Project",
      dates: "May - August, 2023",
      location: "Universiti Teknologi PETRONAS",
      description: "Improved PocketDoc and submitted to online competition",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/make-school-hackathon.png",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
        
      ],
    },
    {
      title: "UAssist",
      dates: "2023",
      location: "Universiti Teknologi PETRONAS",
      description: "Improved PocketDoc and submitted to online competition",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/make-school-hackathon.png",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Live Demo",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
    {
      title: "ULive",
      dates: "2023",
      location: "Universiti Teknologi PETRONAS",
      description: "Improved PocketDoc and submitted to online competition",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/make-school-hackathon.png",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Live Demo",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
    {
      title: "Inter V",
      dates: "2017",
      location: "Muar, Johor",
      description: "Improved PocketDoc and submitted to online competition",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/make-school-hackathon.png",
      //win: "Top 10 Finalist | Honourable Mention",
      links: [
       
      ],
    },
   
   
  ],
} as const;
