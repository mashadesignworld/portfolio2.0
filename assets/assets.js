import user_image from './user-image.png';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import logonew from './logonew.png';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import profile_img from './profile-img.png';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import moon_icon from './moon_icon.png';
import sun_icon from './sun_icon.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import menu_white from './menu-white.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';
import laravel from './laravel.svg';
import PostgreSQL_wordmark_light from './PostgreSQL_wordmark_dark.svg';
import Prisma_dark from './Prisma_dark.svg';
import postgresql_svgrepo_com from './postgresql-svgrepo-com.svg';
import signintell from './signintell.jpg';  
import nextjs from './nextjs.png';
import tailwind from './tailwind.png';
import typescript from './typescript.png';

export const assets = {
  user_image,
  code_icon,
  code_icon_dark,
  edu_icon,
  edu_icon_dark,
  project_icon,
  project_icon_dark,
  nextjs,
  typescript,
  tailwind,
  git,
  mongodb,
  right_arrow_white,
  logo,
  logonew,
  logo_dark,
  mail_icon,
  mail_icon_dark,
  profile_img,
  download_icon,
  hand_icon,
  header_bg_color,
  moon_icon,
  sun_icon,
  arrow_icon,
  arrow_icon_dark,
  menu_black,
  menu_white,
  close_black,
  close_white,
  web_icon,
  mobile_icon,
  ui_icon,
  graphics_icon,
  right_arrow,
  send_icon,
  right_arrow_bold,
  right_arrow_bold_dark,
  laravel,
  PostgreSQL_wordmark_light,
  postgresql_svgrepo_com,
  Prisma_dark,
  signintell, // Added this back so you can use it as assets.signintell
};

