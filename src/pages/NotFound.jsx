import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TbHome } from 'react-icons/tb';
import NeuralBackground from '../components/NeuralBackground';
import Button from '../components/Button';
import profile from '../data/profile.json';

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 · {profile.name}</title>
      </Helmet>
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden" style={{ background: 'var(--hero-gradient)' }}>
        <NeuralBackground className="absolute inset-0 w-full h-full" opacity={0.5} count={18} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative text-center px-6"
        >
          <p className="font-mono text-sm mb-2" style={{ color: 'var(--accent-secondary)' }}>Error 404</p>
          <h1 className="font-display text-7xl md:text-9xl font-bold mb-4 text-gradient">404</h1>
          <p className="text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>
            This page doesn't exist in the model's training data.
          </p>
          <Button to="/" variant="primary" icon={TbHome}>Back to home</Button>
        </motion.div>
      </section>
    </>
  );
}
