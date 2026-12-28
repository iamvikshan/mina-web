import {
  Button,
  Center,
  Flex,
  Heading,
  Icon,
  SimpleGrid,
  Text,
} from '@chakra-ui/react';
import { useRouter } from 'next/router';
import { BsMailbox } from 'react-icons/bs';
import { FaRobot } from 'react-icons/fa';

import { useGuildInfoQuery } from '@/api/hooks';
import { FeatureItem } from '@/components/feature/FeatureItem';
import { Banner } from '@/components/GuildBanner';
import getGuildLayout from '@/components/layout/guild/get-guild-layout';
import { LoadingPanel } from '@/components/panel/LoadingPanel';
import { QueryStatus } from '@/components/panel/QueryPanel';
import { config } from '@/config/common';
import { guild as view } from '@/config/translations/guild';
import type { CustomGuildInfo } from '@/config/types/custom-types';
import { NextPageWithLayout } from '@/pages/_app';
import { getFeatures } from '@/utils/common';

const GuildPage: NextPageWithLayout = () => {
  const t = view.useTranslations();
  const guild = useRouter().query.guild as string;
  const query = useGuildInfoQuery(guild);

  return (
    <QueryStatus query={query} loading={<LoadingPanel />} error={t.error.load}>
      {query.data !== null && query.data !== undefined ? (
        <GuildPanel guild={guild} info={query.data} />
      ) : (
        <NotJoined guild={guild} />
      )}
    </QueryStatus>
  );
};

function GuildPanel({
  guild: id,
  info,
}: {
  guild: string;
  info: CustomGuildInfo;
}) {
  const t = view.useTranslations();

  return (
    <Flex direction="column" gap={5}>
      <Banner />
      <Flex direction="column" gap={5} mt={3}>
        <Heading size="md">{t.features}</Heading>
        <SimpleGrid columns={{ base: 1, md: 2, '2xl': 3 }} gap={3}>
          {getFeatures().map((feature) => (
            <FeatureItem
              key={feature.id}
              guild={id}
              feature={feature}
              enabled={info.enabledFeatures.includes(feature.id)}
            />
          ))}
        </SimpleGrid>
      </Flex>
    </Flex>
  );
}

function NotJoined({ guild }: { guild: string }) {
  const t = view.useTranslations();

  return (
    <Center flexDirection="column" gap={3} h="full" p={5}>
      <Icon w={50} h={50}>
        <BsMailbox />
      </Icon>
      <Text fontSize="xl" fontWeight="600">
        {t.error['not found']}
      </Text>
      <Text textAlign="center" color="TextSecondary">
        {t.error['not found description']}
      </Text>
      <Button
        colorPalette="brand"
        px={6}
        fontWeight="600"
        borderRadius="xl"
        bg={{
          _light:
            'linear-gradient(to right bottom, var(--chakra-colors-brand-500), var(--chakra-colors-brand-400))',
          _dark:
            'linear-gradient(to right bottom, var(--chakra-colors-brand-400), var(--chakra-colors-brand-500))',
        }}
        boxShadow={{
          _light: '1px 2px 5px var(--chakra-colors-brand-400)',
          _dark: '1px 2px 15px var(--chakra-colors-brand-400)',
        }}
        asChild
      >
        <a href={`${config.inviteUrl}&guild_id=${guild}`} target="_blank">
          <Icon>
            <FaRobot />
          </Icon>
          {t.bn.invite}
        </a>
      </Button>
    </Center>
  );
}

GuildPage.getLayout = (c) => getGuildLayout({ children: c });
export default GuildPage;

// Disable static generation
export const getServerSideProps = async () => ({ props: {} });
