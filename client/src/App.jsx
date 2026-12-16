import { useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, CheckCircle2,
  Code2, Download, GraduationCap, Mail, MapPin, Send, Sparkles,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import Navbar from './components/Navbar.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import SectionHeading from './components/SectionHeading.jsx';
import { education, experience, projects, skills } from './data/portfolio.js';
import { submitContactForm } from './services/contactService.js';

function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="home" className="hero-section relative overflow-hidden pt-32 sm:pt-40">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="page-container relative grid items-center gap-14 pb-24 pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-32">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-4 py-2 text-xs font-semibold text-blue-800 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60"/><span className="relative inline-flex size-2 rounded-full bg-emerald-500"/></span>
            Full Stack Developer · Portfolio
          </div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Hello, I’m</p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.06] tracking-[-0.055em] text-slate-950 dark:text-white sm:text-6xl lg:text-[4.65rem]">
            Abhinav<br/><span className="text-blue-700 dark:text-blue-400">Chaudhary.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl">
            I build thoughtful digital experiences with clean code, purposeful design and modern web technologies.
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">A developer introduction template — replace this summary with your own story.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="button button-dark">Explore my work <ArrowUpRight size={17}/></a>
            <a href="#contact" className="button button-outline">Get in touch <ArrowRight size={16}/></a>
            <span title="Add your resume PDF to client/public/resume when it is ready" className="button cursor-not-allowed border border-dashed border-slate-300 text-slate-400 dark:border-slate-700 dark:text-slate-500"><Download size={16}/> Resume coming soon</span>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-slate-200 pt-6 dark:border-slate-800">
            <div><p className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white">07</p><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Portfolio sections</p></div>
            <div className="h-9 w-px bg-slate-200 dark:bg-slate-800"/>
            <div><p className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white">03</p><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Sample projects</p></div>
            <div className="h-9 w-px bg-slate-200 dark:bg-slate-800"/>
            <div><p className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white">MERN</p><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Development stack</p></div>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-[440px]"
        >
          <div className="absolute -right-5 -top-5 size-28 rounded-full border border-blue-200 dark:border-blue-900"/>
          <div className="absolute -bottom-7 -left-7 size-36 rounded-full bg-blue-100/80 blur-2xl dark:bg-blue-900/30"/>
          <div className="relative rounded-[2rem] border border-slate-200 bg-white p-3 shadow-[0_30px_90px_-45px_rgba(15,23,42,0.35)] dark:border-slate-800 dark:bg-slate-900">
            <div className="profile-placeholder relative flex min-h-[430px] flex-col items-center justify-center overflow-hidden rounded-[1.45rem] bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 dark:from-slate-800 dark:via-slate-900 dark:to-blue-950">
              <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(#64748b 0.8px, transparent 0.8px)', backgroundSize: '18px 18px' }}/>
              <div className="relative grid size-40 place-items-center rounded-full border border-white/80 bg-white/70 text-5xl font-semibold tracking-tight text-slate-700 shadow-xl backdrop-blur dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">AC</div>
              <div className="relative mt-6 text-center"><p className="text-lg font-semibold text-slate-800 dark:text-white">Profile photo placeholder</p><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Add your professional photo here</p></div>
              <span className="absolute bottom-5 left-5 rounded-full border border-white/80 bg-white/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-600 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300">Based on your real details</span>
            </div>
          </div>
          <div className="absolute -left-8 top-16 hidden items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg dark:border-slate-700 dark:bg-slate-900 sm:flex">
            <span className="grid size-9 place-items-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"><Code2 size={18}/></span>
            <span><b className="block text-xs text-slate-900 dark:text-white">Clean code</b><small className="text-[10px] text-slate-500 dark:text-slate-400">Thoughtful solutions</small></span>
          </div>
          <div className="absolute -right-5 bottom-16 hidden items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg dark:border-slate-700 dark:bg-slate-900 sm:flex">
            <span className="grid size-9 place-items-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><Sparkles size={18}/></span>
            <span><b className="block text-xs text-slate-900 dark:text-white">Modern web</b><small className="text-[10px] text-slate-500 dark:text-slate-400">Built for people</small></span>
          </div>
        </motion.div>
      </div>
      <a href="#about" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 transition hover:text-slate-700 dark:hover:text-slate-200 sm:flex">Scroll to explore <ArrowDown size={13}/></a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-padding bg-white dark:bg-slate-950">
      <div className="page-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <SectionHeading eyebrow="A little about me" title="Building useful things for the web." description="A short introduction to the person behind the code."/>
        <div className="space-y-5 text-base leading-8 text-slate-600 dark:text-slate-300">
          <p>This is placeholder copy for Abhinav Chaudhary’s portfolio. Use this space to share your journey into development, what motivates you and the kind of problems you enjoy solving.</p>
          <p>As a Full Stack Developer, you can highlight your interest in building responsive interfaces, developing reliable backend services and connecting the two into complete products.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><Code2 className="text-blue-700 dark:text-blue-400" size={21}/><h3 className="mt-4 font-semibold text-slate-900 dark:text-white">Frontend development</h3><p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">Responsive, accessible and intuitive user interfaces.</p></div>
            <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><BriefcaseBusiness className="text-blue-700 dark:text-blue-400" size={21}/><h3 className="mt-4 font-semibold text-slate-900 dark:text-white">Backend development</h3><p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">Structured APIs, application logic and data-driven features.</p></div>
          </div>
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400">Temporary sample content — replace with your actual introduction.</p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-padding bg-slate-50 dark:bg-slate-900/50">
      <div className="page-container">
        <SectionHeading eyebrow="What I work with" title="Tools of the trade." description="A sample skills overview. We can update the technologies and proficiency details when you share your final list."/>
        <div className="grid gap-5 md:grid-cols-3">
          {skills.map((group, index) => (
            <motion.div key={group.category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
              <div className="mb-6 flex items-center justify-between"><h3 className="font-semibold text-slate-950 dark:text-white">{group.category}</h3><span className="text-xs font-semibold text-slate-400">0{index + 1}</span></div>
              <div className="flex flex-wrap gap-2">{group.items.map((skill) => <span key={skill} className="skill-chip">{skill}</span>)}</div>
            </motion.div>
          ))}
        </div>
        <p className="mt-5 text-xs text-slate-400">Sample skills only. Remove or add items to match your actual experience.</p>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section-padding bg-white dark:bg-slate-950">
      <div className="page-container">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Selected work" title="Projects with purpose." description="A few sample concepts to demonstrate how your work can be presented. Replace these with your real projects."/>
          <span className="mb-10 inline-flex w-fit items-center gap-2 rounded-full bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 dark:bg-amber-950/50 dark:text-amber-300"><Sparkles size={14}/> Demo content</span>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">{projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index}/>)}</div>
      </div>
    </section>
  );
}

