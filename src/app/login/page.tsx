import type { Metadata } from 'next';
import LoginPageClient from './LoginPageClient';

export const metadata: Metadata = {
  title: 'Student Login',
  description:
    'Sign in to your miytech student account with institute-issued credentials.',
};

export default function LoginPage() {
  return <LoginPageClient />;
}
