import { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import {
  TbDownload, TbBriefcase, TbMail, TbChevronDown, TbSchool, TbMicroscope,
} from 'react-icons/tb';
import { iconMap } from '../utils/iconMap';
import NeuralBackground from '../components/NeuralBackground';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import SkillCard from '../components/SkillCard';
import HoverExpandGallery from '../components/HoverExpandGallery';
import CourseCarousel from '../components/CourseCarousel';
import SectionDivider from '../components/SectionDivider';
import Lightbox from '../components/Lightbox';
import profile from '../data/profile.json';
import socials from '../data/socials.json';
import projects from '../data/projects.json';
import skills from '../data/skills.json';
import certifications from '../data/certifications.json';

const featured = projects.filter((p) => p.featured).slice(0, 3);
const internshipCerts = certifications.filter((c) => c.type === 'internship');
const courseCerts = certifications.filter((c) => c.type === 'course');

export default function Home() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <>
      <Helmet>
        <title>{profile.name} · Machine Learning Engineer</title>
        <meta name="description" content={profile.summary} />
      </Helmet>

      {/* HERO — centered */}
      <section className="relative overflow-hidden" style={{ background: 'var(--hero-gradient)' }}>
        <img
          src="https://images.unsplash.com/photo-1644088379091-d574269d422f?auto=format&fit=crop&w=1600&q=70"
          alt=""
          aria-hidden="true"
          className="section-bg-photo"
        />
        <div className="section-bg-overlay" />
        <NeuralBackground className="absolute inset-0 w-full h-full" opacity={0.35} count={26} />

        <div className="relative max-w-3xl mx-auto px-6 md:px-8 pt-20 pb-20 md:pt-28 md:pb-28 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative mb-8"
          >
            <div
              className="absolute inset-0 rounded-full blur-3xl"
              style={{ background: 'var(--accent-primary)', opacity: 0.22 }}
            />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-40 h-40 md:w-48 md:h-48"
            >
              <img
                src="/profile/about-nobg.png"
                alt={profile.name}
                className="relative z-10 w-full h-full object-cover rounded-full card-surface p-1.5"
              />
              <svg className="absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] -z-10" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="46" fill="none" stroke="var(--accent-primary)" strokeWidth="0.5" strokeDasharray="2 3" opacity="0.5" />
              </svg>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <p className="eyebrow mb-4">Welcome to my portfolio</p>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.03] mb-4" style={{ color: 'var(--text-primary)' }}>
              Hi, I'm {profile.name.split(' ')[0]}
            </h1>
            <div className="font-display text-xl md:text-3xl font-medium mb-6 h-10 text-gradient">
              <TypeAnimation
                sequence={profile.roles.flatMap((r) => [r, 2000])}
                wrapper="span"
                speed={45}
                repeat={Infinity}
              />
            </div>
            <p className="text-base md:text-lg mb-8 max-w-lg mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {profile.tagline}
            </p>

            <div className="flex flex-wrap justify-center gap-3 mb-8">
              <Button href={profile.resumeFile} variant="primary" icon={TbDownload}>Download Resume</Button>
              <Button to="/projects" variant="secondary" icon={TbBriefcase}>View Projects</Button>
              <Button to="/contact" variant="ghost" icon={TbMail}>Contact Me</Button>
            </div>

            <div className="flex items-center justify-center gap-3">
              {socials.map((s) => {
                const Icon = iconMap[s.icon];
                return (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="w-10 h-10 grid place-items-center rounded-full transition-transform hover:scale-110 hover:-translate-y-0.5"
                    style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--accent-primary)' }}
                  >
                    {Icon ? <Icon size={16} /> : s.name[0]}
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
        >
          <TbChevronDown size={22} color="var(--accent-secondary)" />
        </motion.div>
      </section>

      <div className="py-3" style={{ background: 'var(--bg-secondary)' }}><SectionDivider /></div>

      {/* STAT STRIP */}
      <section style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ['3', 'Internships'],
            ['18+', 'Projects Shipped'],
            ['12', 'Certifications'],
            ['98%+', 'Peak Model Accuracy'],
          ].map(([num, label]) => (
            <div key={label}>
              <p className="font-display text-3xl md:text-4xl font-bold text-gradient">{num}</p>
              <p className="font-mono text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{label}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="py-3" style={{ background: 'var(--bg-secondary)' }}><SectionDivider /></div>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-20 max-w-4xl mx-auto px-6 md:px-8 py-20 text-center">
        <SectionHeading label="About Me" title="Professional Summary" />
        <p className="text-base md:text-lg leading-relaxed mb-5 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
          {profile.summary}
        </p>
        <p className="text-base leading-relaxed mb-14 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
          I care most about the last mile: taking a model that works in a notebook and turning it into something a real
          person can use, whether that's a diagnostic assistant, a document-grounded chatbot, or a public
          Hugging Face demo. My career objective is to keep working at that intersection of research-grade modeling
          and production-grade delivery.
        </p>

        <div className="grid md:grid-cols-2 gap-5 text-left mb-14">
          {profile.education.map((e, i) => (
            <motion.div
              key={e.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="card-surface rounded-xl p-6"
            >
              <div className="flex items-start gap-3 mb-2">
                <TbSchool size={22} color="var(--accent-primary)" className="mt-1 shrink-0" />
                <div>
                  <h3 className="font-display font-semibold" style={{ color: 'var(--text-primary)' }}>{e.degree}</h3>
                  <p className="text-sm" style={{ color: 'var(--accent-secondary)' }}>{e.institution}</p>
                </div>
              </div>
              <p className="font-mono text-xs mb-2" style={{ color: 'var(--text-muted)' }}>{e.location} &middot; {e.period}</p>
              {e.detail && <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{e.detail}</p>}
            </motion.div>
          ))}
        </div>

        <p className="eyebrow mb-6">Research Interests</p>
        <div className="grid md:grid-cols-2 gap-5 text-left mb-14">
          {profile.researchInterests.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="card-surface rounded-xl p-6 flex gap-3"
            >
              <TbMicroscope size={22} color="var(--accent-secondary)" className="mt-1 shrink-0" />
              <div>
                <h3 className="font-medium mb-1.5" style={{ color: 'var(--text-primary)' }}>{r.title}</h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{r.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="eyebrow mb-6">Languages</p>
        <div className="flex flex-wrap justify-center gap-4">
          {profile.languages.map((l) => (
            <div key={l.name} className="card-surface rounded-xl px-5 py-4 min-w-[160px]">
              <p className="font-display font-semibold" style={{ color: 'var(--text-primary)' }}>{l.name}</p>
              <p className="font-mono text-xs" style={{ color: 'var(--accent-primary)' }}>{l.level}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="py-3"><SectionDivider /></div>

      {/* SKILLS */}
      <section id="skills" className="scroll-mt-20" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-20">
          <SectionHeading
            label="Toolkit"
            title="Skills & Toolkit"
            subtitle="Organized by where each tool sits in a typical ML pipeline — from raw data to a deployed interface."
          />
          <div className="space-y-14 mt-4">
            {skills.map((group) => (
              <div key={group.category}>
                <h3 className="font-display text-xl font-semibold mb-5 text-center" style={{ color: 'var(--text-primary)' }}>
                  {group.category}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {group.items.map((s, i) => <SkillCard key={s.name} skill={s} index={i} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="py-3" style={{ background: 'var(--bg-secondary)' }}><SectionDivider /></div>

      {/* CERTIFICATIONS — internship gallery + course-completion slideshow */}
      <section id="certifications" className="scroll-mt-20 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1636231945376-3d40fdcbc462?auto=format&fit=crop&w=1600&q=70"
          alt=""
          aria-hidden="true"
          className="section-bg-photo"
        />
        <div className="section-bg-overlay" />
        <div className="relative max-w-6xl mx-auto px-6 md:px-8 py-20">
          <SectionHeading
            label="Credentials"
            title="Certifications"
            subtitle="Hands-on internships and course completions that back up the skills above. Hover a panel to expand it, click to view full-size."
          />

          <p className="eyebrow mb-5 text-center">Internships</p>
          <div className="mb-16">
            <HoverExpandGallery items={internshipCerts} onOpen={setActiveCert} height={380} />
          </div>

          <p className="eyebrow mb-5 text-center">Course Completions</p>
          <CourseCarousel items={courseCerts} onOpen={setActiveCert} height={420} />
        </div>
      </section>

      <Lightbox item={activeCert} onClose={() => setActiveCert(null)} />

      <div className="py-3"><SectionDivider /></div>

      {/* FEATURED PROJECTS */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-20 text-center">
        <SectionHeading
          label="Featured Work"
          title="Selected Projects"
          subtitle="A few systems I've shipped end-to-end, from raw data to a live deployment."
        />
        <div className="grid md:grid-cols-3 gap-6 text-left">
          {featured.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
        </div>
        <div className="mt-10">
          <Button to="/projects" variant="secondary" icon={TbBriefcase}>View all projects</Button>
        </div>
      </section>

      <div className="py-3"><SectionDivider /></div>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-24 text-center">
        <p className="eyebrow mb-3">Let's build something</p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
          Have a project in mind?
        </h2>
        <p className="max-w-xl mx-auto mb-8" style={{ color: 'var(--text-muted)' }}>
          I'm always open to discussing ML/AI engineering roles, freelance builds, or research collaboration.
          {' '}For recent work, visit <a className="underline underline-offset-4" href="https://huzaima.aneeqorax.site/">my current portfolio</a>.
          {' '}For a business website or automation project, explore <a className="underline underline-offset-4" href="https://aneeqorax.site/">ANEEQORAX</a>.
        </p>
        <Button to="/contact" variant="primary" icon={TbMail}>Get in touch</Button>
      </section>
    </>
  );
}
