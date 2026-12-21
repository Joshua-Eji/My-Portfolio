import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteFrameComponent, Chapter } from './site-frame.component';

/** The résumé in the Blueprint palette: dark ink on paper, built to read on screen and print cleanly. */
@Component({
  selector: 'app-resume-v2',
  standalone: true,
  imports: [RouterLink, SiteFrameComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <v2-frame [chapters]="chapters" active="cv" />
    <main>
      <div class="bar">
        <p class="kicker">Résumé · Updated December 2026</p>
        <div class="acts">
          <a class="btn" href="/Joshua_SoftwareEngineer_Resume.pdf" download>Download PDF</a>
          <a class="btn ghost" routerLink="/">Back to the site</a>
        </div>
      </div>
      <article class="doc" id="cv">

          <header class="head">
            <h1>Joshua Ejiobih</h1>
            <div>Software Engineer, Frontend-Focused (React, TypeScript)</div>
            <div>
              <span>Lagos, Nigeria</span> &middot;
              <a href="mailto:joshuaejiobih&#64;gmail.com">joshuaejiobih&#64;gmail.com</a> &middot;
              <a href="https://www.linkedin.com/in/joshua-ejiobih/" target="_blank" rel="noopener">linkedin.com/in/joshua-ejiobih</a> &middot;
              <a href="https://github.com/Joshua-Eji" target="_blank" rel="noopener">github.com/Joshua-Eji</a>
            </div>
          </header>

          
          <section>
            <h2>Summary</h2>
            <p>
              Software engineer who builds production web applications from requirements through to deployment, directing AI coding tools (Claude, Codex, Gemini) and reviewing everything they produce. Frontend focused, with hands-on work across authentication, Supabase backends, AI integration and hosting, on products for healthcare, UK immigration compliance and community platforms.
            </p>
          </section>

          
          <section>
            <h2>Experience</h2>

            <div>
              <div>
                <span>Software Engineer (Intern)</span>
                <span>April 2025 to June 2026</span>
              </div>
              <div>Bincom Dev Center &middot; Lagos, Nigeria</div>
              <p>Contributed to four client software products (FoodRisk AI, Sponsor Compliance System, Spirit Connect and CQC Companion) across healthcare, UK immigration compliance and community engagement, building two from the ground up within a cross-functional team. Directed AI coding tools to write frontend and backend code, reviewed all generated output, and handled API keys, secrets and credentials personally.</p>
              <ul>
                <li>Built and maintained major frontend features in React and TypeScript.</li>
                <li>Integrated Gemini-powered AI functionality through Supabase Edge Functions, including AI-assisted image analysis and ingredient evaluation.</li>
                <li>Designed centralized audit and error logging so production failures could be traced to a cause rather than guessed at.</li>
                <li>Implemented authentication, onboarding, email verification, Google OAuth and role-based access control across healthcare and compliance products.</li>
                <li>Took work from client meetings and PRDs through prototypes, implementation, deployment and handover, iterating on client feedback in an agile cycle.</li>
                <li>Configured hosting, DNS records and custom domains on Cloudflare Pages and Vercel.</li>
                <li>Executed database schema migrations and supported deployment workflows.</li>
                <li>Authored technical documentation including PRDs, migration guides, architecture diagrams, backend specifications, and project handover documents.</li>
                <li>Collaborated with designers, QA engineers, product managers, and technical writers throughout the full software development lifecycle.</li>
              </ul>
            </div>

            <div>
              <div>
                <span>Facilitator</span>
                <span>August 2025 to May 2026</span>
              </div>
              <div>Bincom Academy &middot; Lagos, Nigeria</div>
              <ul>
                <li>Taught web development to more than one hundred learners across multiple cohorts: JavaScript, TypeScript, React, Git workflows and deployment fundamentals.</li>
                <li>Built the instructional material and mentored beginners individually through project work.</li>
              </ul>
            </div>

            <div>
              <div>
                <span>Industrial Trainee</span>
                <span>May 2023 to August 2023</span>
              </div>
              <div>Opex Academy</div>
              <ul>
                <li>Built mobile applications in Flutter and Dart within a structured team development environment, the starting point of a path into frontend and production engineering.</li>
              </ul>
            </div>
          </section>

          
          <section>
            <h2>Projects</h2>

            <div>
              <div>FoodRisk AI</div>
              <div>Built from scratch. An AI-powered platform that helps people catch food risks and allergens before they eat, not after.</div>
              <ul>
                <li>Built the application from scratch, frontend and backend, including all major feature modules, directing AI coding tools and reviewing the generated code.</li>
                <li>Replaced a failing OCR pipeline with Gemini-powered image understanding once traditional OCR proved too unreliable for real food labels, questioning the approach rather than optimising the wrong tool.</li>
                <li>Built a key rotation system that kept AI features running through quota limits, switching between Gemini keys automatically instead of dropping requests.</li>
                <li>Built the Admin and Super Admin dashboards from the ground up, including audit logs and error tracking that gave the team visibility into failures they could not see before.</li>
              </ul>
              <div>Stack: React &middot; TypeScript &middot; Tailwind CSS &middot; Supabase &middot; Gemini API &middot; Vercel</div>
            </div>

            <div>
              <div>Sponsor Compliance System</div>
              <div>A compliance platform used by UK Licensed Sponsors to track workforce and immigration requirements, where a mistake in access control has real regulatory consequences.</div>
              <ul>
                <li>Pulled the platform's entire database out of a system with no export feature at all, by directing its built-in AI tooling to generate the one tool that could do the job, then running the migration under a locked-down admin session. The platform is live today on that data. <a routerLink="/engineering/scs">Case study</a>.</li>
                <li>Found a privilege escalation flaw in the platform's access control and rebuilt the permission checks at the layer where they actually needed to sit.</li>
                <li>Built the centralized activity and error logging that gave the team visibility into production issues for the first time.</li>
                <li>Improved application architecture, maintainability and UI consistency across existing modules.</li>
              </ul>
              <div>Stack: React &middot; TypeScript &middot; Supabase &middot; Tailwind CSS &middot; Cloudflare</div>
            </div>

            <div>
              <div>Spirit Connect</div>
              <div>Built from scratch. A guided prayer and journaling platform where the hardest problem was not the backend. It was getting an automated audio session to behave the same way on an iPhone as it did on a desktop browser.</div>
              <ul>
                <li>Built automated guided prayer sessions with synchronized text, speech synthesis and background audio.</li>
                <li>Resolved cross-device audio inconsistencies through repeated testing and iteration with the client, standardizing timing and playback behaviour across browsers and mobile operating systems.</li>
                <li>Developed testimony moderation, prayer library administration and administrative dashboards.</li>
              </ul>
              <div>Stack: React &middot; JavaScript &middot; Cloudflare &middot; Resend &middot; Speechmatics</div>
            </div>
          </section>

          
          <section>
            <h2>Technical Impact</h2>
            <ul>
                <li>Contributed to four client software products across healthcare, compliance and digital communities, building two of them from scratch.</li>
                <li>Facilitated technical learning for 100+ students across multiple development cohorts at Bincom Academy.</li>
                <li>Introduced engineering improvements (centralized logging, AI key rotation, a secure migration out of a closed platform) that made the systems easier to maintain and to debug.</li>
                <li>Collaborated across engineering, QA, product, design and documentation teams on concurrent projects.</li>
                <li>Authored extensive technical documentation supporting production software delivery and long-term maintainability.</li>
            </ul>
          </section>

          
          <section>
            <h2>Skills</h2>
            <div class="skills">
              <div>Languages</div>
              <div>JavaScript &middot; TypeScript &middot; Dart &middot; HTML &middot; CSS</div>

              <div>Frameworks</div>
              <div>React &middot; Tailwind CSS</div>

              <div>Backend & Cloud</div>
              <div>Supabase (database, authentication, Edge Functions) &middot; Firebase Authentication &middot; REST APIs &middot; DNS</div>

              <div>AI</div>
              <div>Claude &middot; OpenAI Codex &middot; Lovable &middot; Gemini API &middot; AI-assisted image analysis &middot; Prompt-driven features</div>

              <div>Practices</div>
              <div>Authentication &middot; Role-Based Access Control &middot; Database Migrations &middot; Observability and Logging &middot; Technical Documentation</div>

              <div>Tools</div>
              <div>Git &middot; GitHub &middot; Cloudflare Pages &middot; Vercel</div>
            </div>
          </section>

          
          <section>
            <h2>Education</h2>
            <div>
              <span>B.Sc. Computer Science</span>
              <span>March 2024</span>
            </div>
            <div>University of Nigeria, Nsukka</div>
            <div>Research: Receipt Genius, a receipt generation application for SMEs, built in Flutter</div>
          </section>

          
          <div class="two">
            <section>
              <h2>Certifications</h2>
              <ul>
                <li><strong>Anthropic</strong> AI Fluency: Framework and Foundations, 2026</li>
                <li><strong>Anthropic</strong> Claude 101, 2026</li>
                <li><strong>Cisco Networking Academy</strong> Introduction to Cybersecurity, 2023</li>
                <li><strong>Opex Academy</strong> Mobile Application Development, 2023</li>
              </ul>
            </section>

            <section>
              <h2>Languages</h2>
              <p><strong>English</strong>: Fluent</p>
            </section>
          </div>
      </article>
    </main>
  `,
  styles: [`
    :host{--bg:#E8E9E5;--surface:#F4F4F1;--ink:#14171B;--muted:#565B62;--rule:#C4C6C1;--accent:#1F45E0;display:block;background:var(--bg);color:var(--ink);font-family:var(--f-body);min-height:100vh}
    main{padding:110px clamp(16px,5vw,72px) 72px}
    .bar{max-width:880px;margin:0 auto 18px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
    .kicker{margin:0;font:12px var(--f-mono);color:var(--muted)}
    .acts{display:flex;gap:10px;flex-wrap:wrap}
    .btn{display:inline-flex;align-items:center;min-height:44px;padding:0 20px;border-radius:999px;background:var(--ink);color:var(--surface);text-decoration:none;font-weight:500;font-size:14px}
    .btn.ghost{background:transparent;color:var(--ink);border:1px solid var(--rule)}
    .btn:focus-visible,.doc a:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
    .doc{max-width:880px;margin:0 auto;background:var(--surface);border:1px solid var(--rule);border-radius:6px;padding:clamp(24px,5vw,64px);box-sizing:border-box;font-size:15px;line-height:1.55}
    .head{border-bottom:1px solid var(--rule);padding-bottom:22px;margin-bottom:8px}
    .head h1{margin:0;font-size:clamp(34px,5vw,48px);line-height:1;font-weight:500;letter-spacing:-.03em}
    .head>div:nth-of-type(1){margin-top:8px;font-size:17px}
    .head>div:nth-of-type(2){margin-top:10px;font:12px/1.8 var(--f-mono);color:var(--muted)}
    .doc a{color:var(--accent)}
    .doc section{padding:22px 0;border-bottom:1px solid var(--rule)}
    .doc h2{margin:0 0 12px;font:12px var(--f-mono);color:var(--accent);font-weight:400}
    .doc section>p{margin:0;max-width:72ch}
    .doc section>div{margin-bottom:18px}.doc section>div:last-child{margin-bottom:0}
    .doc section>div>div:first-child:has(span+span){display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 16px;font-weight:600}
    .doc section>div>div:first-child:has(span+span) span+span{font:12px var(--f-mono);color:var(--muted);font-weight:400;padding-top:3px}
    .doc section>div>div:nth-child(2){color:var(--muted);font-size:14px}
    .doc section>div>div:first-child:not(:has(span)){font-weight:600;font-size:16px}
    .doc section>div>div:last-child:not(:first-child){font:12px var(--f-mono);color:var(--muted);margin-top:8px}
    .doc ul{margin:10px 0 0;padding-left:18px;display:grid;gap:6px}
    .doc li::marker{color:var(--rule)}
    .skills{display:grid;grid-template-columns:150px minmax(0,1fr);gap:6px 18px}
    .skills>div:nth-child(odd){font:12px var(--f-mono);color:var(--muted);padding-top:3px}
    .skills>div:nth-child(2n){color:var(--ink)}
    .two{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:24px}
    .two section{border-bottom:0}
    @media (max-width:640px){.skills{grid-template-columns:minmax(0,1fr)}.skills>div:nth-child(2n){margin-bottom:8px}.two{grid-template-columns:minmax(0,1fr)}}
    @media print{
      :host{background:#fff}main{padding:0}.bar{display:none}
      .doc{border:0;border-radius:0;padding:0;max-width:none;background:#fff;font-size:10.5pt}
      .doc a{color:#14171B;text-decoration:none}
      .doc section{break-inside:avoid-page}
    }
  `]
})
export class ResumeV2Component {
  chapters: Chapter[] = [{ id: 'cv', label: '00 Résumé' }];
}
