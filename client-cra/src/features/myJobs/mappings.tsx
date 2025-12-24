import { startCase } from 'lodash';
import { BsEye, BsEyeSlash, BsPencilSquare, BsSignStop, BsTrophy } from 'react-icons/bs';

import { Option } from '@components/SearchItem/ActionsMenu';
import { sentenceCase } from '@helpers/string';

export const moreOptionIcons: { [x: string]: React.ReactNode } = {
  Edit: <BsPencilSquare />,
  Bids: <BsTrophy />,
  Deactivate: <BsSignStop />,
  ShowProfileLinks: <BsEye />,
  HideProfileLinks: <BsEyeSlash />,
};

// Order in which to show ->
export const moreOptions = ['Edit', 'Bids', 'Deactivate'];

export const postMoreOptions: Option[] = moreOptions.map((item) => ({
  title: startCase(item),
  value: item.toLowerCase(),
  icon: moreOptionIcons[item],
  menuItemProps: { color: item === 'deactivate' ? 'error' : undefined },
}));

export const morePopoverOptions = (show: boolean) => [
  show
    ? {
        title: 'HideProfileLinks',
        sub: 'Hide your profile links from viewers of this project',
      }
    : {
        title: 'ShowProfileLinks',
        sub: 'Make your profile links visible to viewers in this project',
      },
  ...postMoreOptions,
];

export const postMorePopoverOptions: (
  showLinks: boolean,
  disableDeactivate: boolean
) => Option[] = (showLinks, disableDeactivate) =>
  morePopoverOptions(showLinks).map((item) => ({
    title: sentenceCase(item.title),
    value: item.title.toLowerCase(),
    icon: moreOptionIcons[item.title],
    sub: item.sub,
    menuItemProps: { disabled: item.title === 'Deactivate' && disableDeactivate },
  }));
