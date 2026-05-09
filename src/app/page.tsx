import type { Metadata } from 'next';
import HomePage from '@/components/home-page-refactored';

export const metadata: Metadata = {
  title: 'Royal Marriage Lawn | Make Your Dream Wedding Come True'
};

export default function Page() {
  return <HomePage />;
}
