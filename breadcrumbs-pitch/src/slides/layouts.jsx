import { useState } from "react";
import Icon from "../components/Icon.jsx";
import Trail from "../components/Trail.jsx";
import Placeholder from "../components/Placeholder.jsx";
import Phone from "../components/Phone.jsx";
import IndoorMap from "../components/IndoorMap.jsx";
import { meta } from "../content/slides.js";

const Kicker = ({ children }) => (
  <div className="kicker">
    <span className="kicker-dots"><i /><i /><i /></span>
    {children}
  </div>
);

/* 1 ─ Title ─────────────────────────────────────────────── */
function Title({ s }) {
  return (
    <div className="slide slide-dark title-slide">
      <Trail
        className="bg-trail"
        d="M-40 770 C 400 790, 700 730, 1000 760 S 1300 700, 1360 520 S 1420 300, 1460 260"
        pinAt={[1460, 260]}
        color="rgba(255,255,255,.55)"
        dot={9}
        gap={30}
      />
      <div className="title-wrap">
        <div className="eyebrow light">{meta.event}</div>
        <h1 className="display">{s.title}</h1>
        <p className="tagline">{s.tagline}</p>
        <p className="lede light">{s.body}</p>
      </div>
      <div className="title-foot">{meta.team} · LA28 and beyond</div>
    </div>
  );
}

