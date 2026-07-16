import { TbEye, TbMessageChatbot, TbChartHistogram, TbCode } from 'react-icons/tb';

// Real, category-matched photography (licensed for free use) so every
// project card shows something concrete instead of a blank placeholder.
const CATEGORY_META = {
  'Computer Vision': {
    icon: TbEye,
    photo: 'https://images.unsplash.com/photo-1758691463110-697a814b2033?auto=format&fit=crop&w=1000&q=80',
  },
  'NLP & LLM': {
    icon: TbMessageChatbot,
    photo: 'https://images.unsplash.com/photo-1676573408178-a5f280c3a320?auto=format&fit=crop&w=1000&q=80',
  },
  'Machine Learning': {
    icon: TbChartHistogram,
    photo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
  },
  'Web Development': {
    icon: TbCode,
    photo: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1000&q=80',
  },
};

export default function ProjectThumb({ category }) {
  const meta = CATEGORY_META[category] || CATEGORY_META['Machine Learning'];
  const Icon = meta.icon;

  return (
    <div className="relative w-full h-full overflow-hidden" style={{ background: 'var(--surface)' }}>
      <img
        src={meta.photo}
        alt={category}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(22,24,27,.35) 0%, rgba(22,24,27,.55) 100%)' }}
      />
      <div className="absolute inset-0 grid place-items-center">
        <div
          className="w-14 h-14 rounded-2xl grid place-items-center"
          style={{ background: 'rgba(255,255,255,.92)', border: '1px solid rgba(255,255,255,.6)', boxShadow: 'var(--card-shadow)' }}
        >
          <Icon size={26} color="var(--accent-primary)" />
        </div>
      </div>
    </div>
  );
}
