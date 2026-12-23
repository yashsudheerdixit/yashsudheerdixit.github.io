import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  ADDITIONAL_REPOS,
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE,
  FEATURED_PROJECTS,
  FILTER_TABS,
  PROFILE,
  RESUME_URL,
  SKILL_GROUPS,
  SYSTEMS_LABS,
  type ProjectCategory,
} from './data/portfolio';
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconGithub,
  IconLinkedin,
  IconMail,
  IconMoon,
  IconSun,
} from './components/Icons';

export function App() {
  const [dark, setDark] = useState(true);
  const [themePop, setThemePop] = useState(false);
  const [activeTab, setActiveTab] = useState<ProjectCategory>('All');
  const [copied, setCopied] = useState(false);
  const [pillStyle, setPillStyle] = useState({ width: 0, x: 0 });
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setDark(isDark);
  }, []);

  useEffect(() => {
    const updatePill = () => {
      const btn = tabRefs.current[activeTab];
      if (!btn) return;
      setPillStyle({ width: btn.offsetWidth, x: btn.offsetLeft });
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activeTab]);

  const handleMagneticMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
    e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}px`);
    e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}px`);
  };

  const resetMagnetic = (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--mx', '0px');
    e.currentTarget.style.setProperty('--my', '0px');
  };

  const handleCardTilt = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.setProperty('--rx', `${(-py * 5).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--ry', `${(px * 5).toFixed(2)}deg`);
  };

  const resetCardTilt = (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    setThemePop(false);
    requestAnimationFrame(() => setThemePop(true));
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const showFeatured = activeTab !== 'Systems & Linux';
  const showSystemsLabs = activeTab === 'All' || activeTab === 'Systems & Linux';
  const visibleProjects =
    activeTab === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === activeTab);

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#0B0D10] dark:text-[#E6EDF3]">
      {/* Sticky Top Nav */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-[#1F2630] dark:bg-[#0B0D10]/85">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-6">
          <a
            href="#top"
            className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-slate-900 dark:text-[#E6EDF3]"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-slate-100 text-xs font-bold text-[#0284C7] dark:border-[#1F2630] dark:bg-[#12161C] dark:text-[#38BDF8]">
              YD
            </span>
            <span className="hidden sm:inline">yash.dixit</span>
          </a>

          <nav className="flex items-center gap-1 sm:gap-4 text-xs sm:text-sm font-medium text-slate-600 dark:text-[#8B949E]">
            <a
              href="#projects"
              className="rounded-md px-2 py-1 transition-colors hover:text-slate-900 dark:hover:text-[#E6EDF3]"
            >
              <span className="hidden md:inline font-mono text-[11px] text-[#0284C7] dark:text-[#38BDF8] mr-1">
                01
              </span>
              Projects
            </a>
            <a
              href="#systems-labs"
              className="hidden sm:inline-block rounded-md px-2 py-1 transition-colors hover:text-slate-900 dark:hover:text-[#E6EDF3]"
            >
              <span className="hidden md:inline font-mono text-[11px] text-[#0284C7] dark:text-[#38BDF8] mr-1">
                02
              </span>
              Systems Labs
            </a>
            <a
              href="#experience"
              className="rounded-md px-2 py-1 transition-colors hover:text-slate-900 dark:hover:text-[#E6EDF3]"
            >
              <span className="hidden md:inline font-mono text-[11px] text-[#0284C7] dark:text-[#38BDF8] mr-1">
                03
              </span>
              Experience
            </a>
            <a
              href="#contact"
              className="hidden sm:inline-block rounded-md px-2 py-1 transition-colors hover:text-slate-900 dark:hover:text-[#E6EDF3]"
            >
              <span className="hidden md:inline font-mono text-[11px] text-[#0284C7] dark:text-[#38BDF8] mr-1">
                04
              </span>
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`toggle-squash inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#38BDF8] hover:text-[#0284C7] dark:border-[#1F2630] dark:bg-[#12161C] dark:text-[#8B949E] dark:hover:border-[#38BDF8]/60 dark:hover:text-[#38BDF8] ${themePop ? 'is-pop' : ''}`}
            >
              {dark ? <IconSun className="h-4 w-4" /> : <IconMoon className="h-4 w-4" />}
            </button>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
              className="magnetic-btn inline-flex items-center gap-1 rounded-lg border border-[#0284C7]/30 bg-[#0284C7]/10 px-3 py-1.5 text-xs font-semibold text-[#0284C7] hover:bg-[#0284C7]/15 dark:border-[#38BDF8]/40 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8] dark:hover:bg-[#38BDF8]/20"
            >
              Resume
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-5 sm:px-6">
        {/* Hero */}
        <section className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-[#1F2630]">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-[#1F2630] dark:bg-[#12161C] dark:text-[#8B949E]">
            <span className="h-2 w-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
            {PROFILE.eyebrow}
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 dark:text-[#E6EDF3] sm:text-5xl">
            {PROFILE.name}
          </h1>
          <p className="mt-2 text-xl font-semibold tracking-tight text-[#0284C7] dark:text-[#38BDF8] sm:text-2xl">
            {PROFILE.headline}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-[#8B949E]">
            {PROFILE.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
              className="magnetic-btn inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0369A1] dark:bg-[#38BDF8] dark:text-[#0B0D10] dark:hover:bg-[#0EA5E9]"
            >
              View Projects
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-link py-2.5 px-3.5 text-sm"
            >
              <IconGithub className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-link py-2.5 px-3.5 text-sm"
            >
              <IconLinkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="pill-link py-2.5 px-3.5 text-sm"
            >
              <IconMail className="h-4 w-4" />
              Email
            </a>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-16 border-b border-slate-200/80 dark:border-[#1F2630]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium text-[#0284C7] dark:text-[#38BDF8]">
                01 / Featured Work
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight">Featured Projects</h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="tab-glide-track inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-[#1F2630] dark:bg-[#12161C]"
            >
              {pillStyle.width > 0 && (
                <span
                  aria-hidden="true"
                  className="tab-glide-indicator bg-[#0284C7] shadow-sm dark:bg-[#38BDF8]"
                  style={{
                    width: `${pillStyle.width}px`,
                    transform: `translateX(${pillStyle.x}px)`,
                  }}
                />
              )}
              {FILTER_TABS.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    ref={(el) => {
                      tabRefs.current[tab] = el;
                    }}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`relative z-10 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-200 active:scale-[0.96] ${
                      isActive
                        ? 'text-white dark:text-[#0B0D10]'
                        : 'text-slate-600 hover:text-slate-900 dark:text-[#8B949E] dark:hover:text-[#E6EDF3]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {showFeatured && (
            <div key={activeTab} className="mt-8 grid gap-5 md:grid-cols-2">
              {visibleProjects.map((project, idx) => (
                <article
                  key={project.id}
                  onMouseMove={handleCardTilt}
                  onMouseLeave={resetCardTilt}
                  style={{ animationDelay: `${Math.min(idx * 45, 220)}ms` }}
                  className="card-surface card-handoff flex flex-col p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-[#E6EDF3]">
                      {project.title}
                    </h3>
                    <span className="shrink-0 rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:border-[#1F2630] dark:bg-[#0B0D10] dark:text-[#8B949E]">
                      {project.category}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#8B949E]">
                    {project.summary}
                    {project.note && (
                      <span className="ml-1 text-slate-500 dark:text-[#8B949E]/80 italic">
                        ({project.note})
                      </span>
                    )}
                  </p>

                  {project.metrics && (
                    <p className="mt-4 rounded-lg border border-slate-200/80 bg-white px-3 py-2 font-mono text-[11px] leading-relaxed text-[#0284C7] dark:border-[#1F2630] dark:bg-[#0B0D10] dark:text-[#38BDF8]">
                      {project.metrics}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-slate-200/80 bg-slate-100/80 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-[#1F2630] dark:bg-[#0B0D10] dark:text-[#8B949E]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          link.primary
                            ? 'inline-flex items-center gap-1 rounded-lg bg-[#0284C7]/10 border border-[#0284C7]/30 px-3 py-1.5 text-xs font-semibold text-[#0284C7] transition-colors hover:bg-[#0284C7]/15 dark:border-[#38BDF8]/40 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8] dark:hover:bg-[#38BDF8]/20'
                            : 'pill-link'
                        }
                      >
                        {link.label}
                        <IconArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Systems Labs */}
          {showSystemsLabs && (
            <div id="systems-labs" className={showFeatured ? 'mt-12 pt-10 border-t border-slate-200/80 dark:border-[#1F2630]' : 'mt-8'}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <p className="font-mono text-xs font-medium text-[#0284C7] dark:text-[#38BDF8]">
                    02 / Systems, Networking &amp; Linux Labs
                  </p>
                  <h3 className="mt-1 text-xl font-bold tracking-tight">
                    Low-Level &amp; Reliability Engineering
                  </h3>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#8B949E]">
                  Independent / Academic Labs
                </span>
              </div>

              <div className="mt-6 grid gap-3">
                {SYSTEMS_LABS.map((lab) => (
                  <a
                    key={lab.name}
                    href={lab.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-surface group flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-slate-900 group-hover:text-[#0284C7] dark:text-[#E6EDF3] dark:group-hover:text-[#38BDF8]">
                          {lab.name}
                        </span>
                        <IconArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8]" />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#8B949E]">
                        {lab.description}
                      </p>
                    </div>
                    <div className="shrink-0 sm:text-right">
                      <p className="font-mono text-[11px] text-[#0284C7] dark:text-[#38BDF8]">
                        {lab.metric}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1 sm:justify-end">
                        {lab.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-slate-200/80 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:border-[#1F2630] dark:bg-[#0B0D10] dark:text-[#8B949E]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Additional Repos Strip */}
          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#8B949E]">
              More Repos:
            </span>
            {ADDITIONAL_REPOS.map((repo) => (
              <a
                key={repo}
                href={`https://github.com/yashsudheerdixit/${repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-link font-mono text-[11px]"
              >
                {repo}
                <IconArrowUpRight className="h-3 w-3 opacity-70" />
              </a>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="py-16 border-b border-slate-200/80 dark:border-[#1F2630]">
          <p className="font-mono text-xs font-medium text-[#0284C7] dark:text-[#38BDF8]">
            03 / Background
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">Experience &amp; Education</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="space-y-5">
              {EXPERIENCE.map((item) => (
                <div key={item.company} className="card-surface p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-[#E6EDF3]">
                      {item.role}
                    </h3>
                    <span className="font-mono text-[11px] text-[#0284C7] dark:text-[#38BDF8]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-[#8B949E]">
                    {item.company}
                  </p>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-[#8B949E]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="card-surface p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-[#E6EDF3]">
                    {EDUCATION.degree}
                  </h3>
                  <span className="font-mono text-[11px] text-[#0284C7] dark:text-[#38BDF8]">
                    {EDUCATION.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-slate-700 dark:text-[#8B949E]">
                  {EDUCATION.institution}
                </p>
                <p className="mt-2 font-mono text-xs text-slate-600 dark:text-[#8B949E]">
                  {EDUCATION.grade}
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div className="card-surface p-5">
                <h3 className="text-base font-semibold text-slate-900 dark:text-[#E6EDF3]">
                  Credentials &amp; Recognition
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#8B949E]">
                  {CREDENTIALS.map((cred) => (
                    <li key={cred} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Grouped Skills */}
              <div className="card-surface p-5">
                <h3 className="text-base font-semibold text-slate-900 dark:text-[#E6EDF3]">
                  Tech Stack
                </h3>
                <div className="mt-4 space-y-4">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.label}>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#8B949E]">
                        {group.label}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded border border-slate-200/80 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-[#1F2630] dark:bg-[#0B0D10] dark:text-[#E6EDF3]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Footer */}
        <footer id="contact" className="py-14">
          <div className="card-surface flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium text-[#0284C7] dark:text-[#38BDF8]">
                04 / Contact
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight">Let&apos;s connect.</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-[#8B949E]">
                {PROFILE.location}
              </p>
              <p className="mt-1 font-mono text-xs text-slate-600 dark:text-[#8B949E]">
                {PROFILE.phone}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0369A1] dark:bg-[#38BDF8] dark:text-[#0B0D10] dark:hover:bg-[#0EA5E9]"
              >
                {copied ? <IconCheck className="h-3.5 w-3.5" /> : <IconCopy className="h-3.5 w-3.5" />}
                {copied ? 'Copied!' : 'Copy Email'}
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                className="pill-link py-2"
              >
                <IconMail className="h-3.5 w-3.5" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-link py-2"
              >
                <IconGithub className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-link py-2"
              >
                <IconLinkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>

          <p className="mt-8 text-center font-mono text-[11px] text-slate-500 dark:text-[#8B949E]">
            &copy; {new Date().getFullYear()} {PROFILE.name} &middot; Built with Vite, React, TypeScript &amp; Tailwind CSS
          </p>
        </footer>
      </main>

      {/* Toast feedback for Copy Email */}
      {copied && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-lg border border-[#38BDF8]/50 bg-[#12161C] px-3.5 py-2 font-mono text-xs font-medium text-[#E6EDF3] shadow-lg"
        >
          <IconCheck className="h-3.5 w-3.5 text-[#38BDF8]" />
          Email copied: {PROFILE.email}
        </div>
      )}
    </div>
  );
}

export default App;