/* 2 ─ Team ──────────────────────────────────────────────── */
function Team({ s }) {
  return (
    <div className="slide">
      <Kicker>{s.kicker}</Kicker>
      <h2 className="h2">{s.title}</h2>
      <div className="team-row">
        <Trail className="team-trail" viewBox="0 0 1400 40" d="M40 20 L1360 20" pin={false} dot={6} gap={22} />
        {s.members.map((m, i) => (
          <div className="member" key={i}>
            <Placeholder src={m.src} alt={m.name} label="Headshot" icon="user" round className="headshot" />
            <div className="member-name">{m.name}</div>
            <div className="member-role">{m.role}</div>
          </div>
        ))}
      </div>
      {s.coaches?.length > 0 && (
        <div className="coaches">
          <span className="coaches-label">Coaches</span>
          {s.coaches.map((c, i) => (
            <div className="coach" key={i}>
              <Placeholder src={c.src} alt={c.name} label="" icon="user" round className="coach-photo" />
              <div>
                <div className="coach-name">{c.name}</div>
                <div className="coach-role">{c.role}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* 3 ─ Problem ───────────────────────────────────────────── */
function Problem({ s }) {
  return (
    <div className="slide problem">
      <div className="problem-left">
        <Kicker>{s.kicker}</Kicker>
        <h2 className="h1">
          {s.title}
          <br />
          <span className="accent-text">{s.titleAccent}</span>
        </h2>
        <ul className="points">
          {s.points.map((p, i) => (
            <li key={i} style={{ "--i": i }}>
              <span className="point-icon"><Icon name={p.icon} size={26} /></span>
              {p.text}
            </li>
          ))}
        </ul>
        <div className="callout">
          <span className="callout-label">{s.callout.label}</span>
          <span className="callout-text">{s.callout.text}</span>
        </div>
      </div>
      {/* diagram: trail outside → building → trail breaks */}
      <svg className="problem-art" viewBox="0 0 640 700" aria-hidden="true">
        <path d="M40 640 C 120 600, 140 520, 220 500" fill="none" stroke="var(--accent)" strokeWidth="9" strokeLinecap="round" strokeDasharray="0 28" />
        <g transform="translate(40 640)">
          <circle r="20" fill="var(--accent)" opacity=".18" />
          <circle r="9" fill="var(--accent)" />
        </g>
        <text x="70" y="690" className="art-label">GPS: outside ✓</text>
        <rect x="220" y="140" width="380" height="460" rx="18" fill="var(--sky)" stroke="var(--navy)" strokeWidth="3" />
        <g stroke="var(--navy)" strokeWidth="2" opacity=".35">
          <path d="M220 255h380M220 370h380M220 485h380" />
          <path d="M350 140v115M470 255v115M330 370v115M500 485v115" />
        </g>
        <rect x="380" y="560" width="60" height="40" rx="4" fill="var(--navy)" />
        <path d="M232 500 C 290 480, 300 430, 340 420" fill="none" stroke="var(--accent)" strokeWidth="9" strokeLinecap="round" strokeDasharray="0 28" opacity=".55" />
        <path d="M368 404 L 392 380" fill="none" stroke="var(--accent)" strokeWidth="9" strokeLinecap="round" strokeDasharray="0 28" opacity=".25" />
        <text x="430" y="330" className="art-q">?</text>
        <text x="300" y="230" className="art-q small">?</text>
        <text x="520" y="460" className="art-q small">?</text>
        <text x="410" y="125" className="art-label" textAnchor="middle">Inside: signal lost</text>
      </svg>
    </div>
  );
}

/* 4 ─ Personas ──────────────────────────────────────────── */
function Personas({ s }) {
  return (
    <div className="slide">
      <Kicker>{s.kicker}</Kicker>
      <h2 className="h2">{s.title}</h2>
      <div className="personas">
        {s.personas.map((p, i) => (
          <div className="persona" key={i} style={{ "--i": i }}>
            <div className={`persona-badge tone-${p.tone}`}>
              <Icon name={p.icon} size={64} stroke={1.5} />
            </div>
            <div className="persona-where">{p.where}</div>
            <div className="persona-who">{p.who}</div>
            <p className="persona-need">{p.need}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 5 ─ Insights ──────────────────────────────────────────── */
function Insights({ s }) {
  return (
    <div className="slide insights">
      <Kicker>{s.kicker}</Kicker>
      <h2 className="h2">{s.title}</h2>
      <div className="insights-grid">
        <ol className="insight-list">
          {s.insights.map((t, i) => (
            <li key={i} style={{ "--i": i }}>
              <span className="insight-num">0{i + 1}</span>
              <span>{t}</span>
            </li>
          ))}
        </ol>
        <div className="interviewees">
          {s.interviewees.map((p, i) => (
            <div className="interviewee" key={i}>
              <Placeholder src={p.src} alt={p.name} label="Photo" icon="user" round className="iv-photo" />
              <div className="iv-body">
                <div className="iv-name">{p.name}</div>
                <div className="iv-detail">{p.detail}</div>
                <div className={`iv-quote ${p.quote ? "" : "pending"}`}>
                  {p.quote ? `“${p.quote}”` : "Verified quote pending approval"}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="pivot">
        <span className="pivot-tag">Our pivot</span>
        <span className="pivot-from">{s.pivot.from}</span>
        <svg className="pivot-arrow" viewBox="0 0 120 20" aria-hidden="true">
          <path d="M4 10 H104" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeDasharray="0 14" />
          <path d="M100 3 L114 10 L100 17" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="pivot-to">{s.pivot.to}</span>
      </div>
    </div>
  );
}

/* 6 ─ Solution (interactive) ────────────────────────────── */
function Solution({ s }) {
  const [active, setActive] = useState(0);
  return (
    <div className="slide solution">
      <div className="solution-left">
        <Kicker>{s.kicker}</Kicker>
        <h2 className="h1 stacked">
          {s.title.map((w, i) => (
            <span key={i} className={i === 1 ? "accent-text" : ""}>{w}</span>
          ))}
        </h2>
        <p className="lede">{s.body}</p>
        <div className="steps">
          {s.steps.map((st, i) => (
            <button
              key={i}
              className={`step ${i === active ? "on" : ""} ${i < active ? "done" : ""}`}
              onClick={(e) => { e.stopPropagation(); setActive(i); }}
            >
              <span className="step-icon"><Icon name={st.icon} size={26} /></span>
              <span className="step-text">{st.text}</span>
            </button>
          ))}
        </div>
        <div className="hint">{s.hint}</div>
      </div>
      <div className="solution-right">
        <Phone width={380} className="hero-phone">
          <div className="app">
            <div className="app-top">
              <div className="app-dest-label">Navigating to</div>
              <div className="app-dest">{s.destination}</div>
            </div>
            <IndoorMap active={active} destination={s.destination} />
            <div className="app-card">
              <span className="app-card-icon"><Icon name={s.steps[active].icon} size={22} /></span>
              <span>{s.steps[active].text}</span>
            </div>
          </div>
        </Phone>
      </div>
    </div>
  );
}

/* 7 ─ Underlying magic ──────────────────────────────────── */
function Magic({ s }) {
  const n = s.capabilities.length;
  const cx = 800, cy = 520, r = 290;
  const pts = s.capabilities.map((_, i) => {
    const a = (-90 + (360 / n) * i) * (Math.PI / 180);
    return [cx + r * 1.38 * Math.cos(a), cy + r * Math.sin(a)];
  });
  return (
    <div className="slide magic">
      <Kicker>{s.kicker}</Kicker>
      <h2 className="h2">{s.title}</h2>
      <svg className="magic-lines" viewBox="0 0 1600 900" aria-hidden="true">
        {pts.map(([x, y], i) => (
          <path key={i} d={`M${cx} ${cy} L${x} ${y}`} stroke={s.capabilities[i].status === "prototype" ? "var(--accent)" : "var(--line)"} strokeWidth="6" strokeLinecap="round" strokeDasharray="0 20" />
        ))}
      </svg>
      <div className="magic-hub" style={{ left: cx, top: cy }}>
        <Icon name="trail" size={56} stroke={1.6} />
        <span>Breadcrumbs</span>
      </div>
      {s.capabilities.map((c, i) => (
        <div key={i} className={`cap ${c.status}`} style={{ left: pts[i][0], top: pts[i][1], "--i": i }}>
          <span className="cap-icon"><Icon name={c.icon} size={26} /></span>
          <span className="cap-label">{c.label}</span>
          <span className="cap-status">{c.status === "prototype" ? "In prototype" : "Proposed"}</span>
        </div>
      ))}
      <div className="legend">
        <span><i className="lg prototype" /> In prototype</span>
        <span><i className="lg proposed" /> Proposed</span>
        <em>{s.footnote}</em>
      </div>
    </div>
  );
}

/* 8 ─ Competitive matrix ────────────────────────────────── */
const CELL = {
  yes: { sym: "●", label: "Yes" },
  partial: { sym: "◐", label: "Partial" },
  no: { sym: "○", label: "No" },
  planned: { sym: "◆", label: "Designed for" },
  verify: { sym: "?", label: "To verify" },
};
function Matrix({ s }) {
  return (
    <div className="slide">
      <Kicker>{s.kicker}</Kicker>
      <h2 className="h2">{s.title}</h2>
      <table className="matrix">
        <thead>
          <tr>
            <th />
            {s.columns.map((c, i) => (
              <th key={i} className={i === 0 ? "us" : ""}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {s.rows.map((r, ri) => (
            <tr key={ri}>
              <td className="row-label">{r.label}</td>
              {r.cells.map((v, ci) => (
                <td key={ci} className={`cell cell-${v} ${ci === 0 ? "us" : ""}`} title={CELL[v]?.label}>
                  <span>{CELL[v]?.sym ?? v}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="legend matrix-legend">
        {Object.entries(CELL).map(([k, v]) => (
          <span key={k}><b className={`cell-${k}`}>{v.sym}</b> {v.label}</span>
        ))}
        <em>{s.footnote}</em>
      </div>
    </div>
  );
}

/* 9 ─ Experience ────────────────────────────────────────── */
function Experience({ s }) {
  return (
    <div className="slide slide-dark experience">
      <Trail className="bg-trail" d="M-40 820 C 300 860, 420 700, 640 760 S 1100 900, 1640 700" pin={false} color="rgba(255,255,255,.35)" dot={7} gap={26} />
      <div className="exp-left">
        <Kicker>{s.kicker}</Kicker>
        <h2 className="h1 light">{s.title}</h2>
        <p className="lede light">{s.body}</p>
        <a className="cta" href={meta.prototypeUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
          {s.cta} <Icon name="external" size={24} stroke={2.2} />
        </a>
        <div className="cta-url">{meta.prototypeUrl.replace(/^https?:\/\//, "")}</div>
      </div>
      <div className="exp-phones">
        {s.screens.map((sc, i) => (
          <div className="exp-phone" key={i} style={{ "--i": i }}>
            <Phone width={250}>
              <Placeholder src={sc.src} alt={sc.label} label={`${sc.label} screen`} icon="camera" className="screen-ph" />
            </Phone>
            <div className="exp-label">{sc.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 10 ─ Architecture ─────────────────────────────────────── */
function Architecture({ s }) {
  return (
    <div className="slide arch">
      <Kicker>{s.kicker}</Kicker>
      <h2 className="h2">{s.title}</h2>
      <div className="arch-flow">
        <div className="arch-inputs">
          {s.inputs.map((x, i) => (
            <div className="arch-in" key={i} style={{ "--i": i }}>
              <Icon name={x.icon} size={24} />
              {x.label}
            </div>
          ))}
        </div>
        <svg className="arch-join" viewBox="0 0 160 400" preserveAspectRatio="none" aria-hidden="true">
          {[50, 150, 250, 350].map((y, i) => (
            <path key={i} d={`M0 ${y} C 80 ${y}, 80 200, 160 200`} fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" strokeDasharray="0 16" />
          ))}
        </svg>
        <div className="arch-engine">
          <Icon name="trail" size={44} stroke={1.6} />
          <span>{s.engine}</span>
        </div>
        <svg className="arch-arrow" viewBox="0 0 140 40" aria-hidden="true">
          <path d="M4 20 H118" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" strokeDasharray="0 16" />
          <path d="M114 10 L132 20 L114 30" fill="none" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="arch-out">
          <Phone width={150}>
            <div className="mini-app">
              <IndoorMap active={2} destination="" />
            </div>
          </Phone>
          <span>{s.output}</span>
        </div>
      </div>
      <div className="principles">
        {s.principles.map((p, i) => (
          <div className={`principle ${p.status}`} key={i}>
            <Icon name={p.icon} size={24} />
            <span>{p.label}</span>
            {p.status === "potential" && <em>Potential</em>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* 11 ─ Business model ───────────────────────────────────── */
function Business({ s }) {
  const shapes = {
    spike: "M0 70 L40 70 L60 12 L80 12 L100 70 L170 70 L190 20 L210 20 L230 70 L300 70",
    steady: "M0 70 L40 52 L80 46 L120 38 L160 32 L200 26 L240 20 L300 14",
  };
  return (
    <div className="slide">
      <Kicker>{s.kicker}</Kicker>
      <h2 className="h2">{s.title}</h2>
      <div className="streams">
        {s.streams.map((st, i) => (
          <div className="stream" key={i}>
            <div className={`stream-band tone-${st.tone}`}>
              <svg viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
                <path d={shapes[st.shape]} fill="none" stroke="var(--navy)" strokeWidth="3" strokeLinejoin="round" />
              </svg>
              <span className="stream-axis">{st.shape === "spike" ? "Revenue per event" : "Recurring revenue"}</span>
            </div>
            <h3 className="stream-name">{st.name}</h3>
            <ul className="stream-items">
              {st.items.map((it, j) => (
                <li key={j}><Icon name="check" size={22} stroke={2.4} />{it}</li>
              ))}
            </ul>
          </div>
        ))}
        <div className="streams-plus">+</div>
      </div>
    </div>
  );
}

/* 12 ─ Roadmap ──────────────────────────────────────────── */
function Roadmap({ s }) {
  return (
    <div className="slide roadmap">
      <Kicker>{s.kicker}</Kicker>
      <h2 className="h2">{s.title}</h2>
      <Trail className="road-trail" d="M300 520 C 500 520, 560 440, 800 440 S 1100 360, 1300 360" pinAt={[1300, 360]} dot={9} gap={30} />
      {s.stages.map((st, i) => {
        const pos = [[300, 520], [800, 440], [1300, 360]][i];
        return (
          <div key={i} className={`milestone ${i === 0 ? "now" : ""}`} style={{ left: pos[0], top: pos[1], "--i": i }}>
            <div className="stage-dot">{i + 1}</div>
            <div className="stage-card">
              <span className="stage-tag">{st.tag}</span>
              <div className="stage-title">{st.title}</div>
              <p className="stage-text">{st.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* 13 ─ Beyond ───────────────────────────────────────────── */
function Beyond({ s }) {
  return (
    <div className="slide slide-dark beyond">
      <Kicker>{s.kicker}</Kicker>
      <div className="venues">
        <Trail className="venue-trail" viewBox="0 0 1400 40" d="M30 20 L1370 20" pin={false} color="rgba(255,255,255,.5)" dot={6} gap={22} />
        <div className="venue start"><span className="venue-icon olympic"><Icon name="pin" size={30} /></span>LA28</div>
        {s.venues.map((v, i) => (
          <div className="venue" key={i} style={{ "--i": i }}>
            <span className="venue-icon"><Icon name={v.icon} size={30} /></span>
            {v.label}
          </div>
        ))}
      </div>
      <div className="closing">
        <p className="closing-a">{s.closing[0]}</p>
        <p className="closing-b">{s.closing[1]}</p>
      </div>
      <div className="title-foot">Breadcrumbs · {meta.team} · Thank you</div>
    </div>
  );
}

export const layouts = {
  title: Title,
  team: Team,
  problem: Problem,
  personas: Personas,
  insights: Insights,
  solution: Solution,
  magic: Magic,
  matrix: Matrix,
  experience: Experience,
  architecture: Architecture,
  business: Business,
  roadmap: Roadmap,
  beyond: Beyond,
};
