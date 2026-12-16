import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

const visualStyles = {
  commerce: 'from-amber-100 via-orange-50 to-rose-100 dark:from-amber-950/50 dark:via-slate-900 dark:to-rose-950/40',
  nexora: 'from-indigo-100 via-violet-50 to-sky-100 dark:from-indigo-950/60 dark:via-slate-900 dark:to-sky-950/40',
  flowboard: 'from-emerald-100 via-teal-50 to-cyan-100 dark:from-emerald-950/50 dark:via-slate-900 dark:to-cyan-950/40',
};

export default function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="project-card group"
    >
      <div className={`project-visual bg-gradient-to-br ${visualStyles[project.visual]}`}>
        <div className="absolute left-5 top-5 rounded-full border border-white/70 bg-white/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-600 backdrop-blur dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-300">Sample project</div>
        {project.visual === 'commerce' && (
          <div className="visual-window w-[78%] max-w-[330px] rotate-[-3deg]">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3"><span className="text-xs font-bold text-slate-900">atelier<span className="text-orange-500">.</span></span><span className="flex gap-2"><i className="visual-dot"/><i className="visual-dot"/><i className="visual-dot"/></span></div>
            <div className="grid grid-cols-2 gap-3 p-4"><div className="h-24 rounded-lg bg-gradient-to-br from-orange-200 to-rose-300"/><div className="flex flex-col justify-center"><span className="text-[9px] uppercase tracking-widest text-slate-400">New collection</span><b className="mt-1 text-sm text-slate-800">Made for<br/>everyday.</b><span className="mt-2 h-2 w-14 rounded bg-orange-400"/></div></div>
          </div>
        )}
        {project.visual === 'nexora' && (
          <div className="visual-window w-[78%] max-w-[330px] rotate-[2deg] p-4">
            <div className="mb-4 flex items-center gap-2"><span className="grid size-6 place-items-center rounded-md bg-indigo-600 text-[9px] font-bold text-white">N</span><b className="text-xs text-slate-800">Nexora AI</b><span className="ml-auto size-2 rounded-full bg-emerald-400"/></div>
            <div className="space-y-2"><div className="ml-auto h-6 w-3/5 rounded-lg rounded-br-sm bg-indigo-100"/><div className="h-10 w-4/5 rounded-lg rounded-bl-sm bg-slate-100"/><div className="h-6 w-2/3 rounded-lg rounded-bl-sm bg-slate-100"/><div className="ml-auto h-6 w-1/2 rounded-lg rounded-br-sm bg-indigo-100"/></div>
          </div>
        )}
        {project.visual === 'flowboard' && (
          <div className="visual-window w-[82%] max-w-[350px] rotate-[-2deg] p-4">
            <div className="mb-4 flex items-center justify-between"><b className="text-xs text-slate-800">Project overview</b><span className="rounded bg-emerald-50 px-2 py-1 text-[8px] font-semibold text-emerald-700">On track</span></div>
            <div className="grid grid-cols-3 gap-2"><div className="rounded-lg bg-slate-50 p-2"><span className="text-[8px] text-slate-400">To do</span><b className="mt-1 block text-lg text-slate-800">08</b></div><div className="rounded-lg bg-slate-50 p-2"><span className="text-[8px] text-slate-400">Doing</span><b className="mt-1 block text-lg text-slate-800">04</b></div><div className="rounded-lg bg-slate-50 p-2"><span className="text-[8px] text-slate-400">Done</span><b className="mt-1 block text-lg text-slate-800">16</b></div></div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-2/3 rounded-full bg-emerald-500"/></div>
          </div>
        )}
        <span className="absolute bottom-5 right-5 text-5xl font-semibold tracking-tighter text-slate-900/10 dark:text-white/10">{project.number}</span>
      </div>
      <div className="p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div><p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue-700 dark:text-blue-400">{project.type}</p><h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">{project.name}</h3></div>
          <ArrowUpRight className="mt-1 text-slate-400 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-slate-900 dark:group-hover:text-white" size={20}/>
        </div>
        <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-600 dark:text-slate-400">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="skill-chip">{item}</span>)}</div>
        <div className="mt-6 flex gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
          <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 transition hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"><Github size={15}/> GitHub <ExternalLink size={12}/></a>
          <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 transition hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400">Live demo <ExternalLink size={12}/></a>
        </div>
      </div>
    </motion.article>
  );
}
