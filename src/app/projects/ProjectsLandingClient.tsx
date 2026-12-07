'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { MdArrowBack, MdArrowForward, MdArrowOutward, MdSearch } from 'react-icons/md';
import type { ProjectType } from '@/lib/api-types';

const haidiProjectSlug = 'haidi';

function sectorLabel(sector: string) {
  return sector
    .replace(/[_-]/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function projectHref(project: ProjectType) {
  return project.slug === haidiProjectSlug ? '/projects/haidi' : `/projects/${project.slug}`;
}

function projectTitle(project: ProjectType) {
  return project.slug === haidiProjectSlug ? 'HAIDI' : project.short_title || project.title;
}

export default function ProjectsLandingClient({
  projects,
  featuredProjects,
}: {
  projects: ProjectType[];
  featuredProjects: ProjectType[];
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeSector, setActiveSector] = useState('all');
  const [search, setSearch] = useState('');
  const sectors = useMemo(
    () => [...new Set(projects.map((project) => project.sector).filter((sector): sector is string => Boolean(sector)))].sort(),
    [projects],
  );
  const activeSlideIndex = featuredProjects.length ? activeSlide % featuredProjects.length : 0;
  const activeProject = featuredProjects[activeSlideIndex];
  const filteredProjects = projects.filter((project) => {
    const matchesSector = activeSector === 'all' || project.sector === activeSector;
    const searchText = [
      project.title,
      project.short_title,
      project.subtitle,
      project.description,
      project.sector,
      project.status,
      ...(project.focus || []),
    ].filter(Boolean).join(' ').toLowerCase();
    return matchesSector && searchText.includes(search.trim().toLowerCase());
  });

  const moveSlide = (direction: number) => {
    setActiveSlide((current) => (current + direction + featuredProjects.length) % featuredProjects.length);
  };

  return (
    <main className="min-h-screen w-full bg-background">
      {featuredProjects.length > 0 ? (
        <section id="featured" aria-labelledby="featured-heading" className="w-full">
          {activeProject ? (
            <div className="w-full overflow-hidden border-b border-outline-variant/60 bg-surface-container-lowest">
              <article aria-live="polite">
                <div className="relative h-[68svh] min-h-[520px] max-h-[820px] overflow-hidden bg-black">
                  {activeProject.cover_image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={activeProject.cover_image}
                      src={activeProject.cover_image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-black via-gray-800 to-black text-white">
                      <span className="px-8 text-center font-headline-lg text-6xl font-semibold md:text-9xl">
                        {projectTitle(activeProject)}
                      </span>
                    </div>
                  )}
                  {activeProject.cover_image ? <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-gray-800/35 to-transparent" /> : null}

                  <div className="absolute left-1/2 top-0 z-10 w-64 max-w-[calc(100%-9rem)] -translate-x-1/2 rounded-b-[50%] bg-university-deep-blue px-6 pb-4 pt-2 text-center font-bold text-white">
                    <span className="mb-0.5 block text-[9px] font-bold uppercase tracking-[0.16em]">
                      MCAAI project spotlight
                    </span>
                    <h1 id="featured-heading" className="font-headline-lg text-[12pt] font-bold">
                      Featured Projects
                    </h1>
                  </div>

                  {featuredProjects.length > 1 ? (
                    <>
                      <button
                        type="button"
                        aria-label="Previous featured project"
                        onClick={() => moveSlide(-1)}
                        className="absolute left-5 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-university-gold bg-university-gold text-university-deep-blue transition-colors hover:bg-university-gold/80 active:scale-95"
                      >
                        <MdArrowBack size={20} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next featured project"
                        onClick={() => moveSlide(1)}
                        className="absolute right-5 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-university-gold bg-university-gold text-university-deep-blue transition-colors hover:bg-university-gold/80 active:scale-95"
                      >
                        <MdArrowForward size={20} />
                      </button>
                    </>
                  ) : null}

                  <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-5 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-3xl">
                      <h3 className="font-headline-lg text-3xl text-white md:text-5xl">
                        {projectTitle(activeProject)}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-6 text-white/85 md:text-base">
                        {activeProject.subtitle || activeProject.description}
                      </p>
                    </div>
                    <Link
                      href={projectHref(activeProject)}
                      className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-surface-container-lowest px-5 text-sm font-semibold text-university-deep-blue transition-colors hover:bg-primary-fixed"
                    >
                      {activeProject.slug === haidiProjectSlug ? 'Explore HAIDI' : 'View project'}
                      <MdArrowOutward size={17} />
                    </Link>
                  </div>
                </div>

                {featuredProjects.length > 1 ? (
                  <div className="grid divide-y divide-outline-variant/60 bg-surface-container-low md:grid-cols-3 md:divide-x md:divide-y-0">
                    {featuredProjects.map((project, index) => (
                      <button
                        key={project.id}
                        type="button"
                        aria-current={index === activeSlideIndex ? 'true' : undefined}
                        onClick={() => setActiveSlide(index)}
                        className={`flex min-w-0 items-start gap-4 border-t-4 p-4 text-left transition-colors sm:p-5 ${
                          index === activeSlideIndex
                            ? 'border-primary bg-surface-container-lowest'
                            : 'border-transparent hover:bg-surface-container-lowest'
                        }`}
                      >
                        <div className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-outline-variant/60 bg-primary/10 text-xs font-semibold text-primary">
                          {project.cover_image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={project.cover_image} alt="" className="h-full w-full object-cover" />
                          ) : (
                            projectTitle(project).slice(0, 12)
                          )}
                        </div>
                        <span className="min-w-0">
                          <span className="block truncate text-xs font-semibold text-primary">
                            {String(index + 1).padStart(2, '0')} · {project.sector ? sectorLabel(project.sector) : 'Applied AI'}
                          </span>
                          <span className="mt-1 block truncate font-headline-lg text-base text-university-deep-blue">
                            {projectTitle(project)}
                          </span>
                          <span className="mt-1 block truncate text-xs text-on-surface-variant">
                            {project.status || 'Project'}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                ) : null}
              </article>
            </div>
          ) : null}
        </section>
      ) : null}

      <section id="registry" aria-labelledby="registry-heading" className="mx-auto max-w-container-max px-margin-mobile pb-16 pt-6 md:px-margin-desktop md:pb-20">
        <div className="mb-7">
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
            Open directory
          </span>
          <h2 id="registry-heading" className="font-headline-lg text-headline-lg text-university-deep-blue">
            Projects Registry
          </h2>
          <p className="mt-2 text-sm text-on-surface-variant">
            Search and explore {projects.length} published {projects.length === 1 ? 'project' : 'projects'}.
          </p>
        </div>

        <div className="mb-7 rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-4 shadow-sm">
          <div className="flex flex-col gap-4">
            <label className="relative block w-full max-w-xl">
              <MdSearch aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
              <span className="sr-only">Search projects</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search projects, sectors, or focus areas..."
                className="h-11 w-full rounded-lg border border-outline-variant bg-background pl-11 pr-4 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </label>
            {sectors.length > 0 ? (
              <div role="group" aria-label="Filter projects by sector" className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={activeSector === 'all'}
                  onClick={() => setActiveSector('all')}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    activeSector === 'all'
                      ? 'bg-primary text-on-primary'
                      : 'border border-outline-variant bg-background text-on-surface-variant hover:border-primary'
                  }`}
                >
                  All projects ({projects.length})
                </button>
                {sectors.map((sector) => (
                  <button
                    key={sector}
                    type="button"
                    aria-pressed={activeSector === sector}
                    onClick={() => setActiveSector(sector)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      activeSector === sector
                        ? 'bg-primary text-on-primary'
                        : 'border border-outline-variant bg-background text-on-surface-variant hover:border-primary'
                    }`}
                  >
                    {sectorLabel(sector)}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {filteredProjects.length ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article key={project.id} className="flex flex-col overflow-hidden rounded-2xl border border-outline-variant/60 bg-surface-container-lowest transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-md">
                <Link href={`/projects/${project.slug}`} className="group flex h-full flex-col">
                  <div className="relative aspect-[16/9] overflow-hidden bg-primary/10">
                    {project.cover_image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={project.cover_image} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/10 to-primary/20 px-6 text-center font-headline-lg text-xl text-primary">
                        {project.short_title || project.title}
                      </div>
                    )}
                    <span className="absolute bottom-3 left-3 rounded bg-university-deep-blue/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                      {project.status || 'Project'}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span className="rounded-full border border-primary-fixed-dim/50 bg-primary-fixed/40 px-3 py-1 text-xs font-semibold text-on-primary-fixed-variant">
                        {project.sector ? sectorLabel(project.sector) : 'Applied AI'}
                      </span>
                      {featuredProjects.some((featuredProject) => featuredProject.id === project.id) ? (
                        <span className="text-[10px] font-semibold uppercase tracking-wide text-primary">Featured</span>
                      ) : null}
                    </div>
                    <h3 className="font-headline-lg text-lg leading-6 text-university-deep-blue group-hover:text-primary">
                      {project.short_title || project.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-on-surface-variant">
                      {project.subtitle || project.description}
                    </p>
                    {(project.focus || []).length ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.focus?.slice(0, 3).map((focus) => (
                          <span key={focus} className="rounded-full border border-outline-variant/60 bg-background px-2.5 py-1 text-[11px] text-on-surface-variant">
                            {focus}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    <span className="mt-5 inline-flex items-center gap-1.5 border-t border-outline-variant/60 pt-4 text-sm font-semibold text-primary">
                      View project
                      <MdArrowForward size={16} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-outline-variant/60 bg-surface-container-lowest px-5 py-12 text-center text-sm text-on-surface-variant">
            No projects match your search. Try another term or sector.
          </p>
        )}
      </section>

      <section className="mx-auto max-w-container-max px-margin-mobile pb-16 md:px-margin-desktop md:pb-20">
        <div className="flex flex-col gap-6 rounded-2xl bg-university-deep-blue p-7 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-fixed">
              Collaboration and technology transfer
            </span>
            <h2 className="mt-3 font-headline-lg text-2xl text-white md:text-3xl">Build with MCAAI</h2>
            <p className="mt-3 text-sm leading-6 text-white/80 md:text-base">
              We work with researchers, communities, and institutions to develop locally grounded AI systems and research partnerships.
            </p>
          </div>
          <Link href="/contact" className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-surface-container-lowest px-5 text-sm font-semibold text-university-deep-blue transition-colors hover:bg-primary-fixed">
            Contact our team
          </Link>
        </div>
      </section>
    </main>
  );
}
