import React, { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard, Radar as RadarIcon, ShoppingCart, Wand2, Bot, Calendar as CalendarIcon,
  Users, BarChart3, Play, Pause, Plus, TrendingUp, Flame, Eye, Heart, MessageCircle,
  Share2, UserPlus, DollarSign, Sparkles, Youtube, Instagram, Facebook, Music2,
  ChevronRight, Circle, StopCircle, Clock, Percent
} from "lucide-react";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from "recharts";

/* ---------------------------------- Mock data ---------------------------------- */

const NAV_ITEMS = [
  { id: "overview", label: "Tableau de bord", icon: LayoutDashboard },
  { id: "trends", label: "Radar Tendances", icon: RadarIcon },
  { id: "ecom", label: "Radar E-commerce", icon: ShoppingCart },
  { id: "creator", label: "Créateur IA", icon: Wand2 },
  { id: "autopilot", label: "Autopilote", icon: Bot },
  { id: "calendar", label: "Calendrier", icon: CalendarIcon },
  { id: "accounts", label: "Comptes sociaux", icon: Users },
  { id: "stats", label: "Statistiques", icon: BarChart3 },
];

const NICHES = ["E-commerce", "Danse", "Comédie", "Action", "Football", "Beauté", "Tech"];

const TRENDING_VIDEOS = [
  { id: 1, niche: "E-commerce", title: "Gadget de cuisine viral", hook: "\"Ce truc à 8€ a changé ma vie\"", format: "Démo produit", duration: "0:24", growth: 412, views: "2.1M" },
  { id: 2, niche: "Danse", title: "Chorégraphie remix afrobeat", hook: "Transition sur le beat drop", format: "POV danse", duration: "0:16", growth: 268, views: "5.4M" },
  { id: 3, niche: "Comédie", title: "Skit relation à distance", hook: "\"Quand ton pote annule au dernier moment\"", format: "Sketch narré", duration: "0:38", growth: 189, views: "980K" },
  { id: 4, niche: "Football", title: "Compilation gestes techniques", hook: "Ralenti + zoom sur le contrôle", format: "Highlights", duration: "0:29", growth: 331, views: "1.7M" },
  { id: 5, niche: "Tech", title: "Astuce cachée iPhone", hook: "\"Personne ne connaît ce réglage\"", format: "Tutoriel rapide", duration: "0:21", growth: 154, views: "742K" },
  { id: 6, niche: "Action", title: "Cascade urbaine parkour", hook: "Coupe sèche sur l'atterrissage", format: "POV action", duration: "0:19", growth: 227, views: "1.2M" },
];

const ECOM_PRODUCTS = [
  { id: 1, name: "Lampe de projection galaxie", category: "Déco", alert: "Pic détecté", score: 92, delta: "+340%", price: "19,90 €" },
  { id: 2, name: "Support téléphone magnétique voiture", category: "Auto", alert: "En hausse", score: 81, delta: "+178%", price: "12,50 €" },
  { id: 3, name: "Masque LED soin visage", category: "Beauté", alert: "Nouveau", score: 76, delta: "+96%", price: "34,00 €" },
  { id: 4, name: "Mini ventilateur col USB", category: "Lifestyle", alert: "En hausse", score: 69, delta: "+62%", price: "9,90 €" },
  { id: 5, name: "Organiseur de câbles aimanté", category: "Bureau", alert: "Stable", score: 54, delta: "+18%", price: "7,50 €" },
];

const AUTOPILOT_LOG = [
  { time: "14:32", text: "Vidéo générée — \"Top 5 gadgets tendance cette semaine\"" },
  { time: "12:10", text: "Publiée sur TikTok et Instagram Reels" },
  { time: "09:45", text: "Nouveau produit détecté dans la niche E-commerce" },
  { time: "08:00", text: "Cycle quotidien démarré — 2 vidéos programmées" },
];

const CALENDAR_DAYS = Array.from({ length: 14 }).map((_, i) => {
  const posts = i % 3 === 0 ? 2 : i % 5 === 0 ? 0 : 1;
  const platforms = ["tiktok", "youtube", "instagram", "facebook"];
  return {
    day: i + 1,
    posts: Array.from({ length: posts }).map((_, j) => ({
      platform: platforms[(i + j) % platforms.length],
      time: `${10 + j * 4}:00`,
    })),
  };
});

