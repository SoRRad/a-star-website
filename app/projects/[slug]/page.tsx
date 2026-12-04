import type { Metadata } from "next";
import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, ExternalLink, Github, Mail, Newspaper } from "lucide-react";
import { projects } from "@/lib/projects";
import { team } from "@/lib/team";
import { collaborators } from "@/lib/collaborators";
import { phases } from "@/lib/phases";
import { publications } from "@/lib/publications";
import { getNewsByProject } from "@/lib/news";
import { getTalksByProject } from "@/lib/talks";
import { NewsCard } from "@/components/news/news-card";
import { TalkCard } from "@/components/resources/talk-card";
import { StatusPipeline } from "@/components/lab/status-pipeline";
import { PlayingCard } from "@/components/lab/playing-card";
import { CollaboratorCard } from "@/components/lab/collaborator-card";
import { ContentPlaceholder } from "@/components/lab/content-placeholder";
import { ProjectMediaGrid } from "@/components/lab/project-media";
// Only ever one of these renders per project, but a static import puts both in every
// project page's client bundle — gonogonet was shipping two demos it never mounts.
const MosiDemo = dynamic(() => import("@/components/lab/mosi-demo").then((m) => m.MosiDemo));
const SirisDemo = dynamic(() => import("@/components/lab/siris-demo").then((m) => m.SirisDemo));
import { PublicationCard } from "@/components/publications/publication-card";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Button } from "@/components/ui/button";
import { ModelCard } from "@/components/research/model-card";
import { mosiContent } from "@/content/projects/mosi";
import { sirisContent } from "@/content/projects/siris";
import { gonogonetContent } from "@/content/projects/gonogonet";
import { pageMetadata } from "@/lib/metadata";

type ProjectDetailContent = {
  problem?: string;
  clinicalNeed?: string;
  dataSources?: string;
  methods?: string;
  validationPlan?: string;
  currentStatus?: string;
};

const contentMap: Record<string, ProjectDetailContent> = {
  mosi: mosiContent,
  siris: sirisContent,
  gonogonet: gonogonetContent,
};

