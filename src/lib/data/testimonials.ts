export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  joinedCompany: string;
  linkedin: string;
  image: string;
  content: string;
  rating: number;
  course: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Harika Reddy",
    role: "Full Stack Developer",
    company: "Tech Company",
    joinedCompany: "a leading product company",
    linkedin: "#",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=240&h=240&fit=crop&crop=face&q=80",
    content:
      "miytech completely changed my career path. The MERN Stack program was intensely hands-on and every concept was reinforced with a real project. Within a few weeks of finishing, I cleared my interviews and joined as a full stack developer. Easily the best software training institute in Nandyal!",
    rating: 5,
    course: "MERN Stack",
  },
  {
    id: 2,
    name: "Sai Teja",
    role: "Data Analyst",
    company: "IT Services Firm",
    joinedCompany: "an IT services firm",
    linkedin: "#",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=240&h=240&fit=crop&crop=face&q=80",
    content:
      "The Data Analytics with Python & Power BI course gave me exactly what the industry looks for. Working on real datasets and business case studies made everything click. The mentors were patient and always available — highly recommended.",
    rating: 5,
    course: "Data Analytics",
  },
  {
    id: 3,
    name: "Lakshmi Devi",
    role: "DevOps Engineer",
    company: "Cloud Startup",
    joinedCompany: "a cloud-native startup",
    linkedin: "#",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=240&h=240&fit=crop&crop=face&q=80",
    content:
      "AWS DevOps training at miytech was outstanding. From Docker and Kubernetes to CI/CD pipelines, everything was taught with real, deployable examples. The placement guidance helped me land a role I love — world-class training, right here in Nandyal.",
    rating: 5,
    course: "AWS DevOps",
  },
  {
    id: 4,
    name: "Venkatesh Reddy",
    role: "AI/ML Engineer",
    company: "AI Product Company",
    joinedCompany: "an AI product company",
    linkedin: "#",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=240&h=240&fit=crop&crop=face&q=80",
    content:
      "The Agentic AI & Gen AI course at miytech is genuinely cutting-edge. Building autonomous agents with LangChain and RAG pipelines and then deploying them was a turning point for me. The in-person mentorship made all the difference.",
    rating: 5,
    course: "Agentic AI",
  },
  {
    id: 5,
    name: "Karthik Naidu",
    role: "Java Developer",
    company: "Enterprise IT",
    joinedCompany: "an enterprise IT company",
    linkedin: "#",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=240&h=240&fit=crop&crop=face&q=80",
    content:
      "The Java Full Stack – Spring Boot program was rigorous and thorough. From core Java to microservices, the curriculum is completely industry-aligned. The mock interviews and resume workshops prepared me perfectly for placements.",
    rating: 5,
    course: "Java Spring Boot",
  },
  {
    id: 6,
    name: "Ayesha Begum",
    role: "Cloud Engineer",
    company: "MNC",
    joinedCompany: "a multinational company",
    linkedin: "#",
    image: "https://images.unsplash.com/photo-1577866433138-4d3a5d370b3b?w=240&h=240&fit=crop&crop=face&q=80",
    content:
      "Azure Cloud training at miytech gave me the confidence to clear my certification on the first attempt. The labs were practical and the trainer explained complex cloud concepts so clearly. Proud to have started my tech journey from Nandyal!",
    rating: 5,
    course: "Azure Cloud",
  },
];

export const hiringPartners = [
  "TCS",
  "Infosys",
  "Wipro",
  "HCL Technologies",
  "Tech Mahindra",
  "Accenture",
  "Cognizant",
  "Capgemini",
  "Mindtree",
  "Mphasis",
  "L&T Infotech",
  "Virtusa",
  "NTT Data",
  "DXC Technology",
  "Hexaware",
];
