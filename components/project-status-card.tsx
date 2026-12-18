import type { ProjectStatus } from "@/lib/projects";

const groups = [
  { key: "done", title: "Ce qui fonctionne" },
  { key: "checked", title: "Ce qui a été vérifié" },
  { key: "next", title: "Ce qui reste à faire" },
] as const;

export function ProjectStatusCard({
  status,
}: Readonly<{ status: ProjectStatus }>) {
  return (
    <section className="mb-10 rounded-3xl bg-neutral-50 p-5 ring-1 ring-black/8 sm:p-8">
      <h3 className="text-balance text-xl font-semibold tracking-[-0.02em] text-black">
        Où en est le projet aujourd&apos;hui
      </h3>
      <dl className="mt-5 divide-y divide-black/10 border-t border-black/10">
        {groups.map(({ key, title }) => (
          <div
            key={key}
            className="py-5 last:pb-0 sm:grid sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6"
          >
            <dt className="font-semibold text-black">{title}</dt>
            <dd className="mt-2 sm:mt-0">
              <ul className="list-disc space-y-2 pl-5 leading-7 text-black/75">
                {status[key].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
