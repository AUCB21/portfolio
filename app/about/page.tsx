import type { Metadata } from 'next';
import { AboutView } from '../components/AboutView';

export const metadata: Metadata = {
  title: 'Sobre mí',
  description: 'Desarrollador full stack, consultor SAP Business One y estudiante de Ingeniería en Sistemas.',
  alternates: { canonical: '/about' },
};

export default function About() {
  return <AboutView />;
}
