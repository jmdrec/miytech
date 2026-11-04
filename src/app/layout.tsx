import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import CursorEffect from "@/components/CursorEffect";
import ScrollExperience from "@/components/ScrollExperience";
import { instituteInfo } from "@/lib/data/institute";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://miytech.in"),
  icons: {
    icon: "/miytech-logo.png",
    shortcut: "/miytech-logo.png",
    apple: "/miytech-logo.png",
  },
  title: {
    default:
      "miytech – Learn Practice and Apply | Nandyal",
    template: "%s | miytech",
  },
  description:
    "Master Full Stack Development (MERN, Java Spring Boot), Agentic AI, Gen AI, DevOps (AWS, Azure), Data Science & System Design at miytech — learn, practice and apply in Nandyal with real projects, mentorship and placement support.",
  keywords: [
    "software training Nandyal",
    "IT training Nandyal",
    "MERN stack program Nandyal",
    "Java Spring Boot training",
    "Agentic AI program",
    "Gen AI training",
    "AWS DevOps Nandyal",
    "Azure cloud training",
    "Data Analytics Power BI",
    "System Design HLD LLD",
    "AI ML training Nandyal",
    "best software institute Nandyal",
    "full stack developer program",
    "miytech",
  ],
  authors: [{ name: "miytech" }],
  creator: "miytech",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://miytech.in",
    siteName: "miytech",
    title:
      "miytech – Learn Practice and Apply | Nandyal",
    description:
      "Master the future of technology in Nandyal. Full Stack, AI, DevOps, Data Science & System Design training with real projects and placement support.",
  },
  twitter: {
    card: "summary_large_image",
    title: "miytech – Learn Practice and Apply | Nandyal",
    description:
      "Master the future of technology in Nandyal. Hands-on software training with real projects and placement support.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "miytech",
    description:
      "miytech is where you learn, practice and apply in Nandyal, Andhra Pradesh. Specializing in Full Stack Development, AI/ML, DevOps, Data Science, and System Design with real projects and placement support.",
    url: "https://miytech.in",
    telephone: "+91-95157-69681",
    email: "info@miytech.in",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Munna Venture, Nabi Nagar",
      addressLocality: "Nandyal",
      addressRegion: "Andhra Pradesh",
      postalCode: "518501",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 15.4784,
      longitude: 78.4836,
    },
    openingHours: "Mo-Sa 09:00-19:00",
    sameAs: [
      instituteInfo.social.instagram,
      instituteInfo.social.linkedin,
      instituteInfo.social.youtube,
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "200",
      bestRating: "5",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

function CourseJsonLd() {
  const courses = [
    {
      name: "MERN Full Stack Development",
      description:
        "Build production-grade web applications with MongoDB, Express.js, React, and Node.js",
      provider: "miytech",
    },
    {
      name: "Java Full Stack – Spring Boot",
      description:
        "Master enterprise Java with Spring Boot, Microservices, and cloud deployment",
      provider: "miytech",
    },
    {
      name: "Agentic AI & Generative AI",
      description:
        "Build autonomous AI agents with LangChain, RAG, and multi-agent orchestration",
      provider: "miytech",
    },
    {
      name: "AWS Cloud & DevOps Engineering",
      description:
        "Master cloud infrastructure, CI/CD, Docker, Kubernetes, and Terraform on AWS",
      provider: "miytech",
    },
    {
      name: "Data Analytics with Python & Power BI",
      description:
        "Master data analysis, visualization, and business intelligence",
      provider: "miytech",
    },
    {
      name: "System Design – HLD & LLD",
      description:
        "Learn high-level and low-level system design for scalable architectures",
      provider: "miytech",
    },
  ];

  const jsonLd = courses.map((course) => ({
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.description,
    provider: {
      "@type": "Organization",
      name: course.provider,
      url: "https://miytech.in",
    },
    location: {
      "@type": "Place",
      name: "miytech, Nandyal",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nandyal",
        addressRegion: "Andhra Pradesh",
        addressCountry: "IN",
      },
    },
  }));

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('miytech-theme');if(t!=='light'&&t!=='dark')t='dark';document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} antialiased`}
      >
        <LocalBusinessJsonLd />
        <CourseJsonLd />
        <CursorEffect />
        <ScrollExperience />
        <Navigation />
        <main>{children}</main>
        <Footer />
        <ChatBot />
      </body>
    </html>
  );
}
