import type { Metadata } from 'next';
import { ProjectsView } from '../components/ProjectsView';
import { getPushedAt } from '@/lib/github';

export const metadata: Metadata = {
  title: 'Proyectos',
  description: 'Aplicaciones web, herramientas para agentes de IA y utilidades OSINT.',
  alternates: { canonical: '/projects' },
};

export default async function Projects() {
  return <ProjectsView pushed={await getPushedAt()} />;
}
