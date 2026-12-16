import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ApplyCard from '@/components/ApplyCard';

export const metadata: Metadata = { title: 'Opening' };

const tracks = [
  {
    id: 'graduate',
    title: 'Graduate Program',
    chip: 'Priority',
    items: [
      // shown in orange so it stands out (professor's instruction 2026-12-16) — see HIGHLIGHT below
      'Fall 2027 admission (2027-2): 2 openings for the Ph.D. and integrated M.S./Ph.D. programs · 2027년 2학기 입학: 박사·석박통합과정 TO\u00a02명',
      'Integrated M.S./Ph.D. and Ph.D. programs (priority)',
      'M.S. admission: only through the AX Graduate School (AI dept. affiliation, same lab) — 3 openings · 석사 입학: AX대학원 입학 조건으로만 가능 — TO\u00a03명',
    ],
  },
  {
    id: 'intern',
    title: 'Undergraduate Intern',
    chip: 'By application',
    items: [
      'For undergraduates who hope to pursue graduate study in RIM Lab, or who want to explore graduate study here through hands-on research before deciding',
      'Work alongside graduate students on ongoing projects — arranged individually based on your interests and available positions',
      'Internship requests made only for general research experience — including internships to fulfill another university’s degree requirement — are not accepted',
      'The URECA undergraduate research program is also a great way to get started',
    ],
  },
  {
    id: 'fellow',
    title: 'Undergraduate Fellow',
    chip: 'Ongoing',
    items: [
      'Ongoing recruitment of undergraduate research fellows',
      'Own a project — mechanical design, electronics, control, or AI',
    ],
  },
  {
    id: 'postdoc',
    title: 'Postdoctoral Researcher',
    chip: 'Inquiries welcome',
    items: [
      'Open to researchers in robotic actuation, mechanism design, or robot learning',
      'Positions are opened as projects allow — inquiries are welcome at any time',
      'Email seokhwan@sogang.ac.kr with a CV and a short research statement',
    ],
  },
  {
    id: 'kitech',
    title: 'Sogang–KITECH Joint Program',
    chip: 'Recruiting',
    items: [
      'Joint M.S./Ph.D. with the KITECH 3D-Printing Manufacturing Innovation Center',
      'Robot-arm-based large-scale metal 3D printing — equipment, process monitoring & control, AI print-quality prediction',
      'Research at KITECH (Ansan) · coursework at Sogang (Seoul)',
      'Apply through the Application Form at the top of this page (mention the KITECH joint program)',
    ],
  },
];

/** Track items starting with one of these prefixes are emphasised in orange (current-TO notices). */
const HIGHLIGHT = ['Fall 2027 admission', 'M.S. admission'];

/** Sogang AX Graduate School (Dept. of Artificial Intelligence) — official site, linked from the M.S. notice. */
const AX_URL = 'https://ax.sogang.ac.kr';

/** Turn the AX Graduate School name (English or Korean) inside a notice into a link to its site. */
function withAxLink(text: string) {
  return text.split(/(AX Graduate School|AX대학원)/).map((seg, i) =>
    seg === 'AX Graduate School' || seg === 'AX대학원' ? (
      <a key={i} href={AX_URL} target="_blank" rel="noreferrer" className="underline decoration-orange-400/70 underline-offset-[3px] hover:text-orange-300">
        {seg} ↗
      </a>
    ) : (
      seg
    ),
  );
}

const funding: { name: string; desc: string; href?: string }[] = [
  { name: 'Full Funding Track', desc: 'Complete tuition coverage plus living expenses through government / industry research projects.' },
  { name: 'Albatross Fellowship', desc: '100% tuition for top 10% GPA.', href: 'https://gradsch.sogang.ac.kr/gradsch/gradsch04_3_2.html' },
  { name: 'Sogang Scholarship', desc: '70% tuition for GPA 3.7+.', href: 'https://gradsch.sogang.ac.kr/gradsch/gradsch04_3_2.html' },
  { name: 'External Graduates', desc: '50% tuition for 95th percentile and above.', href: 'https://gradsch.sogang.ac.kr/gradsch/gradsch04_3_2.html' },
  { name: 'Industry Collaboration Track', desc: 'Including the LG Electronics Smart Convergence Program.', href: 'https://me.sogang.ac.kr/v2/sub5_1.php' },
];

export default function OpeningPage() {
  return (
    <>
      <PageHero
        eyebrow="Opening"
        title={<>Ph.D. / M.S. / Undergraduate<br /><span className="grad-cyan">2026 – 2027 Openings</span></>}
        desc="We build high-performance robotic actuation hardware and the intelligent control that runs on it. If you want to design, machine, wire, and train robots with your own hands, this is your lab."
      />

      <section className="bg-rim-bg py-20">
        <div className="container-site">
          <Reveal>
            <div id="apply" className="scroll-mt-28">
              <ApplyCard />
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tracks.map((t, i) => (
              <Reveal key={t.id} delay={i * 90}>
                <div id={t.id} className="card card-hover h-full scroll-mt-28 p-8">
                  <span className="chip mb-3 inline-block border-rim-cyan/40 bg-rim-cyan/10 text-rim-cyan">{t.chip}</span>
                  <h2 className="h-sub">{t.title}</h2>
                  <ul className="mt-5 space-y-3">
                    {t.items.map((x) => {
                      const hot = HIGHLIGHT.some((h) => x.startsWith(h));
                      return (
                        <li key={x} className={`flex gap-3 text-[14px] leading-relaxed ${hot ? 'font-semibold text-orange-400' : 'text-rim-muted'}`}>
                          <span className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${hot ? 'bg-orange-400' : 'bg-rim-cyan'}`} />
                          {/* highlighted notices put the Korean half (after ' · ') on its own line */}
                          {hot ? <span>{x.split(' · ').map((part) => <span key={part} className="block">{withAxLink(part)}</span>)}</span> : x}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16">
            <p className="eyebrow">Financial Support</p>
            <h2 className="h-section mt-3">Funding &amp; scholarships</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {funding.map((f, i) => (
              <Reveal key={f.name} delay={i * 70}>
                <div className="card h-full p-6">
                  <h3 className="font-display text-[15px] font-semibold text-rim-cyan">{f.href ? <a href={f.href} target="_blank" rel="noreferrer" className="hover:underline">{f.name} ↗</a> : f.name}</h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-rim-muted">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
