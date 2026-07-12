import type { Metadata } from 'next';
import TrainingPageClient from './TrainingPageClient';

export const metadata: Metadata = {
  title: 'Training Methodology | miytech',
  description:
    'Discover the miytech way of training — LMS-powered learning, assessment-driven progress, and project-first curriculum. Real projects. Real outcomes. In Nandyal.',
};

export default function TrainingPage() {
  return <TrainingPageClient />;
}
