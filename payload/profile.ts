import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';

import { IProfile } from '../component/profile/IProfile';

const profile: IProfile.Payload = {
  disable: false,

  name: {
    small: 'AI Research Engineer',
    title: '이승리',
  },
  contact: [
    {
      title: 'tmdrn9@naver.com',
      link: 'mailto:tmdrn9@naver.com',
      icon: faEnvelope,
    },
    {
      title: 'GitHub',
      link: 'https://github.com/tmdrn9',
      icon: faGithub,
    },
    {
      title: 'LinkedIn',
      link: 'https://linkedin.com/in/leeseunglee',
      icon: faLinkedin,
    },
  ],
};

export default profile;
