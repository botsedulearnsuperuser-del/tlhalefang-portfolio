export const navItems = [
  { name: "About", link: "#about" },
  { name: "Gallery", link: "/gallery" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
  { name: "Download CV", link: "/Tlhalefang_Ntshilane_CV.pdf", btn: true },
];

export const gridItems = [
  {
    id: 1,
    title: "I document every finding clearly and report it honestly ",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/incident-response-report.jpg",
    stackedImg: true,
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm open to remote roles and relocation",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My core skills",
    description: "I keep sharpening them",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Self taught developer with a passion for security.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title: "Currently open to full time roles",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to work together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "Incident Response & Containment",
    des: "Triaging alerts, containing live threats and documenting every step from detection to recovery.",
    img: "/project-incident-response.png",
    cover: true,
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/fm.svg"],
    link: "https://irpaakanyo.co.bw",
  },
  {
    id: 2,
    title: "Threat Intelligence Dashboard",
    des: "A dashboard that collects indicators of compromise and turns raw feeds into readable risk briefs.",
    img: "/project-threat-intel.png",
    cover: true,
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/stream.svg", "/c.svg"],
    link: "https://threatinteltlhagiso.co.bw",
  },
  {
    id: 3,
    title: "Digital Forensics Case Study",
    des: "A case study covering evidence acquisition, chain of custody and reporting for a simulated breach.",
    img: "/project-forensics.jpg",
    cover: true,
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/c.svg"],
    link: "https://devgenbotswana.co.bw/projects",
  },
  {
    id: 4,
    title: "Full Stack Web Application",
    des: "A responsive web app built with React, Next.js and Node, deployed and maintained end to end.",
    img: "/project-fullstack.png",
    cover: true,
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg", "/gsap.svg"],
    link: "https://devgenbotswana.co.bw/projects",
  },
];

export const certificates = [
  {
    id: 1,
    title: "SQL Injection Attacks",
    issuer: "EC-Council",
    date: "26 Apr 2024",
    credentialId: "319863",
    des: "A practical look at SQL injection flaws: how they are found, exploited and fixed in web applications.",
    img: "/certificates/sql-injection-attacks.jpg",
  },
  {
    id: 2,
    title: "Introduction to Dark Web, Anonymity and Cryptocurrency",
    issuer: "EC-Council",
    date: "26 Apr 2024",
    credentialId: "319867",
    des: "How anonymity networks and cryptocurrency work online, and what that means for investigations and risk.",
    img: "/certificates/dark-web-anonymity-cryptocurrency.jpg",
  },
  {
    id: 3,
    title: "Cybersecurity for Businesses - The Fundamental Edition",
    issuer: "EC-Council",
    date: "26 Apr 2024",
    credentialId: "319891",
    des: "The fundamentals of protecting a business: common threats, security controls and everyday safe practices.",
    img: "/certificates/cybersecurity-for-businesses.jpg",
  },
  {
    id: 4,
    title: "Cyber Threat Management",
    issuer: "Cisco Networking Academy",
    date: "30 Nov 2026",
    credentialId: "7c7b47d6-2923-4c3e-a4d5-49a20de35317",
    des: "Threat intelligence in practice: profiling attackers, handling evidence, scoring vulnerabilities and managing risk from the first alert to recovery.",
    img: "/certificates/cyber-threat-management.jpg",
    verify: "https://www.credly.com/badges/9f4deb1f-75e8-428a-90e7-dbd0bf0bdde0",
    skills: [
      "Common Vulnerability Scoring System (CVSS)",
      "Disaster Recovery",
      "Evidence Handling And Attack Attribution",
      "Governance",
      "Incident Response",
      "Network And Server Profiling",
      "Penetration Testing",
      "Risk Assessment",
      "Risk Management",
      "Secure Device Management",
      "Security Assessments",
      "Security Controls",
      "The Cyber Kill Chain",
      "The Diamond Model Of Intrusion Analysis",
      "Threat Intelligence Services",
    ],
  },
];

export const experience = [
  {
    id: 1,
    title: "My First Hackathon - Botho University",
    place: "Botho University",
    badge: "1st Place",
    des: "Where everything began. A team, a deadline and a working build that took first place in the tertiary section - and the first time I felt how much I love software development, software security and API security.",
    img: "/experience/botho-university-hackathon.jpg",
    imgPosition: "object-[0%_50%]",
  },
  {
    id: 2,
    title: "Cyber Security Hackathon - ISACA Gaborone Chapter",
    place: "ISACA Gaborone Chapter",
    badge: "Trophy",
    des: "Our team built a cyber threat report centre and an incident response dashboard, plus free educational videos so the public can understand the threats they face. We walked away with the trophy.",
    img: "/experience/isaca-cybersecurity-hackathon.jpg",
  },
  {
    id: 3,
    title: "BTC x BOCRA Agriculture Hackathon",
    place: "BOCRA Auditorium, Gaborone",
    badge: "7 Feb 2025",
    des: "We shipped a fully functional web application for farmers: a marketplace to sell produce, peer to peer farmer trade and engagement, AI disease and pest analysis for crops and livestock, and animal onboarding and tracking.",
    img: "/experience/btc-bocra-agriculture-hackathon.jpg",
    imgPosition: "object-[50%_0%] md:object-center",
  },
  {
    id: 4,
    title: "Drones for Africa Hackathon",
    place: "Drones for Africa",
    badge: "2nd Place",
    des: "Second place with a mental health chatbot - taken from idea to a working demo with a team, under real hackathon pressure.",
    img: "/experience/drones-for-africa-hackathon.jpg",
    imgPosition: "object-[50%_0%] md:object-center",
  },
  {
    id: 5,
    title: "Student Exchange - Turkey",
    place: "Turkey",
    badge: "6 months",
    des: "Six months studying abroad: project writing and management, software design patterns, object oriented programming and the maths of machine learning - while learning to work across a new campus, culture and language.",
    img: "/experience/turkey-student-exchange.jpg",
  },
  {
    id: 6,
    title: "DevSecOps Internship - Africa Code Academy",
    place: "Africa Code Academy",
    badge: "Internship",
    des: "A DevSecOps internship where I put test driven development, CI/CD pipelines and clean code into daily practice - and learned how security fits into the way software is actually shipped.",
    img: "/experience/africa-code-academy-internship.jpg",
    imgPosition: "object-[50%_0%] md:object-center",
  },
  {
    id: 7,
    title: "Ubuntu Connect & Coy Studio Enterprises",
    place: "Ubuntu Connect - Coy Studio",
    badge: "Dev & Security",
    des: "Software development and penetration testing: building features for clients and then running security assessments on them, while learning to work inside a big team of marketers, designers and developers.",
    img: "/experience/ubuntu-connect-coy-studio.jpg",
  },
];

export const testimonials = [
  {
    quote:
      "Tlhalefang is my co-founder at Tsamaya. He built Legae, our transport payment app, and the platform where people buy homes and land. Fast, careful and always thinking about security.",
    name: "Amogelang T.",
    title: "Co-founder, Tsamaya & Legae",
    img: "/testimonial-amogelang.png",
  },
  {
    quote:
      "Tlhalefang stood out in my forensics class. He handled evidence carefully, asked sharp questions and submitted work that was thorough and well organised.",
    name: "Mr Lesotlho",
    title: "Lecturer, Computer Forensics",
    img: "/testimonial-lesotlho.png",
  },
  {
    quote:
      "He settled in within days. He picked up our monitoring tools, cut through the noisy alerts and left notes the team could act on every morning.",
    name: "Supervisor",
    title: "Cybersecurity Internship",
    img: "/testimonial-supervisor.jpg",
  },
  {
    quote:
      "I hired Tlhalefang to rebuild our website and he took it end to end. It is fast, it works on every phone, and he explained the security choices so our whole team understood.",
    name: "Thathobo G.",
    title: "CEO, UbuntuConnect",
    img: "/testimonial-thathobo.png",
  },
  {
    quote:
      "On our exchange in Turkey he adapted faster than anyone. Calm under pressure, generous with what he knew, and the reason our group hit every deadline.",
    name: "Classmate",
    title: "Student Exchange, Turkey",
    img: "/testimonial-classmate.png",
  },
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Cyber Security & Forensics Student",
    desc: "Four years at Botho University studying incident response, threat intelligence and forensics.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Exchange Student - Turkey",
    desc: "Studied abroad on a student exchange, adapting quickly to a new campus and a new culture.",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Developer, Tsamaya & Legae",
    desc: "Built Legae, a transport payment app, plus the app and website for buying homes and land.",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "Open to Work - Junior Analyst",
    desc: "Ready to start now in a SOC, incident response, threat intelligence or forensics role.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

export const contactEmail = "Tlhalefangntshilane@gmail.com";

export const socialMedia = [
  {
    id: 1,
    name: "Instagram",
    img: "/insta.svg",
    link: "",
  },
  {
    id: 2,
    name: "Twitter",
    img: "/twit.svg",
    link: "",
  },
  {
    id: 3,
    name: "LinkedIn",
    img: "/link.svg",
    link: "https://www.linkedin.com/in/thalefang-ntshilane-949635317",
  },
  {
    id: 4,
    name: "DevGen Botswana",
    img: "/globe.svg",
    link: "https://devgenbotswana.co.bw",
  },
];
