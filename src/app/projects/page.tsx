import { api } from '@/lib/api';
import type { ProjectType } from '@/lib/api-types';
import { serialize } from '@/lib/serialize';
import ProjectsLandingClient from './ProjectsLandingClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Projects MCAAI',
  description: 'Explore MCAAI projects in language technology, disability inclusion, agriculture, and applied artificial intelligence.',
};

const INITIAL_FEATURED_SLUGS = [
  'acts-ai4d-dholuo-project',
  'ai4ksl-bridging-language-barrier-using-ai-for-kenyan-sign-language',
];

const haidiProject: ProjectType = {
  id: 'haidi',
  slug: 'haidi',
  title: 'Hub for AI and Disability Inclusion',
  short_title: 'HAIDI',
  subtitle: 'Making Africa’s AI future work for everyone',
  description: 'A pan-African coordination platform advancing disability-inclusive AI through evidence, innovation, and governance.',
  sector: 'disability',
  status: 'Active',
  cover_image: '/haidi/dee.png',
  focus: ['Disability Inclusion', 'Data Discovery', 'Ethical Governance'],
};

export default async function ProjectsPage() {
  const projects = serialize(
    (await api.getProjects()).filter(
      (project) => project.slug !== 'ai4d-hub-for-ai-and-disability-inclusion' &&
        project.slug !== 'ai4d-hub-ai-disability-inclusion',
    ),
  ) as ProjectType[];
  const savedFeatured = projects.filter((project) => project.is_featured).slice(0, 2);
  const databaseFeaturedProjects = savedFeatured.length
    ? savedFeatured
    : INITIAL_FEATURED_SLUGS
      .map((slug) => projects.find((project) => project.slug === slug))
      .filter((project) => project !== undefined);
  const featuredProjects = [haidiProject, ...databaseFeaturedProjects].slice(0, 3);

  return <ProjectsLandingClient projects={projects} featuredProjects={featuredProjects} />;
}
