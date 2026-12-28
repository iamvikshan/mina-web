import { Box } from '@chakra-ui/react';
import type { ReactNode } from 'react';

import { FooterSection } from './FooterSection';
import { Header } from './Header';
import { StatusPill } from './StatusPill';

interface LandingLayoutProps {
  children: ReactNode;
}

/**
 * LandingLayout
 * =============
 * Layout wrapper for landing page
 * Includes Header, Footer, and StatusPill
 */
export const LandingLayout = ({ children }: LandingLayoutProps) => {
  return (
    <Box minH="100vh" bg="night.shadow" color="white">
      <Header />
      <Box as="main">{children}</Box>
      <FooterSection />
      <StatusPill />
    </Box>
  );
};
