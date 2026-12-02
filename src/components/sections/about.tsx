import { SectionHeader } from "@/components/section-header"

const principles = [
  {
    title: "Read it twice",
    body: "Code gets read far more often than it gets written, so I name things carefully and keep functions short enough to hold in your head.",
  },
  {
    title: "Ship the small version",
    body: "A finished small thing teaches more than a large plan. I'd rather put something rough online and fix it in public.",
  },
  {
    title: "Learn by building",
    body: "Coursework covers the theory. Side projects are where I find out what I don't understand yet.",
  },
]

export function About() {
  return (
    <section aria-labelledby="about-title" id="about" className="bg-void/80 px-4 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="about-title"
          index="01"
          label="About"
          title={<>The part I like is when an idea turns into something you can click.</>}
        />

        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="reveal space-y-5 text-lg leading-relaxed text-ink-dim">
            <p>
              I'm Faris, a software engineering student. Most of what I make right now lives in a
              browser: JavaScript and React for the interface, Node.js and SQL for the parts you
              don't see.
            </p>
            <p>
              University keeps me busy with Python, Java and C++, which is where I picked up data
              structures, algorithms and the habit of thinking about what a program costs before I
              write it.
            </p>
            <p>
              I'm looking for internships and remote work where I can sit next to people who are
              better at this than I am.
            </p>
          </div>

          <ol className="reveal divide-y divide-line border-y border-line">
            {principles.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[2.5rem_1fr] gap-4 py-6">
                <span className="pt-1 font-mono text-xs text-hot">0{i + 1}</span>
                <div>
                  <h3 className="text-xl font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-dim">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
