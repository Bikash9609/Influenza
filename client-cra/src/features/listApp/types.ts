import { OptionsListItem } from '@helpers/generateOptions';

export interface Step1Fields {
  userType: 'Individual' | 'influencer' | 'client';
  state: OptionsListItem | undefined;
  city: OptionsListItem | undefined;
}

export interface Step2Fields {
  category: OptionsListItem | undefined;
  subCategory: OptionsListItem | undefined;
  socialLinks: {
    platform: OptionsListItem | undefined | null;
    link: string;
    followers: string;
    followersType: string;
  }[];
}
