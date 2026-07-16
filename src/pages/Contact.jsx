import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { TbMail, TbMapPin, TbSend, TbCheck } from 'react-icons/tb';
import { iconMap } from '../utils/iconMap';
import profile from '../data/profile.json';
import socials from '../data/socials.json';

// No backend by design. This opens the visitor's email client pre-filled
// with their message. To wire up a real inbox without a backend, swap this
// for a Formspree / EmailJS endpoint — see README "Contact form" section.
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    const subject = encodeURIComponent(form.subject || `Portfolio inquiry from ${form.name}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputStyle = {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
  };

  return (
    <>
      <Helmet>
        <title>Contact · {profile.name}</title>
        <meta name="description" content="Get in touch for roles, freelance work or collaboration." />
      </Helmet>

      <section className="max-w-6xl mx-auto px-6 md:px-8 pt-16 pb-24 grid md:grid-cols-[1fr_1.3fr] gap-12">
        <div>
          <p className="eyebrow mb-2">Get in Touch</p>
          <h1 className="font-display text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Let's talk</h1>
          <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>
            Open to ML/AI engineering roles, freelance builds, and research collaboration. Reach out any way that's convenient.
          </p>

          <div className="space-y-4 mb-8">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 group">
              <span className="w-10 h-10 grid place-items-center rounded-full shrink-0" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <TbMail size={17} color="var(--accent-primary)" />
              </span>
              <span className="text-sm group-hover:opacity-80" style={{ color: 'var(--text-secondary)' }}>{profile.email}</span>
            </a>
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 grid place-items-center rounded-full shrink-0" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <TbMapPin size={17} color="var(--accent-primary)" />
              </span>
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{profile.location}</span>
            </div>
          </div>

          <div className="flex gap-3">
            {socials.map((s) => {
              const Icon = iconMap[s.icon];
              return (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="w-10 h-10 grid place-items-center rounded-full transition-transform hover:scale-110"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--accent-primary)' }}
                >
                  {Icon ? <Icon size={16} /> : s.name[0]}
                </a>
              );
            })}
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="card-surface rounded-2xl p-6 md:p-8 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="font-mono text-xs mb-1.5 block" style={{ color: 'var(--text-muted)' }}>Name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-lg text-sm outline-none" style={inputStyle} />
            </div>
            <div>
              <label className="font-mono text-xs mb-1.5 block" style={{ color: 'var(--text-muted)' }}>Email</label>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-lg text-sm outline-none" style={inputStyle} />
            </div>
          </div>
          <div>
            <label className="font-mono text-xs mb-1.5 block" style={{ color: 'var(--text-muted)' }}>Subject</label>
            <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-3.5 py-2.5 rounded-lg text-sm outline-none" style={inputStyle} />
          </div>
          <div>
            <label className="font-mono text-xs mb-1.5 block" style={{ color: 'var(--text-muted)' }}>Message</label>
            <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-3.5 py-2.5 rounded-lg text-sm outline-none resize-none" style={inputStyle} />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 font-mono text-sm font-medium px-5 py-2.5 rounded-lg transition-transform hover:-translate-y-0.5"
            style={{ background: 'var(--btn-primary)', color: '#071A14' }}
          >
            {sent ? <>Opened email client <TbCheck size={15} /></> : <>Send message <TbSend size={15} /></>}
          </button>
        </motion.form>
      </section>
    </>
  );
}
