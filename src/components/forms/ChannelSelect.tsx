import { Icon } from '@chakra-ui/react';
import { Props as SelectProps, SelectInstance } from 'chakra-react-select';
import { useRouter } from 'next/router';
import { forwardRef, useMemo } from 'react';
import { useController } from 'react-hook-form';
import { BsChatLeftText as ChatIcon } from 'react-icons/bs';
import { MdRecordVoiceOver } from 'react-icons/md';

import { GuildChannel } from '@/api/bot';
import { ChannelTypes } from '@/api/discord';
import { useGuildChannelsQuery } from '@/api/hooks';
import { Option, SelectField } from '@/components/forms/SelectField';
import { common } from '@/config/translations/common';
import { Override } from '@/utils/types';

import { FormCard } from './Form';
import { ControlledInput } from './types';

/**
 * Render an options
 */
const render = (channel: GuildChannel): Option => {
  const icon = () => {
    switch (channel.type) {
      case ChannelTypes.GUILD_STAGE_VOICE:
      case ChannelTypes.GUILD_VOICE: {
        return <Icon as={MdRecordVoiceOver} />;
      }
      default:
        return <ChatIcon />;
    }
  };

  return {
    label: channel.name,
    value: channel.id,
    icon: icon(),
  };
};

function mapOptions(channels: GuildChannel[]) {
  //channels in category
  const categories = new Map<string, GuildChannel[]>();
  //channels with no parent category
  const roots: GuildChannel[] = [];

  //group channels
  for (const channel of channels) {
    if (channel.category === null || channel.category === undefined)
      roots.push(channel);
    else {
      const category = categories.get(channel.category);

      if (category === null || category === undefined) {
        categories.set(channel.category, [channel]);
      } else {
        category.push(channel);
      }
    }
  }

  //map channels into select menu options
  return roots.map((channel) => {
    if (channel.type === ChannelTypes.GUILD_CATEGORY) {
      return {
        ...render(channel),
        options: categories.get(channel.id)?.map(render) ?? [],
      };
    }

    return render(channel);
  });
}

type Props = Override<
  SelectProps<Option, false>,
  {
    value?: string;
    onChange: (v: string) => void;
  }
>;

export const ChannelSelect = forwardRef<SelectInstance<Option, false>, Props>(
  ({ value, onChange, ...rest }, ref) => {
    const guild = useRouter().query.guild as string;
    const channelsQuery = useGuildChannelsQuery(guild);
    const isLoading = channelsQuery.isLoading;

    const selected =
      value !== null && value !== undefined
        ? channelsQuery.data?.find((c) => c.id === value)
        : null;
    const options = useMemo(
      () =>
        channelsQuery.data !== null && channelsQuery.data !== undefined
          ? mapOptions(channelsQuery.data)
          : [],
      [channelsQuery.data]
    );

    return (
      <SelectField<Option>
        isDisabled={isLoading}
        isLoading={isLoading}
        placeholder={<common.T text="select channel" />}
        value={
          selected !== null && selected !== undefined ? render(selected) : null
        }
        options={options}
        onChange={(e) => e !== null && e !== undefined && onChange(e.value)}
        ref={ref}
        {...rest}
      />
    );
  }
);

ChannelSelect.displayName = 'ChannelSelect';

export const ChannelSelectForm: ControlledInput<
  Omit<Props, 'value' | 'onChange'>
> = ({ control, controller, ...props }) => {
  const { field, fieldState } = useController(controller);

  return (
    <FormCard {...control} error={fieldState.error?.message}>
      <ChannelSelect {...field} {...props} />
    </FormCard>
  );
};
