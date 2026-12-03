import {
  IGroupsAndMembers,
  ITeamCardData,
} from '@/modules/content/types/GroupsAndMembersTypes';
import { LightbulbIcon } from '@/shared/assets/icons/LightbulbIcon';

export const creativeOfficerData: IGroupsAndMembers[] = [
  {
    name: 'UX/UI Manager',
    members: [{ name: 'Sarita Lewis', link: 'https://sarita-lewis.com/' }],
  },
  {
    name: 'Creative Director',
    members: [
      {
        name: 'Jia Yu',
      },
      
    ],
  },
  {
    name: 'Editorial Designer',
    members: [
      {
      name: 'Daria Shalmina'
    },
    
  ],
  },
  {
    name: 'Graphic Artists',
    members: [
      {
        name: 'Zhiyao Ji'
      },
      {
        name: 'Olivia Xinyuan Xu'
      }
    ]
  },
  {
    name: 'Social Media',
    members: [{ name: 'Chrissie Loomis' }],
  },
  {
    name: 'Videographer',
    members: [{ name: 'Sarah Golder' }],
  },
  {
    name: 'Communication Officer',
    members: [{ name: 'Faith Antonioni' }],
  },
  {
    name: 'Webmaster',
    members:[{name: 'Mina Abadeer', link: 'https://linkedin.com/in/mina-abadeer-6794041a0'}]
  }
];

export const TeamCardData: ITeamCardData[] = [
  {
    title: 'Creative Officers',
    subtitle: 'Bringing vision to life.',
    color: 'red',
    Icon: LightbulbIcon,
    groupsOfMembers: creativeOfficerData,
  },
];