export const workData = [
{
  id: "ecommerce-dashboard",
  title: "Signature Intelligence",
  description: "Real-time MariaDB Sync | Next.js 16 | Prisma ORM",
  bgImage: "/signintell.jpg",
   
  tags: ["Next.js 16", "Prisma", "MariaDB", "Redux Toolkit", "Server Actions"],
  fullDescription: 
    "A sophisticated data visualization dashboard that bridges the gap between a Laravel-based signature capture system and a Next.js analytics engine. By sharing a central MariaDB database, the app achieves zero-latency data reflection. It features robust error handling for remote database connections and automatic cache revalidation to ensure data integrity across the ecosystem.",
  codeSnippet: `// Production Data Fetching Logic
export async function getLiveSignatures() {
  try {
    const signatures = await prisma.signature.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return signatures.map(sig => ({
      id: Number(sig.id),
      name: sig.name || "Unknown",
      email: sig.email || "",
      mobile: sig.mobile || "",
      signature: sig.signature || "", 
      createdAt: sig.createdAt ? sig.createdAt.toISOString() : new Date().toISOString()
    }));
  } catch (error) {
    console.error("PRISMA DEBUG:", error.code);
    throw new Error("Could not connect to the remote database.");
  }
}`,
  challenges: "Mapping legacy database fields from a Laravel schema into type-safe TypeScript interfaces while maintaining real-time updates.",
  solution: "Leveraged Prisma's powerful mapping capabilities combined with Next.js 'revalidatePath' to instantly update the UI when records are modified or deleted in the shared MariaDB instance.",
  url: "https://signatureintelligence-zo1j.vercel.app/",
},
 {
  id: "brenda-coaching",
  title: "Brenda Keya Coaching",
  description: "High-End Coaching Platform | Next.js 15 | PostgreSQL",
  bgImage: "/brendaportfolio.jpg",
  tags: ["Next.js 15", "Prisma", "PostgreSQL", "Nodemailer", "Framer Motion"],
  fullDescription: 
    "A premium coaching platform built for luxury branding and lead generation. The site features a dual-theme 'Book Me' system that dynamically adapts its aesthetic based on the user's current program path. Integrated with a custom-built Admin Dashboard, it allows the client to manage bookings and inquiries stored in a PostgreSQL database in real-time.",
  codeSnippet: `// Dynamic Theme-Aware Booking Logic
 const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    const tid = toast.loading("Sending Message...");

    try {
      const res = await fetch("/api/bookme", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        toast.success("Message Sent Successfully ✨", { id: tid, icon: isGold ? '🏺' : '🌸' });
        setTimeout(() => {
          onClose();
          setIsSending(false);
        }, 2000);
      } else {
        throw new Error("Failed");
      }
    } catch (error) {
      console.error("Booking Error Detail:", error); // Now the variable is "used"!
      setIsSending(false);
      toast.error("Signal lost. Try again?", { id: tid });
    }
};`,
  challenges: "Creating a high-performance booking system that provides immediate visual feedback (Confetti/Toasts) while ensuring data is safely persisted and emailed to the client.",
  solution: "Developed a robust API layer using Next.js Route Handlers and Prisma to handle concurrent database writes and SMTP mail delivery via Nodemailer, paired with an Admin Dashboard for centralized lead tracking.",
  url: "https://brendakeyacoaching.com/",
},
 {
  id: "kitengela-connect",
  title: "Kitengela Connect",
  description: "Automated M-Pesa Payments | Next.js 15 | Prisma",
  bgImage: "/kitengela-bg.jpg", // Ensure this is in your public folder
  tags: ["Next.js 15", "M-Pesa API", "Prisma", "SQLite/PostgreSQL", "Tailwind CSS"],
  fullDescription: 
    "A localized digital service platform for the Kitengela region, featuring a fully automated payment gateway. The system integrates the Safaricom M-Pesa Daraja API to trigger STK pushes and process real-time transaction callbacks, allowing for seamless purchase of service packages.",
  codeSnippet: `// M-Pesa STK Push Integration Logic
export async function POST(req: Request) {
  const { amount, phone, accountRef } = await req.json();
  
  // 1. Generate M-Pesa Password & Auth Token
  // 2. Trigger STK Push to User Device
  // 3. Handle asynchronous callback to update transaction status
  
  const response = await fetch(MPESA_STK_PUSH_URL, {
    method: 'POST',
    headers: { Authorization: \`Bearer \${token}\` },
    body: JSON.stringify({
      BusinessShortCode: "174379",
      Amount: amount,
      PhoneNumber: phone,
      CallBackURL: "https://your-domain.com/api/mpesa/callback",
      AccountReference: accountRef,
    })
  });
}`,
  challenges: "Managing asynchronous payment callbacks and ensuring database consistency when a user pays but the network signal is delayed.",
  solution: "Implemented a dedicated callback route that verifies M-Pesa ResultCodes and uses Prisma to update transaction records instantly, coupled with a status-check polling mechanism for the frontend UI.",
  url: "https://kitengela-connect-6n1i40uxn-mashadesignworlds-projects.vercel.app/packages",
},

{
  id: "swiftgrow-kenya",
  title: "SwiftGrow Kenya",
  description: "Enterprise Agri-Tech Platform | Next.js 15 | Tailwind CSS",
  bgImage: "/swiftgro.jpg",
  tags: ["Next.js 15", "SEO Audit", "Framer Motion", "Lead Generation", "UI/UX"],
  fullDescription: 
    "A high-performance enterprise platform for an agricultural tech firm, engineered for maximum search visibility and customer conversion. The architecture utilizes Next.js Server Components to achieve perfect Core Web Vitals scores, paired with a responsive design system that translates complex product catalogs into a streamlined, mobile-first experience.",
  codeSnippet: `// Advanced Metadata & SEO Configuration
export const metadata = {
  title: "SwiftGrow Kenya | Premium Agricultural Solutions",
  description: "Transforming farming in Kenya with high-quality inputs and expert advice.",
  openGraph: {
    title: "SwiftGrow Kenya",
    description: "Empowering Kenyan farmers with sustainable solutions.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  alternates: {
    canonical: "https://www.swiftgrowkenya.co.ke",
  },
};

// Smooth Interaction via Framer Motion
const FeatureCard = ({ title, info }) => (
  <motion.div 
    whileHover={{ scale: 1.05 }}
    transition={{ type: "spring", stiffness: 300 }}
    className="p-6 rounded-2xl bg-white/5 border border-white/10"
  >
    <h3 className="text-xl font-bold">{title}</h3>
    <p>{info}</p>
  </motion.div>
);`,
  challenges: "Balancing high-resolution agricultural imagery with ultra-fast load times for users in regions with varying internet speeds.",
  solution: "Implemented Next.js Image Optimization and priority loading for hero sections, resulting in a significantly reduced Largest Contentful Paint (LCP) and a bounce rate reduction during the initial rollout.",
  url: "https://www.swiftgrowkenya.co.ke/",
},
{
  id: "soma-ai",
  title: "SomaAI Research Vault",
  description: "Real-time AI Voice Intelligence | Next.js 15 | Vapi.ai",
  bgImage: "/bcourses.jpg",
  tags: ["Next.js 15", "Vapi.ai", "Clerk Auth", "Tailwind CSS"],
  fullDescription: 
    "A sophisticated AI-driven educational platform that facilitates real-time voice conversations with custom-built 'Intelligence Architects.' The application features an immersive command-center UI with live transcription, glassmorphic design elements, and dynamic audio visualization. It leverages WebRTC for low-latency communication and integrates Lottie for fluid, state-driven animations, creating a truly world-class research environment.",
  codeSnippet: `// High-Performance Voice Session & Event Handling
const handleCall = async () => {
  try {
    setCallStatus(CallStatus.CONNECTING);
    
    // Configure AI Persona and Start WebRTC Handshake
    const assistantConfig = configureAssistant(voice, style);
    await vapi.start(assistantConfig);

    // Dynamic State Management for Voice UI
    vapi.on('speech-start', () => setIsSpeaking(true));
    vapi.on('speech-end', () => setIsSpeaking(false));
    vapi.on('message', (msg) => {
      if (msg.type === 'transcript' && msg.transcriptType === 'final') {
        setMessages((prev) => [{ role: msg.role, content: msg.transcript }, ...prev]);
      }
    });
  } catch (error) {
    setCallStatus(CallStatus.INACTIVE);
    console.error("Session Failed:", error);
  }
};`,
  challenges: "Orchestrating complex real-time event listeners for speech, transcripts, and call states without triggering performance bottlenecks or memory leaks during prolonged sessions.",
  solution: "Utilized a robust useEffect cleanup pattern to detach Vapi listeners on component unmount and optimized transcript rendering with a 'flex-col-reverse' layout, ensuring the UI remains performant and accessible even as session history grows.",
  url: "https://bcourses.vercel.app/", 
},
  
];