function TimelineSection({ id, eyebrow, title, description, items, icon: Icon, kind }) {
  return (
    <section id={id} className="section-padding bg-slate-50 dark:bg-slate-900/50">
      <div className="page-container">
        <SectionHeading eyebrow={eyebrow} title={title} description={description}/>
        <div className="grid gap-5 md:grid-cols-2">
          {items.map((item, index) => (
            <motion.article key={`${id}-${index}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="relative rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950 sm:p-7">
              <div className="flex items-start justify-between gap-4"><span className="grid size-11 place-items-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"><Icon size={20}/></span><span className="rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">Sample entry</span></div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700 dark:text-blue-400">{item.period}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">{kind === 'experience' ? item.role : item.qualification}</h3>
              <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">{kind === 'experience' ? item.organization : item.institution}</p>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });
    try {
      const result = await submitContactForm(form);
      setStatus({ type: 'success', message: result.message || 'Thanks! Your message has been sent.' });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-white dark:bg-slate-950">
      <div className="page-container">
        <SectionHeading eyebrow="Get in touch" title="Let’s start a conversation." description="Have a project, an opportunity or just want to say hello? Send a message using the form."/>
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div className="space-y-6">
            <div><p className="text-sm leading-7 text-slate-600 dark:text-slate-400">I’m always open to discussing ideas, collaborations and interesting opportunities. Replace the sample contact details below with your preferred information.</p></div>
            <div className="flex items-center gap-4"><span className="grid size-11 place-items-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200"><Mail size={19}/></span><div><p className="text-xs text-slate-400">Email</p><p className="mt-1 text-sm font-semibold text-slate-800 dark:text-white">Add your email address</p></div></div>
            <div className="flex items-center gap-4"><span className="grid size-11 place-items-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200"><MapPin size={19}/></span><div><p className="text-xs text-slate-400">Location</p><p className="mt-1 text-sm font-semibold text-slate-800 dark:text-white">Add your city / country</p></div></div>
            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-blue-900/70 dark:bg-blue-950/30"><p className="text-sm font-semibold text-slate-900 dark:text-white">A quick note</p><p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-400">Messages submitted here will be saved to the portfolio database and an email notification will be sent after the backend contact API is configured.</p></div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/50 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="form-label">Your name<input className="form-input" type="text" name="name" value={form.name} onChange={updateField} placeholder="John Doe" autoComplete="name" required minLength={2} maxLength={80}/></label>
              <label className="form-label">Email address<input className="form-input" type="email" name="email" value={form.email} onChange={updateField} placeholder="john@example.com" autoComplete="email" required maxLength={120}/></label>
            </div>
            <label className="form-label mt-5">Subject<input className="form-input" type="text" name="subject" value={form.subject} onChange={updateField} placeholder="What would you like to discuss?" required minLength={3} maxLength={120}/></label>
            <label className="form-label mt-5">Message<textarea className="form-input min-h-36 resize-y" name="message" value={form.message} onChange={updateField} placeholder="Write your message here..." required minLength={10} maxLength={3000}/></label>
            {status.message && <div role="status" className={`mt-5 flex items-start gap-2 rounded-xl p-3 text-sm ${status.type === 'success' ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300' : 'bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300'}`}>{status.type === 'success' ? <CheckCircle2 size={17} className="mt-0.5 shrink-0"/> : <Mail size={17} className="mt-0.5 shrink-0"/>}{status.message}</div>}
            <button type="submit" disabled={isSubmitting} className="button button-dark mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">{isSubmitting ? 'Sending message…' : 'Send message'} <Send size={16}/></button>
            <p className="mt-4 text-[11px] leading-5 text-slate-400">By submitting, you agree that your message details may be stored so I can respond to your enquiry.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-8 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="page-container flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <a href="#home" className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">Abhinav Chaudhary<span className="text-blue-700 dark:text-blue-400">.</span></a>
        <p className="text-xs text-slate-500 dark:text-slate-400">© {new Date().getFullYear()} Abhinav Chaudhary. Built with React & Tailwind CSS.</p>
        <a href="#home" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400">Back to top <ArrowUpRight size={14}/></a>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-white text-slate-900 antialiased dark:bg-slate-950 dark:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <TimelineSection id="experience" eyebrow="Where I’ve worked" title="Experience & growth." description="A placeholder timeline for your professional experience. Replace it with real roles and achievements." items={experience} icon={BriefcaseBusiness} kind="experience"/>
        <TimelineSection id="education" eyebrow="Learning journey" title="Education & foundations." description="Add your academic background, courses and other relevant learning milestones here." items={education} icon={GraduationCap} kind="education"/>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
