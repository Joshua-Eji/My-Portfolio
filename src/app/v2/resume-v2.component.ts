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
          <div>Lagos, Nigeria · <a href="mailto:joshuaejiobih&#64;gmail.com">joshuaejiobih&#64;gmail.com</a> · <a href="https://www.linkedin.com/in/joshua-ejiobih/" target="_blank" rel="noopener">linkedin.com/in/joshua-ejiobih</a> · <a href="https://github.com/Joshua-Eji" target="_blank" rel="noopener">github.com/Joshua-Eji</a></div>
        </header>

        <section>
          <h2>Summary</h2>
          <p>Software engineer who builds production web applications from requirements through to deployment, directing AI coding tools (Claude, Codex, Gemini) and reviewing everything they produce. Frontend focused, with hands-on work across authentication, Supabase backends, AI integration and hosting, on products for healthcare, UK immigration compliance and community platforms.</p>
        </section>

        <section>
          <h2>Experience</h2>
          <div class="job">
            <div class="role"><span>Software Engineer (Intern)</span><span>April 2025 to June 2026</span></div>
            <div class="org">Bincom Dev Center · Lagos, Nigeria</div>
            <p class="intro">Contributed to four client software products across healthcare, UK immigration compliance and community engagement, including two built from the ground up within cross-functional teams. Prepared product requirements, backend specifications and handover documentation to support development and delivery.</p>
            <h3>Responsibilities</h3>
            <ul>
              <li>Attended client meetings, gathered requirements and wrote PRDs, backend specifications and architecture diagrams.</li>
              <li>Built prototypes and revised them with client feedback in agile iterations before starting backend work.</li>
              <li>Implemented frontend and backend features with React, TypeScript, Tailwind CSS and Supabase, directing AI coding tools to write the code and reviewing all of it.</li>
              <li>Handled API keys, secrets and credentials personally, and integrated third-party APIs and authentication.</li>
              <li>Hosted applications and configured DNS records and custom domains on Cloudflare Pages and Vercel.</li>
              <li>Tested applications, ran pre-launch checklists and troubleshot issues before and after launch.</li>
              <li>Wrote progress reports, technical documentation and handover materials.</li>
            </ul>
            <h3>Achievements</h3>
            <div class="proj">
              <div class="pt"><a routerLink="/engineering/foodrisk">FoodRisk AI</a><span>React, TypeScript, Supabase, Gemini API</span></div>
              <p class="pd">Built from scratch. An AI-assisted food information platform designed to help users understand potential allergens and food-safety risks.</p>
              <ul>
                <li>Replaced an unreliable traditional OCR approach with Gemini-powered image understanding after testing showed that OCR was insufficient for the project's food-label requirements.</li>
                <li>Implemented automatic rotation across configured Gemini API keys to reduce service interruptions when individual keys reached quota limits.</li>
                <li>Built the Admin and Super Admin dashboards from the ground up and implemented audit logging and error tracking to improve visibility into application failures and support troubleshooting.</li>
              </ul>
            </div>
            <div class="proj">
              <div class="pt"><a routerLink="/engineering/scs">Sponsor Compliance System</a><span>React, TypeScript, Supabase, Cloudflare</span></div>
              <p class="pd">A compliance platform used by UK licensed sponsors to manage workforce and immigration compliance requirements.</p>
              <ul>
                <li>Developed a controlled extraction and migration workflow for 45 production tables when the source platform lacked a standard export route. Used its built-in AI tooling to generate an extraction utility, then executed the migration through a restricted administrator session into a client-owned Supabase environment.</li>
                <li>Identified a privilege-escalation weakness in the application's role-based access controls and corrected the permission checks to restrict sensitive actions to authorized roles.</li>
                <li>Built the centralized activity and error logging that improved visibility into production issues.</li>
              </ul>
            </div>
            <div class="proj">
              <div class="pt"><a routerLink="/engineering/spiritconnect">Spirit Connect</a><span>React, JavaScript, Cloudflare, Resend, Speechmatics</span></div>
              <p class="pd">Contributed to building a guided prayer and journaling platform featuring automated audio sessions and community testimony workflows.</p>
              <ul>
                <li>Investigated cross-device inconsistencies in automated prayer sessions, testing and adjusting audio timing and playback across desktop browsers and mobile devices.</li>
                <li>Implemented administration features for the testimony and prayer library.</li>
              </ul>
            </div>
          </div>

          <div class="job">
            <div class="role"><span>Facilitator</span><span>August 2025 to May 2026</span></div>
            <div class="org">Bincom Academy · Lagos, Nigeria</div>
            <h3>Responsibilities</h3>
            <ul>
              <li>Built the instructional material and set practical assignments for each cohort.</li>
              <li>Ran live reviews where students presented and defended their work.</li>
              <li>Moderated the cohort community group.</li>
              <li>Delivered a knowledge-development presentation on Design Thinking (February 2026).</li>
            </ul>
            <h3>Achievements</h3>
            <ul>
              <li>Facilitated web development training for more than one hundred learners across multiple cohorts, teaching JavaScript, TypeScript, React, Git and deployment fundamentals, and mentored students individually through project-based learning.</li>
            </ul>
          </div>

          <div class="job">
            <div class="role"><span>Industrial Trainee</span><span>May 2023 to August 2023</span></div>
            <div class="org">Opex Academy</div>
            <ul>
              <li>Built mobile applications using Flutter and Dart within a structured team development environment, the starting point of a path into frontend and production engineering.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2>Technical skills</h2>
          <dl class="skills">
            <dt>Languages</dt><dd>JavaScript, TypeScript</dd>
            <dt>Frontend</dt><dd>HTML, CSS, React, Tailwind CSS, responsive design, component architecture, Figma (design handoff and review)</dd>
            <dt>Backend and cloud</dt><dd>Supabase, Firebase, REST APIs, Edge Functions, Vercel, Cloudflare</dd>
            <dt>AI and integrations</dt><dd>Claude, OpenAI Codex, Lovable, Gemini API, prompt engineering, AI-assisted image analysis</dd>
            <dt>Practices</dt><dd>Authentication, role-based access control, database migrations, observability and logging, technical documentation</dd>
            <dt>Tools</dt><dd>Git, GitHub, Google Workspace, Microsoft Office</dd>
          </dl>
        </section>

        <section>
          <h2>Professional skills</h2>
          <p>Structured problem-solving; analytical and critical thinking; communication for impact; adaptability and resilience; relationship building and collaboration; digital and AI literacy; responsible AI use; self-directed learning.</p>
        </section>

        <section>
          <h2>Education</h2>
          <div class="job">
            <div class="role"><span>B.Sc. Computer Science</span><span>March 2024</span></div>
            <div class="org">University of Nigeria, Nsukka</div>
            <p class="intro">Research project: Receipt Genius, a receipt generation application for SMEs, built in Flutter.</p>
          </div>
        </section>

        <div class="two">
          <section>
            <h2>Certifications</h2>
            <ul>
              <li>McKinsey.org Forward Program, McKinsey &amp; Company, December 2026</li>
              <li>AI Fluency: Framework and Foundations, and Claude 101, Anthropic, 2026</li>
              <li>Introduction to Cybersecurity, Cisco Networking Academy, 2023</li>
              <li>Mobile Application Development, Opex Academy, 2023</li>
            </ul>
          </section>
          <section>
            <h2>Languages</h2>
            <p>English: fluent</p>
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
    .job{margin-bottom:26px}.job:last-child{margin-bottom:0}
    .role{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 16px;font-weight:600;font-size:16px}
    .role span+span{font:12px var(--f-mono);color:var(--muted);font-weight:400;padding-top:3px}
    .org{color:var(--muted);font-size:14px}
    .intro{margin:10px 0 0;max-width:72ch}
    .doc h3{margin:16px 0 0;font-size:13px;font-weight:600;letter-spacing:.01em}
    .proj{margin-top:14px;padding-left:14px;border-left:2px solid var(--rule)}
    .pt{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 16px;font-weight:600}
    .pt span{font:12px var(--f-mono);color:var(--muted);font-weight:400;padding-top:3px}
    .pd{margin:4px 0 0;color:var(--muted);font-size:14px}
    .doc ul{margin:8px 0 0;padding-left:18px;display:grid;gap:6px}
    .doc li::marker{color:var(--muted)}
    .skills{display:grid;grid-template-columns:170px minmax(0,1fr);gap:6px 18px;margin:0}
    .skills dt{font:12px var(--f-mono);color:var(--muted);padding-top:3px}
    .skills dd{margin:0}
    .two{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:24px}
    .two section{border-bottom:0}
    @media (max-width:640px){.skills{grid-template-columns:minmax(0,1fr)}.skills dd{margin-bottom:8px}.two{grid-template-columns:minmax(0,1fr)}}
    @media print{
      :host{background:#fff}main{padding:0}.bar{display:none}
      .doc{border:0;border-radius:0;padding:0;max-width:none;background:#fff;font-size:10.5pt}
      .doc a{color:#14171B;text-decoration:none}
      .proj,.job>ul{break-inside:avoid-page}
    }
  `]
})
export class ResumeV2Component {
  chapters: Chapter[] = [{ id: 'cv', label: '00 Résumé' }];
}