export const serviceData = [
  { icon: assets.web_icon, title: "Web design", description: "Stunning websites that wow your audience and boost your brand—fast, fresh, and flawless." },
  { icon: assets.mobile_icon, title: "Web App Full Stack", description: "Powerful web apps from front to back—built to perform, grow, and win you customers." },
  { icon: assets.ui_icon, title: "UI/UX design", description: "Smooth, irresistible designs that keep users hooked and coming back for more." },
  { icon: assets.graphics_icon, title: "Graphics design", description: "Bold visuals that pop, sell, and tell your story—no one scrolls past these." },
];

export const infoList = [
  { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: "Languages", description: "HTML, CSS, React Js, Next Js,Laravel PHP,typescript,Mysql, MongoDb,Postgresql ," },
  { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: "Education", description: "BBIT-Bachelor of Business IT | DBIT - Diploma In Buiness IT" },
  { 
  icon: assets.project_icon, 
  iconDark: assets.project_icon_dark, 
  title: "Projects", 
  description: "Architected 10+ systems, including a cross-platform signature portal syncing Laravel (Shared Hosting) with an intelligent Next.js engine (Vercel)." 
},
];

export const toolsData = [
  assets.vscode,
  assets.firebase,
  assets.mongodb,
  assets.figma,
  assets.git,
  assets.Prisma_dark,
  assets.laravel,
  assets.postgresql_svgrepo_com,
];