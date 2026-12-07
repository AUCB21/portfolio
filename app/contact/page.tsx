import type { Metadata } from 'next';
import { ContactView } from '../components/ContactView';

export const metadata: Metadata = {
  title: 'Contacto',
  description: '¿Tenés una propuesta o una consulta? Escribime y te respondo por mail.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return <ContactView />;
}
