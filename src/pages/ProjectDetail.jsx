import { useParams, Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { TbBrandGithub, TbExternalLink, TbPlayerPlay, TbArrowLeft, TbCheck } from 'react-icons/tb';
import ProjectThumb from '../components/ProjectThumb';
import ProjectCard from '../components/ProjectCard';
import Button from '../components/Button';
import projects from '../data/projects.json';
import profile from '../data/profile.json';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return <Navigate to="/projects" replace />;

  const related = projects.filter((p) => p.category === project.category && p.slug !== slug).slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{project.title} · {profile.name}</title>
        <meta name="description" content={project.description} />
      </Helmet>

      <section className="max-w-5xl mx-auto px-6 md:px-8 pt-10 pb-4">
        <Link to="/projects" className="inline-flex items-center gap-1.5 font-mono text-sm mb-6" style={{ color: 'var(--accent-secondary)' }}>
          <TbArrowLeft size={15} /> All projects
        </Link>
        <p className="eyebrow mb-2">{project.category} &middot; {project.year}</p>
        <h1 className="font-display text-3xl md:text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>{project.title}</h1>
        <p className="text-lg max-w-2xl mb-6" style={{ color: 'var(--text-secondary)' }}>{project.description}</p>

        <div className="flex flex-wrap gap-3">
          {project.links.github && <Button href={project.links.github} variant="ghost" icon={TbBrandGithub}>GitHub</Button>}
          {project.links.demo && <Button href={project.links.demo} variant="secondary" icon={TbExternalLink}>Live Demo</Button>}
          {project.links.video && <Button href={project.links.video} variant="primary" icon={TbPlayerPlay}>Watch Demo</Button>}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 md:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="h-64 md:h-80 rounded-2xl overflow-hidden card-surface">
          <ProjectThumb category={project.category} slug={project.slug} />
        </motion.div>
      </section>

      <section className="max-w-5xl mx-auto px-6 md:px-8 py-8 grid md:grid-cols-[1fr_240px] gap-10">
        <div>
          <h2 className="font-display text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Highlights</h2>
          <ul className="space-y-3 mb-8">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <TbCheck size={17} className="mt-0.5 shrink-0" color="var(--accent-primary)" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside>
          <p className="eyebrow mb-3">Tech Stack</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techs.map((t) => (
              <span key={t} className="font-mono text-xs px-2.5 py-1.5 rounded-md" style={{ background: 'var(--surface)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
                {t}
              </span>
            ))}
          </div>
          <p className="eyebrow mb-2">Status</p>
          <p className="text-sm mb-6" style={{ color: 'var(--accent-primary)' }}>{project.status}</p>
        </aside>
      </section>

      {related.length > 0 && (
        <section style={{ background: 'var(--bg-secondary)' }}>
          <div className="max-w-5xl mx-auto px-6 md:px-8 py-16">
            <h2 className="font-display text-xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>More in {project.category}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
