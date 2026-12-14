import { ISkill } from '../component/skill/ISkill';

const researchAreas: ISkill.Skill = {
  category: 'Research Areas',
  items: [
    {
      title: 'Computer Vision',
    },
    {
      title: 'Detection & Segmentation',
    },
    {
      title: 'Generative AI',
    },
    {
      title: '3D Vision',
    },
    {
      title: 'Multimodal AI & Retrieval',
    },
  ],
};

const aiDevelopment: ISkill.Skill = {
  category: 'AI Development',
  items: [
    {
      title: 'Python',
    },
    {
      title: 'PyTorch',
    },
    {
      title: 'JAX/Flax',
    },
    {
      title: 'PyTorch3D',
    },
    {
      title: 'OpenCV',
    },
  ],
};

const engineering: ISkill.Skill = {
  category: 'Engineering',
  items: [
    {
      title: 'FastAPI',
    },
    {
      title: 'Docker',
    },
    {
      title: 'Docker Compose',
    },
    {
      title: 'GCP',
    },
    {
      title: 'CI/CD (GitHub Actions)',
    },
    {
      title: 'Linux',
    },
    {
      title: 'Git',
    },
    {
      title: 'MCP',
    },
    {
      title: 'Blender',
    },
  ],
};

const skill: ISkill.Payload = {
  disable: false,
  skills: [researchAreas, aiDevelopment, engineering],
};

export default skill;
