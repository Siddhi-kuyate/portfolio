import { motion } from "framer-motion";
import { Calendar, ArrowUpRight, Coffee, Store, Shirt, FileText } from "lucide-react";

const projects = [
  {
    number: "01", title: "RentStyle Nashik", role: "Full Stack Web Project", duration: "Featured Project",
    description: "A digital platform concept that helps customers discover clothing rental shops in Nashik. Includes a shop directory, category browsing, garment details, search and comparison tools, customer/shop/admin dashboards, and a Gemini-powered fashion assistant with an offline fallback.",
    features: ["Rental Shop Directory", "Search & Filters", "Garment Comparison", "Role-Based Dashboards", "Gemini Assistant"],
    techStack: ["React.js", "JavaScript", "React Router", "CSS", "Gemini API"],
    icon: Shirt, accent: "from-fuchsia-500 to-pink-500", accentBg: "bg-fuchsia-500/10", accentText: "text-fuchsia-400", accentBorder: "border-fuchsia-500/30",
    link: "https://rentstyle-nashik-nine.vercel.app/",
  },
  {
    number: "02", title: "Prince Group of Business", role: "Web Developer — Client Project", duration: "Live Client Website",
    description: "A live business website created for Prince Group of Business, presenting the company and its offerings through a responsive, user-friendly interface. The project uses React on the front end and Supabase for its data services.",
    features: ["Client Website", "Responsive Interface", "Business Information", "Services Showcase"],
    techStack: ["React", "Supabase"],
    icon: Store, accent: "from-blue-500 to-cyan-500", accentBg: "bg-blue-500/10", accentText: "text-blue-400", accentBorder: "border-blue-500/30",
    link: "https://www.princegroupofbusiness.in/",
  },
  {
    number: "03", title: "AI-Based Resume Analyzer", role: "Python Web Application Prototype", duration: "Academic / Personal Project",
    description: "A Flask-based resume analyzer prototype with user registration and login flows, a dashboard, resume upload page and results page templates. This is a project prototype; automated AI resume parsing and scoring are not represented as completed features.",
    features: ["Flask Application", "Authentication UI", "Resume Upload Interface", "Dashboard & Results Pages"],
    techStack: ["Python", "Flask", "HTML", "CSS", "JavaScript", "SQL"],
    icon: FileText, accent: "from-violet-500 to-purple-500", accentBg: "bg-violet-500/10", accentText: "text-violet-400", accentBorder: "border-violet-500/30",
    link: "#",
  },
  {
    number: "04", title: "Cafe Coffee Day", role: "Front-End Developer", duration: "Jan 2025 – Mar 2025",
    description: "A responsive cafe website concept featuring a visual carousel, multi-category menu, E-Shop and cart experience, online ordering interface and cafe-finder section.",
    features: ["Image Carousel", "E-Shop & Cart", "Online Ordering UI", "Multi-Category Menu", "Cafe Locator"],
    techStack: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    icon: Coffee, accent: "from-amber-500 to-orange-500", accentBg: "bg-amber-500/10", accentText: "text-amber-400", accentBorder: "border-amber-500/30",
    link: "#",
  },
  {
    number: "05", title: "One-Eight", role: "Front-End Developer", duration: "Web Project",
    description: "A multi-page lifestyle e-commerce-style website with product categories for shoes, perfumes and clothing, interactive product pages and a responsive interface.",
    features: ["Product Catalogue", "Multiple Pages", "Interactive UI", "Responsive Layout"],
    techStack: ["HTML5", "CSS3", "Bootstrap"],
    icon: Store, accent: "from-violet-500 to-indigo-500", accentBg: "bg-violet-500/10", accentText: "text-violet-400", accentBorder: "border-violet-500/30",
    link: "#",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16"><h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Projects</h2><div className="w-20 h-1 bg-primary mx-auto rounded-full" /><p className="text-muted-foreground mt-4 max-w-xl mx-auto">Selected projects demonstrating responsive interfaces, practical workflows and AI-assisted features.</p></div>
        <div className="max-w-5xl mx-auto space-y-6">
          {projects.map((project, index) => { const Icon = project.icon; return <motion.div key={project.number} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.55, delay: index * 0.1 }} className="group relative rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm overflow-hidden hover:border-primary/30 transition-all duration-300">
            <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${project.accent} opacity-60 group-hover:opacity-100 transition-opacity`} />
            <div className="pl-8 pr-6 py-8 md:py-10"><div className="flex flex-col lg:flex-row lg:items-start gap-8">
              <div className="lg:w-56 shrink-0"><div className="flex items-center gap-4 mb-6"><span className={`text-5xl font-display font-black ${project.accentText} opacity-30 leading-none`}>{project.number}</span><div className={`w-10 h-10 rounded-xl ${project.accentBg} border ${project.accentBorder} flex items-center justify-center ${project.accentText}`}><Icon className="w-5 h-5" /></div></div><h3 className="text-2xl font-bold font-display mb-3 group-hover:text-primary transition-colors">{project.title}</h3><div className="space-y-1.5 text-sm text-muted-foreground"><p className={`font-semibold ${project.accentText}`}>{project.role}</p><p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{project.duration}</p></div></div>
              <div className="flex-1"><p className="text-muted-foreground leading-relaxed mb-6">{project.description}</p><div className="flex flex-wrap gap-2 mb-5">{project.features.map(feature => <span key={feature} className={`text-xs font-medium px-3 py-1.5 rounded-full ${project.accentBg} ${project.accentText} border ${project.accentBorder}`}>{feature}</span>)}</div><div className="flex flex-wrap items-center gap-2 pt-4 border-t border-border/40"><span className="text-xs text-muted-foreground font-medium mr-1">Built with:</span>{project.techStack.map(tech => <span key={tech} className="text-xs font-mono font-medium px-2.5 py-1 bg-secondary/80 text-secondary-foreground rounded-lg">{tech}</span>)}{project.link !== "#" && <a href={project.link} target="_blank" rel="noopener noreferrer" className="ml-auto flex items-center gap-1 text-xs font-medium text-primary hover:underline">View Live <ArrowUpRight className="w-3.5 h-3.5" /></a>}</div></div>
            </div></div>
          </motion.div>; })}
        </div>
      </div>
    </section>
  );
}
