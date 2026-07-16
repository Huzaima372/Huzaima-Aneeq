import { Helmet } from 'react-helmet-async';
import { TbDownload } from 'react-icons/tb';
import Button from '../components/Button';
import profile from '../data/profile.json';

export default function Resume() {
  return (
    <>
      <Helmet>
        <title>Resume · {profile.name}</title>
        <meta name="description" content="Download or preview my resume." />
      </Helmet>

      <section className="max-w-5xl mx-auto px-6 md:px-8 pt-16 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-2">Resume</p>
          <h1 className="font-display text-4xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Resume</h1>
          <p style={{ color: 'var(--text-muted)' }}>Preview it below, or download the PDF directly.</p>
        </div>
        <Button href={profile.resumeFile} variant="primary" icon={TbDownload}>Download PDF</Button>
      </section>

      <section className="max-w-5xl mx-auto px-6 md:px-8 pb-24">
        <div className="card-surface rounded-2xl overflow-hidden" style={{ height: '80vh' }}>
          <iframe src={profile.resumeFile} title="Resume preview" className="w-full h-full" style={{ border: 'none' }} />
        </div>
      </section>
    </>
  );
}
