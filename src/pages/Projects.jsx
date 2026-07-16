import { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { TbSearch } from 'react-icons/tb';
import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects.json';
import profile from '../data/profile.json';

const CATEGORIES = ['All', ...new Set(projects.map((p) => p.category))];
const PAGE_SIZE = 9;

export default function Projects() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let list = projects.filter((p) => {
      const matchesQuery =
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.techs.some((t) => t.toLowerCase().includes(query.toLowerCase()));
      const matchesCategory = category === 'All' || p.category === category;
      return matchesQuery && matchesCategory;
    });
    if (sort === 'newest') list = [...list].sort((a, b) => b.year.localeCompare(a.year));
    if (sort === 'oldest') list = [...list].sort((a, b) => a.year.localeCompare(b.year));
    if (sort === 'az') list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [query, category, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <Helmet>
        <title>Projects · {profile.name}</title>
        <meta name="description" content="Machine learning, computer vision, NLP and web development projects." />
      </Helmet>

      <section className="max-w-7xl mx-auto px-6 md:px-8 pt-16 pb-8">
        <p className="eyebrow mb-2">Project Index</p>
        <h1 className="font-display text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Projects</h1>
        <p className="max-w-xl mb-8" style={{ color: 'var(--text-muted)' }}>
          {projects.length} projects spanning computer vision, NLP/LLM systems, classical ML and web development.
        </p>

        <div className="flex flex-col md:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <TbSearch className="absolute left-3.5 top-1/2 -translate-y-1/2" size={16} color="var(--text-muted)" />
            <input
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
              placeholder="Search projects or tech..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm outline-none"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-4 py-2.5 rounded-lg text-sm outline-none font-mono"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="az">A &rarr; Z</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => { setCategory(c); setPage(1); }}
              className="font-mono text-xs px-3.5 py-1.5 rounded-full transition-colors"
              style={{
                background: category === c ? 'var(--accent-primary)' : 'var(--surface)',
                color: category === c ? '#071A14' : 'var(--text-secondary)',
                border: '1px solid var(--border)',
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="text-center py-20" style={{ color: 'var(--text-muted)' }}>No projects match your search.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {visible.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                onClick={() => setPage(n)}
                className="w-9 h-9 rounded-full font-mono text-sm"
                style={{
                  background: page === n ? 'var(--accent-primary)' : 'var(--surface)',
                  color: page === n ? '#071A14' : 'var(--text-secondary)',
                  border: '1px solid var(--border)',
                }}
              >
                {n}
              </button>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
