import { Helmet } from 'react-helmet-async';
import SectionHeading from '../components/SectionHeading';
import TimelineItem from '../components/TimelineItem';
import experience from '../data/experience.json';
import profile from '../data/profile.json';

export default function Experience() {
  return (
    <>
      <Helmet>
        <title>Experience · {profile.name}</title>
        <meta name="description" content="Internship experience across Developer Hub Corporation, Arch Technology and Elevvo Pathways." />
      </Helmet>

      <section className="max-w-5xl mx-auto px-6 md:px-8 pt-16 pb-6">
        <SectionHeading
          label="Career Timeline"
          title="Experience"
          subtitle="Three internships, one continuous thread: turning ML models into things people can actually use."
        />
      </section>

      <section className="max-w-5xl mx-auto px-6 md:px-8 pb-20">
        <div className="mt-6">
          {experience.map((item, i) => (
            <TimelineItem key={item.company} item={item} index={i} isLast={i === experience.length - 1} />
          ))}
        </div>
      </section>
    </>
  );
}
