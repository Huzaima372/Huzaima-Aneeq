import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TbBrandGithub, TbExternalLink, TbPlayerPlay, TbArrowUpRight } from 'react-icons/tb';
import ProjectThumb from './ProjectThumb';

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: (index % 6) * 0.06 }}
      whileHover={{ y: -6 }}
      className="card-surface rounded-2xl overflow-hidden flex flex-col group"
    >
      <Link to={`/projects/${project.slug}`} className="block h-44 relative overflow-hidden">
        <div className="w-full h-full transition-transform duration-500 group-hover:scale-110">
          <ProjectThumb category={project.category} slug={project.slug} />
        </div>
        {project.featured && (
          <span
            className="absolute top-3 left-3 font-mono text-[10px] px-2 py-1 rounded-full"
            style={{ background: 'var(--accent-cta)', color: '#F3F6F3' }}
          >
            FEATURED
          </span>
        )}
        <span
          className="absolute top-3 right-3 font-mono text-[10px] px-2 py-1 rounded-full"
          style={{ background: 'var(--bg-secondary)', color: 'var(--accent-secondary)', border: '1px solid var(--border)' }}
        >
          {project.status}
        </span>
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <p className="eyebrow mb-1">{project.category} · {project.year}</p>
        <Link to={`/projects/${project.slug}`}>
          <h3 className="font-display text-lg font-semibold mb-2 flex items-center gap-1 group-hover:text-[var(--accent-primary)] transition-colors" style={{ color: 'var(--text-primary)' }}>
            {project.title}
            <TbArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </h3>
        </Link>
        <p className="text-sm mb-4 flex-1" style={{ color: 'var(--text-secondary)' }}>{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.techs.slice(0, 4).map((t) => (
            <span
              key={t}
              className="font-mono text-[11px] px-2 py-1 rounded-md"
              style={{ background: 'var(--surface)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 pt-3" style={{ borderTop: '1px solid var(--divider)' }}>
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noreferrer" aria-label="GitHub repository" style={{ color: 'var(--text-muted)' }} className="hover:text-[var(--accent-primary)] transition-colors">
              <TbBrandGithub size={18} />
            </a>
          )}
          {project.links.demo && (
            <a href={project.links.demo} target="_blank" rel="noreferrer" aria-label="Live demo" style={{ color: 'var(--text-muted)' }} className="hover:text-[var(--accent-primary)] transition-colors">
              <TbExternalLink size={18} />
            </a>
          )}
          {project.links.video && (
            <a href={project.links.video} target="_blank" rel="noreferrer" aria-label="Video demo" style={{ color: 'var(--text-muted)' }} className="hover:text-[var(--accent-primary)] transition-colors">
              <TbPlayerPlay size={18} />
            </a>
          )}
          <Link to={`/projects/${project.slug}`} className="ml-auto font-mono text-xs" style={{ color: 'var(--accent-secondary)' }}>
            Details &rarr;
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