const ACCOUNTS = [
  { id: 1, platform: "TikTok", icon: Music2, handle: "@viralpilot.demo", followers: "184K", status: "connected", color: "#4CC9F0" },
  { id: 2, platform: "YouTube", icon: Youtube, handle: "ViralPilot Shorts", followers: "92K", status: "connected", color: "#F5A623" },
  { id: 3, platform: "Instagram", icon: Instagram, handle: "@viralpilot.ai", followers: "63K", status: "connected", color: "#3DDC84" },
  { id: 4, platform: "Facebook", icon: Facebook, handle: "ViralPilot Page", followers: "—", status: "disconnected", color: "#7C8B99" },
];

const VIEWS_TREND = [
  { d: "Lun", v: 42000 }, { d: "Mar", v: 58000 }, { d: "Mer", v: 51000 }, { d: "Jeu", v: 73000 },
  { d: "Ven", v: 89000 }, { d: "Sam", v: 121000 }, { d: "Dim", v: 108000 },
];

const ENGAGEMENT_TREND = [
  { d: "S1", likes: 3200, comments: 410, shares: 890 },
  { d: "S2", likes: 4100, comments: 520, shares: 1120 },
  { d: "S3", likes: 3800, comments: 480, shares: 990 },
  { d: "S4", likes: 5600, comments: 710, shares: 1540 },
];

const REVENUE_TREND = [
  { d: "Sem 1", rev: 210 }, { d: "Sem 2", rev: 340 }, { d: "Sem 3", rev: 295 }, { d: "Sem 4", rev: 480 },
];

/* ---------------------------------- Small UI atoms ---------------------------------- */

function Panel({ children, className = "", style = {} }) {
  return <div className={`vp-panel ${className}`} style={style}>{children}</div>;
}

function Eyebrow({ children }) {
  return <div className="vp-eyebrow">{children}</div>;
}

function StatCard({ icon: Icon, label, value, delta, positive = true }) {
  return (
    <Panel className="vp-stat-card">
      <div className="vp-stat-top">
        <Icon size={16} strokeWidth={2} />
        <span className="vp-stat-label">{label}</span>
      </div>
      <div className="vp-stat-value">{value}</div>
      {delta && (
        <div className={`vp-stat-delta ${positive ? "pos" : "neg"}`}>
          {positive ? "▲" : "▼"} {delta}
        </div>
      )}
    </Panel>
  );
}

function Badge({ children, tone = "cyan" }) {
  return <span className={`vp-badge vp-badge-${tone}`}>{children}</span>;
}

function PlatformIcon({ platform, size = 14 }) {
  const map = { tiktok: Music2, youtube: Youtube, instagram: Instagram, facebook: Facebook };
  const Icon = map[platform] || Circle;
  return <Icon size={size} />;
}

/* ---------------------------------- Radar sweep (signature element) ---------------------------------- */