const GONOGONET_VIDEO_URL = "https://www.youtube.com/watch?v=MmcW8JK1Qv4";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return pageMetadata({
    path: `/projects/${slug}`,
    title: `${project.name} - ${project.longName}`,
    description: project.tagline,
    // The project's own card (./opengraph-image.tsx), so X/Twitter shows the same
    // preview as LinkedIn and Slack instead of the generic site card.
    image: `/projects/${slug}/opengraph-image`,
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const content = contentMap[slug];
  const projectPhases = phases.filter((p) =>
    project.phases.includes(p.id as (typeof project.phases)[number]),
  );
  const projectTeam = team.filter((m) => project.team.includes(m.slug));
  const projectCollaborators = collaborators.filter((c) => project.collaborators.includes(c.slug));
  const relatedPubs = publications.filter((p) => p.projects.includes(slug));
  const relatedTalks = getTalksByProject(slug);
  const projectNews = getNewsByProject(slug);
  const latestPress = projectNews.find((item) => item.category === "press");
  // The model card lists the project's key paper first; fall back to any linked publication.
  const keyPublication = [
    ...project.modelCard.relatedPublications.map((pubSlug) =>
      relatedPubs.find((p) => p.slug === pubSlug),
    ),
    ...relatedPubs,
  ].find((p) => p?.url && p.type !== "conference-abstract");
  const isGoNoGoNet = slug === "gonogonet";
  const isMosi = slug === "mosi";
  const isSiris = slug === "siris";
  const hasInteractiveDemo = isMosi || isSiris;

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs />

      <header className="mt-6 mb-12">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <StatusPipeline status={project.status} />
          {projectPhases.map((phase) => (
            <span
              key={phase.id}
              className="rounded-sm border border-[var(--color-border)] px-2 py-0.5 font-mono text-[10px] tracking-widest text-[var(--color-muted-foreground)] uppercase"
            >
              {phase.code} / {phase.title}
            </span>
          ))}
          {project.lastUpdated && (
            <span className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
              Updated {project.lastUpdated}
            </span>
          )}
        </div>

        <h1 className="font-display text-5xl font-semibold tracking-normal text-balance sm:text-6xl lg:text-7xl">
          {project.name}
        </h1>
        <p className="mt-3 text-xl font-medium text-[var(--color-muted-foreground)]">
          {project.longName}
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-[var(--color-muted-foreground)]">
          {project.tagline}
        </p>

        {latestPress && (
          <Link
            href={`/news/${latestPress.slug}`}
            className="mt-6 inline-flex items-start gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-2 text-sm font-medium transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            <Newspaper className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
            <span>
              <span className="text-[var(--color-muted-foreground)]">In the press:</span>{" "}
              {latestPress.title}
            </span>
            <ArrowRight className="mt-0.5 h-4 w-4 shrink-0" />
          </Link>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <Button asChild variant="accent" size="lg">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Visit the live tool
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
          )}
          {project.githubUrl && (
            <Button asChild variant="outline" size="lg">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
                View on GitHub
              </a>
            </Button>
          )}
          {keyPublication?.url && (
            <Button asChild variant="outline" size="lg">
              <a href={keyPublication.url} target="_blank" rel="noopener noreferrer">
                <BookOpen className="h-4 w-4" />
                Read the publication
              </a>
            </Button>
          )}
          <Button asChild variant="outline" size="lg">
            <Link href="/contact#collaborate">
              <Mail className="h-4 w-4" />
              Contact about this project
            </Link>
          </Button>
        </div>
      </header>

      <hr className="border-[var(--color-border)]" />

      <div className="mt-12 space-y-12">
        <ScientificSection eyebrow="The Problem" title="What is broken clinically?">
          {content?.problem ? (
            <Prose>{content.problem}</Prose>
          ) : (
            <ContentPlaceholder section="The Problem" slug={slug} />
          )}
        </ScientificSection>

        <ScientificSection eyebrow="Clinical Need" title="Why this matters in surgery">
          {content?.clinicalNeed ? (
            <Prose>{content.clinicalNeed}</Prose>
          ) : (
            <ContentPlaceholder section="Clinical Need" slug={slug} />
          )}
        </ScientificSection>

        <ScientificSection eyebrow="Data Sources" title="Where the data comes from">
          {content?.dataSources ? (
            <Prose>{content.dataSources}</Prose>
          ) : (
            <ContentPlaceholder section="Data Sources" slug={slug} />
          )}
        </ScientificSection>

        <ScientificSection eyebrow="Methods" title="Technical approach">
          {content?.methods ? (
            <Prose>{content.methods}</Prose>
          ) : (
            <ContentPlaceholder section="Methods / Approach" slug={slug} />
          )}
        </ScientificSection>

        <ScientificSection eyebrow="Validation Plan" title="How the claims will be tested">
          {content?.validationPlan ? (
            <Prose>{content.validationPlan}</Prose>
          ) : (
            <ContentPlaceholder section="Validation Plan" slug={slug} />
          )}
        </ScientificSection>

        <ScientificSection eyebrow="Current Status" title="What stage we're at">
          {content?.currentStatus ? (
            <Prose>{content.currentStatus}</Prose>
          ) : (
            <ContentPlaceholder section="Current Status" slug={slug} />
          )}
        </ScientificSection>

        <ScientificSection eyebrow="Model Card" title="Intended use, readiness, and limitations">
          <ModelCard project={project} publications={publications} />
        </ScientificSection>

        {project.media?.length || isGoNoGoNet || hasInteractiveDemo ? (
          <ScientificSection eyebrow="Project media" title="Demos and output previews">
            {isMosi && (
              <div className="mb-4">
                <MosiDemo liveUrl={project.liveUrl} />
              </div>
            )}
            {isSiris && (
              <div className="mb-4">
                <SirisDemo liveUrl={project.liveUrl} />
              </div>
            )}
            {project.media?.length ? <ProjectMediaGrid project={project} /> : null}
            {isGoNoGoNet && (
              <a
                href={GONOGONET_VIDEO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent)] hover:underline"
              >
                Watch the full annotated demo on YouTube
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </ScientificSection>
        ) : null}

        {projectTeam.length > 0 && (
          <ScientificSection eyebrow="Team" title="People behind this project">
            <div className="flex flex-wrap justify-start gap-4">
              {projectTeam.map((member, index) => (
                <div key={member.slug} className="w-[calc(50%-8px)] max-w-[180px] sm:w-[160px]">
                  <PlayingCard member={member} index={index} />
                </div>
              ))}
            </div>
          </ScientificSection>
        )}

        {projectCollaborators.length > 0 && (
          <ScientificSection eyebrow="Collaborating Institutions" title="Partners on this project">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projectCollaborators.map((collaborator) => (
                <CollaboratorCard key={collaborator.slug} collaborator={collaborator} />
              ))}
            </div>
          </ScientificSection>
        )}

        {relatedPubs.length > 0 && (
          <ScientificSection eyebrow="Related Publications" title="Research outputs">
            <div className="space-y-4">
              {relatedPubs.map((publication) => (
                <PublicationCard key={publication.slug} publication={publication} />
              ))}
            </div>
          </ScientificSection>
        )}

        {relatedTalks.length > 0 && (
          <ScientificSection eyebrow="Related talks" title="Courses, webinars, and presentations">
            <div className="grid gap-5 sm:grid-cols-2">
              {relatedTalks.map((talk) => (
                <TalkCard key={talk.slug} talk={talk} compact />
              ))}
            </div>
          </ScientificSection>
        )}

        {projectNews.length > 0 && (
          <ScientificSection eyebrow="Featured in news" title="Coverage and mentions">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projectNews.slice(0, 3).map((item) => (
                <NewsCard key={item.slug} item={item} />
              ))}
            </div>
          </ScientificSection>
        )}

        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
          <p className="eyebrow mb-2">Get involved</p>
          <p className="mb-4 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
            Interested in collaborating on {project.name}? We welcome clinical partnerships, dataset
            contributions, and research collaboration.
          </p>
          <Button asChild variant="accent">
            <Link href="/contact#collaborate">Reach out</Link>
          </Button>
        </div>
      </div>

      <div className="mt-16">
        <Link
          href="/research"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent)] hover:underline"
        >
          Back to Projects
        </Link>
      </div>
    </article>
  );
}

function ScientificSection({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <p className="eyebrow mb-2">{eyebrow}</p>
      <h2 className="font-display mb-4 text-xl font-semibold tracking-normal">{title}</h2>
      {children}
    </section>
  );
}

function Prose({ children }: { children: string }) {
  return (
    <p className="max-w-3xl text-base leading-relaxed text-pretty text-[var(--color-muted-foreground)]">
      {children}
    </p>
  );
}
