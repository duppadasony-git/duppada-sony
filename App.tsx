import React, { useState, useEffect, useRef } from 'react';
import { Education, Skill, Experience, Project, Certification } from './types';

// --- DATA ---
const personalInfo = {
  name: "Sony Duppada",
  title: "Java Full-Stack Developer",
  about: "I am a forward-thinking Java Full Stack Developer, driven by a passion for creating innovative and impactful web solutions. I thrive on transforming complex challenges into elegant, high-performance applications. With a robust skill set in Spring Boot for scalable backend architecture and React for dynamic, user-centric interfaces, my focus is on building more than just software—I build experiences. My dedication lies in architecting clean, maintainable code and leveraging modern technologies to push the boundaries of what's possible on the web.",
  contact: {
    email: "duppadasony@example.com",
    github: "github.com/sonyduppada",
    linkedin: "linkedin.com/in/sonyduppada",
    phone: "+11234567890" // Placeholder
  },
  resumeUrl: "/sony-duppada-resume.pdf" // Placeholder link
};

const educationData: Education[] = [
  { degree: "Master of Computer Applications (MCA)", institution: "Adikavi Nannaya University, Rajahmundry", period: "2023 - 2025", details: "Aggregate of 7.71 CGPA." },
  { degree: "Bachelor of Science (Mathematics, Physics, Geology)", institution: "Government Arts College, Rajahmundry", period: "2021 - 2023", details: "Aggregate of 8.27 CGPA." },
];

const experienceData: Experience[] = [
    { title: "Salesforce Developer Virtual Internship", company: "Salesforce", description: "Completed a virtual internship focusing on the Salesforce platform, gaining hands-on experience with Apex, Visualforce, and Lightning Components." },
    { title: "AI/ML Intern", company: "IBM SkillsBuild", description: "Internship in Artificial Intelligence and Machine Learning Domain, leveraging the IBM SkillsBuild platform to develop and train models." },
];

const certificationsData: Certification[] = [
  { name: "Certificate in JAVA Full Stack Development", issuer: "Tech Mahindra SMART Academy, Hyderabad" },
];

const skillsData: Skill[] = [
  { category: "Programming Languages", technologies: ["Java", "Python", "C", "C++", "JavaScript"] },
  { category: "Frontend Technologies", technologies: ["HTML", "CSS", "React.js", "Tailwind CSS"] },
  { category: "Backend Technologies", technologies: ["Spring Boot", "Flask", "Node.js"] },
  { category: "Database", technologies: ["MySQL", "MongoDB"] },
  { category: "Tools & Packages", technologies: ["Git", "Docker", "MS Office", "Excel"] },
];

const projectsData: Project[] = [
  { title: "Water Quality Prediction System", description: ["Designed a system using the Random Forest algorithm with data preprocessing and feature selection.", "Integrated the model into a Flask web application for real-time water safety assessment through a user-friendly interface."], githubLink: "https://github.com/sonyduppada/water-quality" },
  { title: "Multi-Receiver Data Authorization", description: ["Developed a secure data sharing system for cloud-assisted Internet of Vehicles environments.", "Implemented fine-grained access control, searchable encryption, and efficient key management to ensure privacy and scalability."], githubLink: "https://github.com/sonyduppada/data-authorization" },
];

const navLinks = ["About", "Education", "Skills", "Projects", "Contact"];

// --- SVG ICONS ---
const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/></svg>
);
const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
);
const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
);

// --- HELPER HOOK ---
const useIntersectionObserver = (options: IntersectionObserverInit) => {
    const [element, setElement] = useState<HTMLElement | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    const ref = (node: HTMLElement | null) => {
        setElement(node);
    };

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.unobserve(entry.target);
            }
        }, options);

        if (element) {
            observer.observe(element);
        }

        return () => {
            if (element) {
                observer.unobserve(element);
            }
        };
    }, [element, options]);

    return [ref, isVisible] as const;
};

