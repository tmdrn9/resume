import { ISkill } from '../component/skill/ISkill';

const researchAreas: ISkill.Skill = {
  category: 'Research Areas',
  items: [
    {
      title: 'Computer Vision',
    },
    {
      title: 'Generative AI',
    },
    {
      title: '3D Reconstruction',
    },
    {
      title: 'Agentic 3D Scene Generation',
    },
    {
      title: 'Multimodal Retrieval',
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
      title: 'JAX',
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
      title: 'MCP',
    },
    {
      title: 'Blender',
    },
    {
      title: 'GCP',
    },
    {
      title: 'Docker',
    },
    {
      title: 'Docker Compose',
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
  ],
};

const skill: ISkill.Payload = {
  disable: false,
  skills: [researchAreas, aiDevelopment, engineering],
};

export default skill;
