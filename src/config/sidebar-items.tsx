import { Icon } from '@chakra-ui/react';
import { MdDashboard, MdPerson } from 'react-icons/md';

import { common } from '@/config/translations/common';
import { SidebarItemInfo } from '@/utils/router';

const items: SidebarItemInfo[] = [
  {
    name: <common.T text="dashboard" />,
    path: '/dash',
    icon: <Icon as={MdDashboard} />,
  },
  {
    name: <common.T text="profile" />,
    path: '/dash/profile',
    icon: <Icon as={MdPerson} />,
  },
];

export default items;