// --- REUSABLE & PAGE COMPONENTS ---
const Section: React.FC<{id: string, title: string, children: React.ReactNode}> = ({ id, title, children }) => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });
    return (
        <section id={id} ref={ref} className={`py-20 md:py-28 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-slate-100 relative w-fit mx-auto">
                    {title}
                    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-2/3 h-1 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full"></span>
                </h2>
                {children}
            </div>
        </section>
    );
};

const Header: React.FC<{ navLinks: string[] }> = ({ navLinks }) => (
  <header className="fixed top-0 left-0 right-0 z-50 bg-gray-950/60 backdrop-blur-lg border-b border-gray-800/50">
      <div className="container mx-auto px-4 h-20 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold bg-gradient-to-r from-teal-300 to-cyan-400 text-transparent bg-clip-text">{personalInfo.name}</a>
          <nav className="hidden md:flex space-x-8">
              {navLinks.map(link => (
                  <a key={link} href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="text-slate-300 hover:text-white transition-colors duration-300">{link}</a>
              ))}
          </nav>
      </div>
  </header>
);

const Hero: React.FC<{ info: typeof personalInfo }> = ({ info }) => (
    <section id="hero" className="min-h-screen flex items-center pt-20 relative">
        <div className="container mx-auto px-4 text-center z-10">
            <h1 style={{ animationDelay: '200ms' }} className="text-5xl md:text-7xl font-black text-white leading-tight mb-4 animate-fade-in-up opacity-0">{info.name}</h1>
            
            <div className="text-xl md:text-2xl text-slate-300 mb-8 animate-char-reveal">
                {info.title.split('').map((char, index) => (
                    <span
                        key={`${char}-${index}`}
                        style={{ animationDelay: `${400 + index * 35}ms` }}
                    >
                        {char === ' ' ? '\u00A0' : char}
                    </span>
                ))}
            </div>

            <div style={{ animationDelay: '1400ms' }} className="flex justify-center items-center gap-4 animate-fade-in-up opacity-0">
                <a href={info.resumeUrl} download className="group w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 transition-all duration-300 shadow-lg shadow-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/50">
                    Download Resume
                </a>
            </div>
        </div>
    </section>
);

// --- MAIN APP COMPONENT ---
function App() {
    const GlassCard: React.FC<{children: React.ReactNode, className?: string}> = ({ children, className }) => (
        <div className={`bg-gray-800/30 backdrop-blur-lg border border-gray-700/50 rounded-xl p-6 transition-all duration-300 hover:border-cyan-400/60 hover:scale-[1.03] hover:shadow-2xl hover:shadow-cyan-500/10 ${className}`}>
            {children}
        </div>
    );

    return (
        <div className="bg-gray-950 text-slate-300">
            <Header navLinks={navLinks} />
            <main>
                <Hero info={personalInfo} />

                <Section id="about" title="About Me">
                    <p className="max-w-3xl mx-auto text-center text-lg text-slate-400 leading-relaxed">{personalInfo.about}</p>
                </Section>
                
                <Section id="education" title="Education">
                    <div className="max-w-3xl mx-auto space-y-8">
                        {educationData.map((edu, index) => (
                            <GlassCard key={index}>
                                <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                                <p className="text-cyan-400 mb-2">{edu.institution} &bull; {edu.period}</p>
                                <p className="text-slate-400">{edu.details}</p>
                            </GlassCard>
                        ))}
                    </div>
                </Section>

                <Section id="internships" title="Internships">
                     <div className="max-w-3xl mx-auto space-y-8">
                        {experienceData.map((exp, index) => (
                            <GlassCard key={index}>
                                <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                                <p className="text-cyan-400 mb-2">{exp.company}</p>
                                <p className="text-slate-400">{exp.description}</p>
                            </GlassCard>
                        ))}
                    </div>
                </Section>

                <Section id="certifications" title="Certifications">
                    <div className="max-w-3xl mx-auto">
                        {certificationsData.map((cert, index) => (
                            <GlassCard key={index} className="text-center">
                                <h3 className="text-xl font-bold text-white">{cert.name}</h3>
                                <p className="text-cyan-400 mt-2">{cert.issuer}</p>
                            </GlassCard>
                        ))}
                    </div>
                </Section>

                <Section id="skills-overview" title="Skills Overview">
                    <p className="max-w-3xl mx-auto text-center text-lg text-slate-400 leading-relaxed">
                        As a Java Full-Stack Developer, I specialize in building robust backend systems with Spring Boot and creating dynamic user interfaces with React. My expertise spans across the full development lifecycle, from database design with MySQL and MongoDB to containerization with Docker. I am proficient in key languages like Java and JavaScript, and committed to writing clean, efficient, and scalable code.
                    </p>
                </Section>

                <Section id="skills" title="Skills">
                     <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                        {skillsData.map((skill, index) => (
                            <GlassCard key={index}>
                                <h3 className="text-xl font-bold text-white mb-4">{skill.category}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {skill.technologies.map(tech => (
                                        <span key={tech} className="bg-gray-700/50 text-cyan-300 text-sm font-medium px-3 py-1 rounded-full">{tech}</span>
                                    ))}
                                </div>
                            </GlassCard>
                        ))}
                    </div>
                </Section>

                <Section id="projects" title="Projects">
                    <div className="max-w-4xl mx-auto space-y-8">
                        {projectsData.map((project, index) => (
                           <GlassCard key={index}>
                                <h3 className="text-xl font-bold text-white mb-2">
                                    {project.title}
                                </h3>
                                {project.description.map((desc, i) => (
                                    <p key={i} className="text-slate-400 mb-2 list-item ml-4">{desc}</p>
                                ))}
                                <div className="mt-4 flex flex-wrap gap-4">
                                    {project.githubLink && (
                                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-4 py-2 rounded-lg font-semibold text-slate-300 bg-gray-700/50 hover:bg-gray-600/50 transition-colors duration-300">
                                            Source Code
                                        </a>
                                    )}
                                </div>
                            </GlassCard>
                        ))}
                    </div>
                </Section>

                <section id="contact" className="py-20 md:py-32 text-center">
                    <div className="container mx-auto px-4">
                        <p className="text-lg text-cyan-400 mb-3 font-mono">Get In Touch</p>
                        <h2 className="text-5xl md:text-6xl font-bold text-white mb-5">Let's Connect</h2>
                        <p className="max-w-xl mx-auto text-slate-400 mb-10 leading-relaxed text-lg">
                            I'm open to new opportunities and collaborations. Whether you want to
                            discuss projects or just say hi, feel free to reach out!
                        </p>
                        <div className="flex justify-center items-center space-x-8 mb-12">
                            <a href={`https://${personalInfo.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-transform duration-300 hover:scale-110">
                                <LinkedInIcon />
                            </a>
                            <a href={`https://${personalInfo.contact.github}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-transform duration-300 hover:scale-110">
                                <GithubIcon />
                            </a>
                            <a href={`tel:${personalInfo.contact.phone}`} className="text-slate-400 hover:text-cyan-400 transition-transform duration-300 hover:scale-110">
                                <PhoneIcon />
                            </a>
                        </div>
                        <a href={`mailto:${personalInfo.contact.email}`} className="inline-block px-10 py-4 border-2 border-cyan-400 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-400/10 transition-colors duration-300 text-lg">
                            Say Hello
                        </a>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default App;