function RadarSweep({ points }) {
  const size = 280;
  const c = size / 2;
  return (
    <div className="vp-radar-wrap">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {[1, 2, 3, 4].map((r) => (
          <circle key={r} cx={c} cy={c} r={(c - 8) * (r / 4)} className="vp-radar-ring" />
        ))}
        <line x1={c} y1="8" x2={c} y2={size - 8} className="vp-radar-cross" />
        <line x1="8" y1={c} x2={size - 8} y2={c} className="vp-radar-cross" />
        <g className="vp-radar-sweep-group">
          <path
            d={`M ${c} ${c} L ${c} 8 A ${c - 8} ${c - 8} 0 0 1 ${c + (c - 8)} ${c} Z`}
            className="vp-radar-sweep"
          />
        </g>
        {points.map((p, i) => (
          <g key={i} transform={`translate(${p.x}, ${p.y})`} className="vp-radar-blip-group">
            <circle r="4" className="vp-radar-blip" />
            <circle r="4" className="vp-radar-blip-ping" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ---------------------------------- Views ---------------------------------- */

function OverviewView() {
  return (
    <div className="vp-view">
      <div className="vp-view-header">
        <Eyebrow>Vue d'ensemble</Eyebrow>
        <h1>Bonjour, votre flotte tourne bien.</h1>
        <p className="vp-subtitle">3 campagnes autopilote actives · 2 vidéos publiées aujourd'hui</p>
      </div>

      <div className="vp-grid-4">
        <StatCard icon={Eye} label="Vues (7j)" value="542K" delta="18,2%" positive />
        <StatCard icon={Heart} label="Likes (7j)" value="61,4K" delta="9,7%" positive />
        <StatCard icon={UserPlus} label="Nouveaux abonnés" value="+2 340" delta="12,1%" positive />
        <StatCard icon={DollarSign} label="Revenus estimés" value="480 €" delta="4,3%" positive />
      </div>

      <div className="vp-grid-2">
        <Panel className="vp-chart-panel">
          <div className="vp-panel-head">
            <span>Vues sur 7 jours</span>
            <Badge tone="green">Live</Badge>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={VIEWS_TREND}>
              <defs>
                <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4CC9F0" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#4CC9F0" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#1E2733" vertical={false} />
              <XAxis dataKey="d" stroke="#7C8B99" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#7C8B99" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip contentStyle={{ background: "#12181F", border: "1px solid #232D3A", borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="v" stroke="#4CC9F0" strokeWidth={2} fill="url(#viewsGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </Panel>

        <Panel>
          <div className="vp-panel-head">
            <span>Activité Autopilote</span>
            <Badge tone="amber">En cours</Badge>
          </div>
          <ul className="vp-log">
            {AUTOPILOT_LOG.map((l, i) => (
              <li key={i}>
                <span className="vp-log-time">{l.time}</span>
                <span className="vp-log-text">{l.text}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="vp-grid-2">
        <Panel>
          <div className="vp-panel-head">
            <span>Top tendance du moment</span>
            <RadarIcon size={14} color="#4CC9F0" />
          </div>
          <div className="vp-trend-highlight">
            <div>
              <div className="vp-trend-title">{TRENDING_VIDEOS[0].title}</div>
              <div className="vp-trend-meta">{TRENDING_VIDEOS[0].niche} · {TRENDING_VIDEOS[0].format}</div>
            </div>
            <div className="vp-trend-growth">+{TRENDING_VIDEOS[0].growth}%</div>
          </div>
        </Panel>
        <Panel>
          <div className="vp-panel-head">
            <span>Produit e-commerce en alerte</span>
            <Flame size={14} color="#F5A623" />
          </div>
          <div className="vp-trend-highlight">
            <div>
              <div className="vp-trend-title">{ECOM_PRODUCTS[0].name}</div>
              <div className="vp-trend-meta">{ECOM_PRODUCTS[0].category} · Score {ECOM_PRODUCTS[0].score}/100</div>
            </div>
            <div className="vp-trend-growth">{ECOM_PRODUCTS[0].delta}</div>
          </div>
        </Panel>
      </div>
    </div>
  );
}

function TrendsView() {
  const [niche, setNiche] = useState("Tous");
  const filtered = niche === "Tous" ? TRENDING_VIDEOS : TRENDING_VIDEOS.filter((v) => v.niche === niche);
  const blips = [
    { x: 190, y: 90 }, { x: 90, y: 60 }, { x: 210, y: 170 }, { x: 130, y: 210 }, { x: 60, y: 150 },
  ];

  return (
    <div className="vp-view">
      <div className="vp-view-header">
        <Eyebrow>Détection en direct</Eyebrow>
        <h1>Radar des tendances</h1>
        <p className="vp-subtitle">Vidéos qui montent rapidement, classées par niche.</p>
      </div>

      <div className="vp-grid-radar">
        <Panel className="vp-radar-panel">
          <RadarSweep points={blips} />
          <div className="vp-radar-caption">{filtered.length} signaux actifs</div>
        </Panel>

        <Panel>
          <div className="vp-panel-head">
            <span>Filtrer par niche</span>
          </div>
          <div className="vp-chip-row">
            <button className={`vp-chip ${niche === "Tous" ? "active" : ""}`} onClick={() => setNiche("Tous")}>Tous</button>
            {NICHES.map((n) => (
              <button key={n} className={`vp-chip ${niche === n ? "active" : ""}`} onClick={() => setNiche(n)}>{n}</button>
            ))}
          </div>

          <div className="vp-trend-list">
            {filtered.map((v) => (
              <div key={v.id} className="vp-trend-row">
                <div className="vp-trend-row-main">
                  <div className="vp-trend-title">{v.title}</div>
                  <div className="vp-trend-meta">{v.hook}</div>
                  <div className="vp-trend-tags">
                    <Badge tone="cyan">{v.niche}</Badge>
                    <Badge tone="muted">{v.format}</Badge>
                    <Badge tone="muted">{v.duration}</Badge>
                  </div>
                </div>
                <div className="vp-trend-row-side">
                  <div className="vp-trend-growth">+{v.growth}%</div>
                  <div className="vp-trend-meta">{v.views} vues</div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function EcomView() {
  return (
    <div className="vp-view">
      <div className="vp-view-header">
        <Eyebrow>Surveillance produits</Eyebrow>
        <h1>Radar e-commerce</h1>
        <p className="vp-subtitle">Nouveaux produits et alertes de potentiel commercial.</p>
      </div>

      <Panel>
        <table className="vp-table">
          <thead>
            <tr>
              <th>Produit</th>
              <th>Catégorie</th>
              <th>Alerte</th>
              <th>Score</th>
              <th>Évolution</th>
              <th>Prix</th>
            </tr>
          </thead>
          <tbody>
            {ECOM_PRODUCTS.map((p) => (
              <tr key={p.id}>
                <td className="vp-table-strong">{p.name}</td>
                <td>{p.category}</td>
                <td>
                  <Badge tone={p.alert === "Pic détecté" ? "amber" : p.alert === "Nouveau" ? "cyan" : "muted"}>{p.alert}</Badge>
                </td>
                <td>
                  <div className="vp-score-bar">
                    <div className="vp-score-fill" style={{ width: `${p.score}%` }} />
                  </div>
                </td>
                <td className="vp-positive">{p.delta}</td>
                <td>{p.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}

function CreatorView() {
  const [idea, setIdea] = useState("");
  const [character, setCharacter] = useState("Avatar dynamique");
  const [background, setBackground] = useState("Studio minimal");
  const [generating, setGenerating] = useState(false);
  const [done, setDone] = useState(false);

  const generate = () => {
    if (!idea.trim()) return;
    setGenerating(true);
    setDone(false);
    setTimeout(() => {
      setGenerating(false);
      setDone(true);
    }, 1800);
  };

  return (
    <div className="vp-view">
      <div className="vp-view-header">
        <Eyebrow>Génération assistée</Eyebrow>
        <h1>Créateur IA</h1>
        <p className="vp-subtitle">Donnez une idée. L'IA écrit, filme, monte et sous-titre.</p>
      </div>

      <div className="vp-grid-2">
        <Panel>
          <div className="vp-panel-head"><span>Votre idée</span></div>
          <textarea
            className="vp-textarea"
            placeholder="Ex : Top 5 gadgets tendance cette semaine pour la cuisine"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            rows={4}
          />

          <div className="vp-field-label">Personnage</div>
          <div className="vp-chip-row">
            {["Avatar dynamique", "Présentateur calme", "Voix off seule"].map((c) => (
              <button key={c} className={`vp-chip ${character === c ? "active" : ""}`} onClick={() => setCharacter(c)}>{c}</button>
            ))}
          </div>

          <div className="vp-field-label">Arrière-plan</div>
          <div className="vp-chip-row">
            {["Studio minimal", "Extérieur urbain", "Écran produit"].map((b) => (
              <button key={b} className={`vp-chip ${background === b ? "active" : ""}`} onClick={() => setBackground(b)}>{b}</button>
            ))}
          </div>

          <button className="vp-btn-primary vp-mt" onClick={generate} disabled={generating || !idea.trim()}>
            <Sparkles size={15} />
            {generating ? "Génération en cours…" : "Générer la vidéo"}
          </button>
        </Panel>

        <Panel>
          <div className="vp-panel-head"><span>Aperçu</span></div>
          <div className="vp-preview-frame">
            {!generating && !done && (
              <div className="vp-preview-empty">
                <Wand2 size={22} />
                <span>Votre vidéo apparaîtra ici</span>
              </div>
            )}
            {generating && (
              <div className="vp-preview-empty">
                <div className="vp-spinner" />
                <span>Écriture du script, voix, montage…</span>
              </div>
            )}
            {done && (
              <div className="vp-preview-ready">
                <div className="vp-preview-thumb">
                  <Play size={26} />
                </div>
                <div className="vp-trend-title">{idea}</div>
                <div className="vp-trend-meta">{character} · {background} · 0:28</div>
                <div className="vp-chip-row">
                  <Badge tone="green">Script prêt</Badge>
                  <Badge tone="green">Voix générée</Badge>
                  <Badge tone="green">Sous-titres ajoutés</Badge>
                </div>
              </div>
            )}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function AutopilotView() {
  const [running, setRunning] = useState(true);
  const [instruction, setInstruction] = useState("Crée du contenu e-commerce sur les produits tendance et publie 2 vidéos par jour.");

  return (
    <div className="vp-view">
      <div className="vp-view-header">
        <Eyebrow>Automatisation continue</Eyebrow>
        <h1>Autopilote</h1>
        <p className="vp-subtitle">Donnez une consigne. L'IA crée et publie en continu, dans les limites des plateformes.</p>
      </div>

      <div className="vp-grid-2">
        <Panel>
          <div className="vp-panel-head"><span>Consigne active</span></div>
          <textarea className="vp-textarea" rows={3} value={instruction} onChange={(e) => setInstruction(e.target.value)} />
          <div className="vp-autopilot-controls">
            <button className={`vp-btn-primary ${running ? "vp-btn-stop" : ""}`} onClick={() => setRunning((r) => !r)}>
              {running ? <StopCircle size={15} /> : <Play size={15} />}
              {running ? "Arrêter" : "Démarrer"}
            </button>
            <div className={`vp-status-pill ${running ? "on" : "off"}`}>
              <Circle size={8} fill="currentColor" />
              {running ? "Actif" : "En pause"}
            </div>
          </div>

          <div className="vp-field-label">Cadence de publication</div>
          <div className="vp-chip-row">
            <button className="vp-chip active">2 vidéos / jour</button>
            <button className="vp-chip">1 vidéo / jour</button>
            <button className="vp-chip">3 vidéos / jour</button>
          </div>
        </Panel>

        <Panel>
          <div className="vp-panel-head"><span>Journal d'activité</span></div>
          <ul className="vp-log">
            {AUTOPILOT_LOG.map((l, i) => (
              <li key={i}>
                <span className="vp-log-time">{l.time}</span>
                <span className="vp-log-text">{l.text}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

function CalendarView() {
  return (
    <div className="vp-view">
      <div className="vp-view-header">
        <Eyebrow>Planification</Eyebrow>
        <h1>Calendrier de publication</h1>
        <p className="vp-subtitle">Vue des 14 prochains jours, tous comptes confondus.</p>
      </div>
      <Panel>
        <div className="vp-cal-grid">
          {CALENDAR_DAYS.map((d) => (
            <div key={d.day} className="vp-cal-cell">
              <div className="vp-cal-day">Jour {d.day}</div>
              {d.posts.length === 0 && <div className="vp-cal-empty">—</div>}
              {d.posts.map((p, i) => (
                <div key={i} className="vp-cal-post">
                  <PlatformIcon platform={p.platform} size={12} />
                  <span>{p.time}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function AccountsView() {
  return (
    <div className="vp-view">
      <div className="vp-view-header">
        <Eyebrow>Diffusion multi-plateforme</Eyebrow>
        <h1>Comptes sociaux</h1>
        <p className="vp-subtitle">Connectez vos comptes pour publier automatiquement.</p>
      </div>
      <div className="vp-grid-4">
        {ACCOUNTS.map((a) => (
          <Panel key={a.id} className="vp-account-card">
            <div className="vp-account-icon" style={{ color: a.color }}>
              <a.icon size={20} />
            </div>
            <div className="vp-account-platform">{a.platform}</div>
            <div className="vp-trend-meta">{a.handle}</div>
            <div className="vp-account-followers">{a.followers}</div>
            {a.status === "connected" ? (
              <Badge tone="green">Connecté</Badge>
            ) : (
              <button className="vp-chip">Connecter</button>
            )}
          </Panel>
        ))}
      </div>
    </div>
  );
}

function StatsView() {
  return (
    <div className="vp-view">
      <div className="vp-view-header">
        <Eyebrow>Performance</Eyebrow>
        <h1>Statistiques</h1>
        <p className="vp-subtitle">Vues, engagement, abonnés et revenus estimés.</p>
      </div>

      <div className="vp-grid-4">
        <StatCard icon={Eye} label="Vues totales" value="3,4M" delta="14%" positive />
        <StatCard icon={Heart} label="Likes" value="298K" delta="9%" positive />
        <StatCard icon={MessageCircle} label="Commentaires" value="12,1K" delta="6%" positive />
        <StatCard icon={Share2} label="Partages" value="34,7K" delta="2%" positive={false} />
      </div>

      <div className="vp-grid-2">
        <Panel>
          <div className="vp-panel-head"><span>Engagement hebdomadaire</span></div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={ENGAGEMENT_TREND}>
              <CartesianGrid stroke="#1E2733" vertical={false} />
              <XAxis dataKey="d" stroke="#7C8B99" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#7C8B99" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "#12181F", border: "1px solid #232D3A", borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="likes" fill="#4CC9F0" radius={[3, 3, 0, 0]} />
              <Bar dataKey="shares" fill="#F5A623" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Panel>

        <Panel>
          <div className="vp-panel-head">
            <span>Revenus estimés</span>
            <Badge tone="muted">Quand disponibles</Badge>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={REVENUE_TREND}>
              <CartesianGrid stroke="#1E2733" vertical={false} />
              <XAxis dataKey="d" stroke="#7C8B99" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#7C8B99" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}€`} />
              <Tooltip contentStyle={{ background: "#12181F", border: "1px solid #232D3A", borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="rev" stroke="#3DDC84" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Panel>
      </div>

      <Panel>
        <div className="vp-panel-head"><span>Taux de rétention par vidéo</span></div>
        <div className="vp-retention-list">
          {TRENDING_VIDEOS.slice(0, 4).map((v) => (
            <div key={v.id} className="vp-retention-row">
              <span className="vp-trend-title">{v.title}</span>
              <div className="vp-score-bar wide">
                <div className="vp-score-fill" style={{ width: `${40 + (v.id * 9)}%` }} />
              </div>
              <span className="vp-trend-meta">{40 + v.id * 9}%</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

/* ---------------------------------- Layout ---------------------------------- */

function TopBar({ activeLabel }) {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const hh = String(time.getHours()).padStart(2, "0");
  const mm = String(time.getMinutes()).padStart(2, "0");
  const ss = String(time.getSeconds()).padStart(2, "0");

  return (
    <div className="vp-topbar">
      <div className="vp-topbar-left">
        <span className="vp-topbar-crumb">ViralPilot</span>
        <ChevronRight size={13} color="#4A5568" />
        <span className="vp-topbar-crumb active">{activeLabel}</span>
      </div>
      <div className="vp-topbar-right">
        <div className="vp-hud-item">
          <span className="vp-dot green" /> 3 autopilotes actifs
        </div>
        <div className="vp-hud-item">
          <Clock size={13} /> {hh}:{mm}:{ss}
        </div>
      </div>
    </div>
  );
}

export default function ViralPilotDashboard() {
  const [active, setActive] = useState("overview");
  const activeItem = useMemo(() => NAV_ITEMS.find((n) => n.id === active), [active]);

  return (
    <div className="vp-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

        .vp-root {
          --bg: #0A0E14;
          --panel: #121922;
          --panel-2: #171F29;
          --border: #232D3A;
          --text: #E8EDF2;
          --muted: #7C8B99;
          --amber: #F5A623;
          --cyan: #4CC9F0;
          --green: #3DDC84;
          --red: #FF5D5D;
          background: var(--bg);
          color: var(--text);
          font-family: 'Inter', sans-serif;
          min-height: 100vh;
          display: flex;
          width: 100%;
        }
        .vp-root * { box-sizing: border-box; }

        /* Sidebar */
        .vp-sidebar {
          width: 220px;
          flex-shrink: 0;
          background: var(--panel);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          padding: 20px 12px;
        }
        .vp-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 4px 10px 22px 10px;
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          font-size: 15px;
          letter-spacing: 0.02em;
        }
        .vp-brand-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: var(--cyan);
          box-shadow: 0 0 8px var(--cyan);
        }
        .vp-nav { display: flex; flex-direction: column; gap: 2px; }
        .vp-nav-item {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 10px; border-radius: 7px;
          font-size: 13px; color: var(--muted);
          cursor: pointer; border: none; background: transparent;
          text-align: left; width: 100%;
          font-family: 'Inter', sans-serif;
          transition: background 0.12s, color 0.12s;
        }
        .vp-nav-item:hover { background: var(--panel-2); color: var(--text); }
        .vp-nav-item.active {
          background: var(--panel-2); color: var(--text);
          box-shadow: inset 2px 0 0 var(--cyan);
        }
        .vp-sidebar-foot {
          margin-top: auto; padding: 10px; font-size: 11px; color: var(--muted);
          border-top: 1px solid var(--border); padding-top: 14px;
        }

        /* Topbar */
        .vp-main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
        .vp-topbar {
          display: flex; align-items: center; justify-content: space-between;
          padding: 14px 28px; border-bottom: 1px solid var(--border);
          background: rgba(18,25,34,0.6);
        }
        .vp-topbar-left { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--muted); }
        .vp-topbar-crumb.active { color: var(--text); font-weight: 500; }
        .vp-topbar-right { display: flex; align-items: center; gap: 18px; }
        .vp-hud-item {
          display: flex; align-items: center; gap: 6px;
          font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--muted);
        }
        .vp-dot { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
        .vp-dot.green { background: var(--green); box-shadow: 0 0 6px var(--green); }

        /* View */
        .vp-view { padding: 28px; max-width: 1100px; }
        .vp-view-header { margin-bottom: 22px; }
        .vp-eyebrow {
          font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.08em;
          text-transform: uppercase; color: var(--cyan); margin-bottom: 6px;
        }
        .vp-view h1 {
          font-family: 'Space Grotesk', sans-serif; font-size: 26px; font-weight: 700; margin: 0 0 6px 0;
        }
        .vp-subtitle { color: var(--muted); font-size: 13.5px; margin: 0; }

        /* Grids */
        .vp-grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 18px; }
        .vp-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 18px; }
        .vp-grid-radar { display: grid; grid-template-columns: 300px 1fr; gap: 14px; }
        @media (max-width: 900px) {
          .vp-grid-4 { grid-template-columns: repeat(2, 1fr); }
          .vp-grid-2, .vp-grid-radar { grid-template-columns: 1fr; }
        }

        /* Panel */
        .vp-panel {
          background: var(--panel); border: 1px solid var(--border);
          border-radius: 10px; padding: 18px;
        }
        .vp-panel-head {
          display: flex; align-items: center; justify-content: space-between;
          font-size: 12.5px; font-weight: 600; color: var(--text);
          margin-bottom: 14px;
        }

        /* Stat card */
        .vp-stat-card { padding: 16px; }
        .vp-stat-top { display: flex; align-items: center; gap: 7px; color: var(--muted); font-size: 12px; margin-bottom: 10px; }
        .vp-stat-value { font-family: 'JetBrains Mono', monospace; font-size: 22px; font-weight: 500; }
        .vp-stat-delta { font-size: 11.5px; margin-top: 5px; }
        .vp-stat-delta.pos { color: var(--green); }
        .vp-stat-delta.neg { color: var(--red); }

        /* Badge */
        .vp-badge {
          font-size: 10.5px; padding: 3px 8px; border-radius: 20px; font-weight: 500;
          border: 1px solid transparent; white-space: nowrap;
        }
        .vp-badge-cyan { background: rgba(76,201,240,0.12); color: var(--cyan); border-color: rgba(76,201,240,0.3); }
        .vp-badge-amber { background: rgba(245,166,35,0.12); color: var(--amber); border-color: rgba(245,166,35,0.3); }
        .vp-badge-green { background: rgba(61,220,132,0.12); color: var(--green); border-color: rgba(61,220,132,0.3); }
        .vp-badge-muted { background: var(--panel-2); color: var(--muted); border-color: var(--border); }

        /* Log */
        .vp-log { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; }
        .vp-log li { display: flex; gap: 12px; font-size: 12.5px; }
        .vp-log-time { font-family: 'JetBrains Mono', monospace; color: var(--muted); flex-shrink: 0; width: 40px; }
        .vp-log-text { color: var(--text); }

        /* Trend highlight / rows */
        .vp-trend-highlight { display: flex; align-items: center; justify-content: space-between; }
        .vp-trend-title { font-size: 13.5px; font-weight: 500; }
        .vp-trend-meta { font-size: 11.5px; color: var(--muted); margin-top: 3px; }
        .vp-trend-growth { font-family: 'JetBrains Mono', monospace; color: var(--green); font-size: 15px; font-weight: 500; }
        .vp-trend-list { display: flex; flex-direction: column; gap: 10px; margin-top: 4px; }
        .vp-trend-row {
          display: flex; align-items: center; justify-content: space-between; gap: 12px;
          padding: 12px; background: var(--panel-2); border-radius: 8px; border: 1px solid var(--border);
        }
        .vp-trend-tags { display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
        .vp-trend-row-side { text-align: right; flex-shrink: 0; }

        /* Chips */
        .vp-chip-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
        .vp-chip {
          font-size: 12px; padding: 6px 12px; border-radius: 20px;
          border: 1px solid var(--border); background: transparent; color: var(--muted);
          cursor: pointer; font-family: 'Inter', sans-serif;
        }
        .vp-chip.active { background: rgba(76,201,240,0.12); border-color: var(--cyan); color: var(--cyan); }

        /* Radar */
        .vp-radar-panel { display: flex; flex-direction: column; align-items: center; justify-content: center; }
        .vp-radar-wrap { position: relative; }
        .vp-radar-ring { fill: none; stroke: #1E2733; stroke-width: 1; }
        .vp-radar-cross { stroke: #1E2733; stroke-width: 1; }
        .vp-radar-sweep-group { transform-origin: 140px 140px; animation: vp-spin 4s linear infinite; }
        .vp-radar-sweep { fill: url(#none); fill: rgba(76,201,240,0.16); }
        .vp-radar-blip { fill: var(--cyan); }
        .vp-radar-blip-ping { fill: none; stroke: var(--cyan); stroke-width: 1.5; animation: vp-ping 2s ease-out infinite; }
        .vp-radar-caption { margin-top: 12px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--muted); }
        @keyframes vp-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes vp-ping { 0% { r: 4; opacity: 1; } 100% { r: 16; opacity: 0; } }
        @media (prefers-reduced-motion: reduce) {
          .vp-radar-sweep-group { animation: none; }
          .vp-radar-blip-ping { animation: none; opacity: 0; }
        }

        /* Table */
        .vp-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
        .vp-table th {
          text-align: left; color: var(--muted); font-weight: 500; font-size: 11px;
          text-transform: uppercase; letter-spacing: 0.04em; padding: 8px 10px; border-bottom: 1px solid var(--border);
        }
        .vp-table td { padding: 12px 10px; border-bottom: 1px solid var(--border); }
        .vp-table-strong { font-weight: 500; }
        .vp-positive { color: var(--green); font-family: 'JetBrains Mono', monospace; }
        .vp-score-bar { width: 70px; height: 5px; background: var(--panel-2); border-radius: 3px; overflow: hidden; }
        .vp-score-bar.wide { width: 160px; flex: 1; }
        .vp-score-fill { height: 100%; background: linear-gradient(90deg, var(--amber), var(--cyan)); }

        /* Forms */
        .vp-textarea {
          width: 100%; background: var(--panel-2); border: 1px solid var(--border); border-radius: 8px;
          color: var(--text); padding: 12px; font-size: 13px; font-family: 'Inter', sans-serif;
          resize: vertical; margin-bottom: 14px;
        }
        .vp-textarea:focus { outline: 2px solid var(--cyan); outline-offset: 1px; }
        .vp-field-label { font-size: 11.5px; color: var(--muted); margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.04em; }
        .vp-btn-primary {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--amber); color: #1A1200; border: none; border-radius: 8px;
          padding: 10px 18px; font-size: 13px; font-weight: 600; cursor: pointer;
          font-family: 'Inter', sans-serif;
        }
        .vp-btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
        .vp-btn-primary:focus-visible { outline: 2px solid var(--text); outline-offset: 2px; }
        .vp-btn-stop { background: var(--red); color: #2A0000; }
        .vp-mt { margin-top: 4px; }

        .vp-autopilot-controls { display: flex; align-items: center; gap: 14px; margin-bottom: 20px; }
        .vp-status-pill { display: flex; align-items: center; gap: 6px; font-size: 12px; font-family: 'JetBrains Mono', monospace; }
        .vp-status-pill.on { color: var(--green); }
        .vp-status-pill.off { color: var(--muted); }

        /* Preview */
        .vp-preview-frame {
          background: var(--panel-2); border: 1px dashed var(--border); border-radius: 10px;
          min-height: 260px; display: flex; align-items: center; justify-content: center; padding: 20px;
        }
        .vp-preview-empty { display: flex; flex-direction: column; align-items: center; gap: 10px; color: var(--muted); font-size: 12.5px; }
        .vp-preview-ready { display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; }
        .vp-preview-thumb {
          width: 56px; height: 56px; border-radius: 50%; background: rgba(245,166,35,0.15);
          color: var(--amber); display: flex; align-items: center; justify-content: center; margin-bottom: 6px;
        }
        .vp-spinner {
          width: 22px; height: 22px; border: 2px solid var(--border); border-top-color: var(--cyan);
          border-radius: 50%; animation: vp-spin 0.8s linear infinite;
        }

        /* Calendar */
        .vp-cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; }
        .vp-cal-cell { background: var(--panel-2); border: 1px solid var(--border); border-radius: 8px; padding: 10px; min-height: 90px; }
        .vp-cal-day { font-size: 11px; color: var(--muted); margin-bottom: 8px; }
        .vp-cal-empty { font-size: 11px; color: #3A4552; }
        .vp-cal-post { display: flex; align-items: center; gap: 6px; font-size: 11px; margin-bottom: 6px; color: var(--text); }
        @media (max-width: 900px) { .vp-cal-grid { grid-template-columns: repeat(3, 1fr); } }

        /* Accounts */
        .vp-account-card { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; }
        .vp-account-icon { margin-bottom: 6px; }
        .vp-account-platform { font-weight: 600; font-size: 13.5px; }
        .vp-account-followers { font-family: 'JetBrains Mono', monospace; font-size: 15px; margin: 6px 0 10px 0; }

        /* Retention */
        .vp-retention-list { display: flex; flex-direction: column; gap: 12px; }
        .vp-retention-row { display: flex; align-items: center; gap: 14px; }
        .vp-retention-row .vp-trend-title { width: 220px; flex-shrink: 0; }
      `}</style>

      <aside className="vp-sidebar">
        <div className="vp-brand">
          <span className="vp-brand-dot" />
          ViralPilot AI
        </div>
        <nav className="vp-nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`vp-nav-item ${active === item.id ? "active" : ""}`}
              onClick={() => setActive(item.id)}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="vp-sidebar-foot">Maquette V1 — non connectée aux API</div>
      </aside>

      <div className="vp-main">
        <TopBar activeLabel={activeItem?.label} />
        {active === "overview" && <OverviewView />}
        {active === "trends" && <TrendsView />}
        {active === "ecom" && <EcomView />}
        {active === "creator" && <CreatorView />}
        {active === "autopilot" && <AutopilotView />}
        {active === "calendar" && <CalendarView />}
        {active === "accounts" && <AccountsView />}
        {active === "stats" && <StatsView />}
      </div>
    </div>
  );
}
