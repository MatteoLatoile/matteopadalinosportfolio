import Image from "next/image";
import { projects, type Project } from "@/lib/projects";
import { SectionHeading } from "./section-heading";

const RATIO: Record<Project["ratio"], string> = {
  wide: "aspect-[16/9]",
  tall: "aspect-[4/5]",
  square: "aspect-square",
};

/**
 * Cadre média.
 *
 * Tant qu'aucun fichier n'est renseigné dans `src/lib/projects.ts`, le cadre
 * reste une composition abstraite : ni fausse capture d'écran, ni interface
 * simulée. Les proportions sont déjà celles des médias à venir.
 */
function MediaFrame({ project }: { project: Project }) {
  const media = project.media[0];

  return (
    <div className={`relative w-full overflow-hidden border border-line bg-paper-dim ${RATIO[project.ratio]}`}>
      {media ? (
        media.video ? (
          <video
            className="h-full w-full object-cover"
            src={media.src}
            width={media.width}
            height={media.height}
            autoPlay
            muted
            loop
            playsInline
            aria-label={media.alt}
          />
        ) : (
          <Image
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="h-full w-full object-cover"
          />
        )
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[repeating-linear-gradient(115deg,transparent_0,transparent_27px,var(--color-line)_27px,var(--color-line)_28px)] opacity-45"
        />
      )}
    </div>
  );
}

export function Projects() {
  return (
    <section id="projets" className="shell scroll-mt-24 py-[var(--spacing-band)]">
      <SectionHeading
        index="01"
        title="Projets"
        aside={
          <p>
            Produits en exploitation et travaux de laboratoire. Les visuels sont ajoutés au fur et à
            mesure depuis mes propres rendus.
          </p>
        }
      />

      <div className="mt-20 flex flex-col gap-[var(--spacing-band)]">
        {projects.map((project, position) => {
          const mediaFirst = position % 2 === 0;

          return (
            <article key={project.slug} data-reveal className="flex flex-col gap-8">
              {/* Bandeau de titre, pleine largeur. */}
              <div className="flex flex-col gap-3 border-t border-line pt-5 lg:flex-row lg:items-baseline lg:justify-between lg:gap-10">
                <h3 className="type-section text-mega break-words text-ink">{project.title}</h3>
                <p className="type-meta shrink-0">
                  {project.index} — {project.kind}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Le média domine la section : 8 colonnes sur 12, alterné. */}
                <div
                  className={`lg:col-span-8 ${mediaFirst ? "lg:order-1" : "lg:order-2 lg:col-start-5"}`}
                >
                  <MediaFrame project={project} />
                </div>

                <div
                  className={`flex flex-col gap-5 lg:col-span-4 ${
                    mediaFirst ? "lg:order-2" : "lg:order-1 lg:col-start-1 lg:row-start-1"
                  }`}
                >
                  {project.summary ? (
                    <p className="max-w-[38ch] text-base leading-relaxed text-graphite">{project.summary}</p>
                  ) : null}

                  {project.facts.length > 0 ? (
                    <dl className="flex flex-col divide-y divide-line border-y border-line">
                      {project.facts.map((fact) => (
                        <div key={fact.label} className="flex justify-between gap-6 py-3">
                          <dt className="type-meta">{fact.label}</dt>
                          <dd className="text-right font-mono text-xs tracking-wide text-ink">
                            {fact.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}

                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="type-meta inline-flex w-fit items-center gap-2 !text-ink transition-colors hover:!text-mint-deep"
                    >
                      Ouvrir <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
