import { Box, Flex } from '@chakra-ui/react';
import { ReactNode } from 'react';

import { useSelfUserQuery } from '@/api/hooks';
import { Navbar } from '@/components/layout/navbar';
import { LoadingPanel } from '@/components/panel/LoadingPanel';
import { QueryStatus } from '@/components/panel/QueryPanel';
import { sidebarBreakpoint } from '@/theme/breakpoints';

import { DefaultNavbar } from './navbar/default';
import { Sidebar, SidebarResponsive } from './sidebar';

export default function AppLayout({
  navbar,
  children,
  sidebar,
}: {
  navbar?: ReactNode;
  children?: ReactNode;
  sidebar?: ReactNode;
}) {
  const query = useSelfUserQuery();

  return (
    <Flex direction="row" h="full">
      <Sidebar sidebar={sidebar} />
      <Box display={{ base: 'block', xl: 'none' }}>
        <SidebarResponsive sidebar={sidebar} />
      </Box>
      <QueryStatus
        query={query}
        loading={<LoadingPanel />}
        error="Failed to load user info"
      >
        <Flex
          pos="relative"
          direction="column"
          height="100%"
          overflow="auto"
          w="full"
          maxWidth={{ base: '100%', xl: 'calc( 100% - 290px )' }}
          maxHeight="100%"
        >
          <Box
            top={0}
            mx="auto"
            maxW="1200px"
            zIndex="sticky"
            pos="sticky"
            w="full"
            pt={{ base: 0, sm: '16px' }}
            px={{ base: 0, sm: '30px' }}
          >
            <Navbar>{navbar ?? <DefaultNavbar />}</Navbar>
          </Box>
          <Box
            mx="auto"
            w="full"
            maxW="1200px"
            flex={1}
            my={{ base: '30px', xl: '50px' }}
            px={{ base: '24px', sm: '30px' }}
          >
            {children}
          </Box>
        </Flex>
      </QueryStatus>
    </Flex>
  );
}
