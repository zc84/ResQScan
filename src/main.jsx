import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity, AlertTriangle, ArrowLeft, BatteryFull, Bell, Bluetooth,
  Check, CheckCircle2, ChevronDown, ChevronRight, CircleAlert, Clock3,
  Cloud, FileClock, HeartPulse, Home, LayoutDashboard, LayoutGrid,
  LockKeyhole, LogOut, MapPin, Menu, Pill, QrCode, Radio, ScanLine,
  Search, Settings, ShieldCheck, Signal, Stethoscope, Tablet, UserRound,
  Users, Wifi, X, Zap
} from 'lucide-react';
import './styles.css';

const PATIENTS = [
  { id: 'MRN-029184', name: 'Khalid Al-Nasser', age: 57, sex: 'Male', blood: 'O+', allergy: 'Aspirin', risk: 'High', complaint: 'Chest pain', initials: 'KN' },
  { id: 'MRN-033920', name: 'Sara Malik', age: 32, sex: 'Female', blood: 'A-', allergy: 'None recorded', risk: 'Medium', complaint: 'Shortness of breath', initials: 'SM' },
  { id: 'MRN-020115', name: 'Fahad Khan', age: 45, sex: 'Male', blood: 'B+', allergy: 'Penicillin', risk: 'Medium', complaint: 'Trauma', initials: 'FK' }
];

const MEDICATIONS = [
  { id: '6281007024918', name: 'Aspirin', detail: '300 mg · Chewable tablet', route: 'Oral', color: '#ff796f' },
  { id: '6281007025373', name: 'Nitroglycerin', detail: '0.4 mg · Sublingual spray', route: 'Sublingual', color: '#4ecdc4' },
  { id: '6281007026103', name: 'Epinephrine', detail: '1 mg/mL · Injection', route: 'IM / IV', color: '#ffc857' },
  { id: '6281007027759', name: 'Salbutamol', detail: '2.5 mg · Nebulizer solution', route: 'Inhaled', color: '#7aa2ff' }
];

const PROTOCOLS = [
  { name: 'Acute Coronary Syndrome', code: 'ACS-04', version: 'v4.2', current: true },
  { name: 'Anaphylaxis', code: 'ANA-02', version: 'v2.8', current: true },
  { name: 'Adult Cardiac Arrest', code: 'CPR-06', version: 'v6.1', current: true }
];

function App() {
  const [loggedIn, setLoggedIn] = useState(() => sessionStorage.getItem('resq-auth') === 'yes');
  const [view, setView] = useState('field');
  const [screen, setScreen] = useState('home');
  const [history, setHistory] = useState(['home']);
  const [patient, setPatient] = useState(null);
  const [patientEntryMode, setPatientEntryMode] = useState('scan');
  const [medication, setMedication] = useState(null);
  const [toast, setToast] = useState('');
  const [offline, setOffline] = useState(false);
  const [caseOpen, setCaseOpen] = useState(false);
  const [records, setRecords] = useState([]);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  function navigate(next) {
    setScreen(next);
    setHistory((h) => [...h, next]);
  }

  function goBack() {
    setHistory((h) => {
      if (h.length <= 1) {
        setScreen('home');
        return ['home'];
      }
      const next = h.slice(0, -1);
      setScreen(next[next.length - 1]);
      return next;
    });
  }

  function goHome() {
    setScreen('home');
    setHistory(['home']);
  }

  function notify(message) {
    setToast(message);
    window.setTimeout(() => setToast(''), 2600);
  }

  function logout() {
    sessionStorage.removeItem('resq-auth');
    setLoggedIn(false);
    setView('field');
    setScreen('home');
  }

  if (!loggedIn) {
    return <Login onLogin={() => {
      sessionStorage.setItem('resq-auth', 'yes');
      setLoggedIn(true);
    }} />;
  }

  const ctx = {
    screen, navigate, patient, setPatient, patientEntryMode, setPatientEntryMode, medication, setMedication,
    caseOpen, setCaseOpen, records, setRecords, offline, notify, logout
  };

  if (view === 'dashboard') {
    return <Dashboard onOpenField={() => setView('field')} onLogout={logout} />;
  }

  return (
    <main className="stage">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <section className="prototype-wrap">
        <div className="prototype-label">
          <div><span className="live-dot" /> Interactive field prototype</div>
          <button onClick={() => setOffline(!offline)} className={offline ? 'offline-toggle active' : 'offline-toggle'}>{offline ? 'Offline mode' : 'Network online'}</button>
        </div>
        <div className="tablet">
          <div className="tablet-camera"><span /></div>
          <div className="tablet-screen">
            <StatusBar now={now} offline={offline} />
            <div className="app-window">
              <AppHeader patient={patient} screen={screen} onDashboard={() => setView('dashboard')} onMenu={() => navigate('more')} />
              <div className="screen-content">
                {screen === 'home' && <HomeScreen {...ctx} />}
                {screen === 'patient' && <PatientScreen {...ctx} />}
                {screen === 'medication' && <MedicationScreen {...ctx} />}
                {screen === 'alert' && <AlertScreen {...ctx} />}
                {screen === 'protocols' && <ProtocolsScreen {...ctx} />}
                {screen === 'records' && <RecordsScreen {...ctx} />}
                {screen === 'more' && <MoreScreen {...ctx} />}
              </div>
              {toast && <div className="toast"><CheckCircle2 size={18} />{toast}</div>}
            </div>
            <AndroidNav onBack={goBack} onHome={goHome} onOverview={() => notify('No other apps are open')} />
          </div>
          <div className="tablet-grip left" /><div className="tablet-grip right" />
        </div>
        <p className="prototype-hint">Tap the tablet controls to explore the scan-to-intervention workflow.</p>
      </section>
    </main>
  );
}

function Dashboard({ onOpenField, onLogout }) {
  const [period, setPeriod] = useState('Today');
  const [section, setSection] = useState('overview');
  const [notice, setNotice] = useState('');
  const chart = [44, 56, 49, 68, 61, 82, 73, 88, 92, 85, 97, 91];
  const units = [
    { unit:'EMS-03', crew:'A. Rahman · M. Idris', zone:'Al Olaya', state:'On scene', battery:87, tone:'active' },
    { unit:'EMS-07', crew:'S. Nasser · R. Aziz', zone:'Al Malaz', state:'En route', battery:64, tone:'route' },
    { unit:'EMS-12', crew:'N. Omar · F. Saeed', zone:'King Fahd Rd.', state:'Available', battery:92, tone:'ready' },
    { unit:'EMS-09', crew:'H. Zayed · Y. Karim', zone:'Al Murabba', state:'Offline · 18m', battery:41, tone:'offline' }
  ];
  const events = [
    { icon:<ShieldCheck />, title:'Allergy conflict prevented', meta:'EMS-03 · Aspirin / Khalid Al-Nasser', time:'2 min ago', tone:'danger' },
    { icon:<Cloud />, title:'Offline records synchronized', meta:'EMS-07 · 14 encrypted events', time:'8 min ago', tone:'success' },
    { icon:<CheckCircle2 />, title:'Medication administration verified', meta:'EMS-12 · Epinephrine 1 mg/mL', time:'14 min ago', tone:'success' },
    { icon:<CircleAlert />, title:'Clinical override documented', meta:'EMS-04 · Case #RQ-20841', time:'27 min ago', tone:'warning' }
  ];
  const showNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2400);
  };

  return <main className="dashboard-shell">
    <aside className="dashboard-sidebar">
      <div className="dashboard-brand"><Brand /></div>
      <div className="workspace-label">Operations workspace</div>
      <nav className="dashboard-nav">
        <button className={section === 'overview' ? 'active' : ''} onClick={() => setSection('overview')}><LayoutDashboard />Overview</button>
        <button className={section === 'fleet' ? 'active' : ''} onClick={() => setSection('fleet')}><Radio />Fleet & devices<span>24</span></button>
        <button className={section === 'cases' ? 'active' : ''} onClick={() => setSection('cases')}><HeartPulse />Cases<span>7</span></button>
        <button className={section === 'safety' ? 'active' : ''} onClick={() => setSection('safety')}><ShieldCheck />Clinical safety</button>
        <button className={section === 'protocols' ? 'active' : ''} onClick={() => setSection('protocols')}><FileClock />Protocols</button>
        <button className={section === 'pilot' ? 'active' : ''} onClick={() => setSection('pilot')}><CheckCircle2 />Pilot readiness<span>84%</span></button>
        <button className={section === 'audit' ? 'active' : ''} onClick={() => setSection('audit')}><Activity />Audit trail</button>
      </nav>
      <div className="sidebar-bottom">
        <button className={section === 'admin' ? 'active' : ''} onClick={() => setSection('admin')}><Settings />Administration</button>
        <button onClick={onLogout}><LogOut />Sign out</button>
        <div className="secure-region"><span><ShieldCheck /></span><div><strong>Saudi region</strong><small>Data residency protected</small></div></div>
      </div>
    </aside>

    <section className="dashboard-main">
      <header className="dashboard-topbar">
        <div className="dashboard-search"><Search /><input aria-label="Search dashboard" placeholder="Search cases, units, patient ID..." /><kbd>⌘ K</kbd></div>
        <div className="dashboard-top-actions">
          <span className="system-live"><i /> All systems operational</span>
          <button className="dashboard-bell" onClick={() => showNotice('2 operational notifications')}><Bell /><span>2</span></button>
          <div className="admin-profile"><span>FA</span><div><strong>Faisal Al-Rashid</strong><small>Operations administrator</small></div><ChevronDown /></div>
        </div>
      </header>
      <nav className="dashboard-mobile-nav">
        {[['overview','Overview'],['fleet','Fleet'],['cases','Cases'],['safety','Safety'],['protocols','Protocols'],['pilot','Pilot'],['audit','Audit'],['admin','Admin']].map(([id,label]) => <button key={id} className={section === id ? 'active' : ''} onClick={() => setSection(id)}>{label}</button>)}
      </nav>

      {section === 'overview' ? <div className="dashboard-content">
        <div className="dashboard-heading">
          <div><span className="dashboard-kicker">Thursday, 2 July 2026 · 10:31 AST</span><h1>Good morning, Faisal</h1><p>Here’s the operational and clinical safety picture across your EMS network.</p></div>
          <div className="dashboard-heading-actions">
            <button className="period-picker" onClick={() => setPeriod(period === 'Today' ? 'Last 7 days' : 'Today')}><Clock3 />{period}<ChevronDown /></button>
            <button className="open-field" onClick={onOpenField}><Tablet />Open field app<ChevronRight /></button>
          </div>
        </div>

        <section className="dashboard-metrics">
          <DashboardMetric icon={<Radio />} label="Active units" value="18" detail="of 24 deployed" change="+2 since 08:00" tone="teal" />
          <DashboardMetric icon={<HeartPulse />} label="Cases today" value="47" detail="7 currently active" change="12% vs. yesterday" tone="blue" />
          <DashboardMetric icon={<ShieldCheck />} label="Risks intercepted" value="12" detail="3 critical alerts" change="100% reviewed" tone="coral" />
          <DashboardMetric icon={<Cloud />} label="Sync health" value="98.6%" detail="1 device offline" change="↑ 0.4% this week" tone="purple" />
        </section>

        <section className="attention-strip">
          <span><CircleAlert /></span>
          <div><strong>3 items need an owner today</strong><p>One device is nearing its sync threshold, a clinical review is due, and four crew members have not completed simulation training.</p></div>
          <button onClick={() => showNotice('Priority actions expanded below')}>Review priorities<ChevronRight /></button>
        </section>

        <section className="dashboard-grid">
          <article className="dashboard-card safety-card">
            <div className="card-heading"><div><span className="card-icon teal"><Activity /></span><div><h2>Clinical safety performance</h2><p>Medication verifications and intercepted risks</p></div></div><button>Last 12 hours<ChevronDown /></button></div>
            <div className="chart-summary"><div><strong>1,284</strong><span>Total medication scans</span></div><div><strong>99.2%</strong><span>Verified safely</span></div><span className="chart-up">↗ 8.4%</span></div>
            <div className="dashboard-chart">
              <div className="chart-axis"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div>
              <div className="chart-plot">
                <i className="target-line" />
                {chart.map((height, i) => <div className="chart-column" key={i}><span style={{height:`${height}%`}} className={i === chart.length - 2 ? 'highlight' : ''} /><small>{i % 2 === 0 ? `${i + 1}:00` : ''}</small></div>)}
              </div>
            </div>
            <div className="chart-legend"><span><i className="legend-teal" />Medication verifications</span><span><i className="legend-coral" />Safety alerts (12)</span><small>Target ≥ 95%</small></div>
          </article>

          <article className="dashboard-card readiness-card">
            <div className="card-heading"><div><span className="card-icon blue"><Tablet /></span><div><h2>Fleet readiness</h2><p>Device and connectivity status</p></div></div><button>View all</button></div>
            <div className="readiness-ring">
              <div className="ring"><div><strong>22</strong><span>/ 24 ready</span></div></div>
              <div className="readiness-list"><span><i className="ready" /><b>18</b> Online & synced</span><span><i className="queued" /><b>4</b> Offline-ready</span><span><i className="attention" /><b>2</b> Need attention</span></div>
            </div>
            <div className="readiness-alert"><AlertTriangle /><div><strong>2 devices require action</strong><span>1 low battery · 1 sync overdue</span></div><ChevronRight /></div>
          </article>

          <article className="dashboard-card units-card">
            <div className="card-heading"><div><span className="card-icon navy"><MapPin /></span><div><h2>Live unit status</h2><p>Deployed teams and field devices</p></div></div><button>Open fleet map<ChevronRight /></button></div>
            <div className="units-table">
              <div className="units-row table-head"><span>Unit</span><span>Crew</span><span>Location</span><span>Status</span><span>Device</span></div>
              {units.map(u => <div className="units-row" key={u.unit}><span><b>{u.unit}</b><small>ResQTab {u.unit.slice(-2)}</small></span><span>{u.crew}</span><span><MapPin />{u.zone}</span><span><i className={u.tone} />{u.state}</span><span><BatteryFull />{u.battery}%</span></div>)}
            </div>
          </article>

          <article className="dashboard-card activity-card">
            <div className="card-heading"><div><span className="card-icon amber"><Bell /></span><div><h2>Safety & audit activity</h2><p>Latest high-value events</p></div></div><button>View audit trail</button></div>
            <div className="activity-list">{events.map((event, i) => <div className="activity-item" key={i}><span className={event.tone}>{event.icon}</span><div><strong>{event.title}</strong><small>{event.meta}</small></div><time>{event.time}</time></div>)}</div>
          </article>
        </section>

        <section className="dashboard-secondary">
          <article className="dashboard-card actions-card">
            <div className="card-heading"><div><span className="card-icon coral"><CircleAlert /></span><div><h2>Priority action centre</h2><p>Operational, clinical, and pilot follow-up</p></div></div><button onClick={() => showNotice('Action register opened')}>View action register<ChevronRight /></button></div>
            <div className="action-list">
              <button onClick={() => showNotice('EMS-09 device diagnostics requested')}><span className="action-severity high">High</span><div><strong>Restore EMS-09 synchronization</strong><small>18 encrypted events queued · offline for 18 minutes</small></div><span className="action-owner">Operations<b>Due 10:45</b></span><ChevronRight /></button>
              <button onClick={() => showNotice('Clinical review workflow opened')}><span className="action-severity medium">Review</span><div><strong>Approve ACS-04 protocol revision</strong><small>One dose-rule change awaiting medical safety sign-off</small></div><span className="action-owner">Dr. Al-Salem<b>Due 5 Jul</b></span><ChevronRight /></button>
              <button onClick={() => showNotice('Training roster opened')}><span className="action-severity low">Pilot</span><div><strong>Complete crew simulation training</strong><small>44 of 48 assigned paramedics certified for the pilot</small></div><span className="action-owner">Training lead<b>4 remaining</b></span><ChevronRight /></button>
            </div>
          </article>

          <article className="dashboard-card governance-card">
            <div className="card-heading"><div><span className="card-icon teal"><Stethoscope /></span><div><h2>Clinical governance</h2><p>Approved knowledge currently in use</p></div></div><button onClick={() => showNotice('Governance evidence pack opened')}>Evidence pack</button></div>
            <div className="governance-body">
              <div className="ruleset-status"><span><Check /></span><div><small>ACTIVE RULESET</small><strong>Clinical Rules v4.2</strong><p>Approved 18 Jun 2026 · 24/24 devices</p></div><b>Current</b></div>
              <div className="governance-grid">
                <div><small>Medication database</small><strong>2026.06</strong><span>1,842 verified items</span></div>
                <div><small>Approval coverage</small><strong>98%</strong><span>1 change pending</span></div>
                <div><small>Safety owner</small><strong>Dr. Al-Salem</strong><span>Review due 5 Jul</span></div>
                <div><small>Decision logic</small><strong>Deterministic</strong><span>Human approval required</span></div>
              </div>
              <div className="governance-note"><ShieldCheck /><span>Clinical judgment stays with the attending paramedic. No autonomous AI recommendations are active.</span></div>
            </div>
          </article>
        </section>

        <section className="dashboard-card assurance-card">
          <div className="card-heading"><div><span className="card-icon blue"><CheckCircle2 /></span><div><h2>Pilot assurance & delivery readiness</h2><p>Evidence required before controlled deployment to 1–3 EMS units</p></div></div><div className="assurance-score"><span>Overall readiness</span><strong>84%</strong></div></div>
          <div className="assurance-body">
            <AssuranceItem icon={<Tablet />} title="Hardware & field fit" value={76} status="2 decisions open" detail="Scanner module, IP54/drop evidence, battery endurance" tone="amber" />
            <AssuranceItem icon={<Users />} title="People & simulation" value={92} status="44 / 48 trained" detail="Glove-use workflow, alert handling, downtime procedure" tone="teal" />
            <AssuranceItem icon={<ShieldCheck />} title="Security & privacy" value={91} status="Controls evidenced" detail="MFA, encryption, retention, remote wipe, DPIA" tone="blue" />
            <AssuranceItem icon={<Cloud />} title="Integration readiness" value={68} status="FHIR sandbox ready" detail="Patient + Encounter mapped; live ePCR/CAD system TBD" tone="purple" />
          </div>
          <div className="assurance-footer">
            <div><span><MapPin />Saudi data region</span><span><LockKeyhole />96-hour encrypted retention</span><span><Activity />PHI-safe telemetry</span><span><FileClock />Immutable audit events</span></div>
            <button onClick={() => showNotice('Pilot gate checklist opened')}>Open pilot gate checklist<ChevronRight /></button>
          </div>
        </section>
      </div> : <DashboardWorkspace section={section} onOpenField={onOpenField} showNotice={showNotice} />}
      {notice && <div className="dashboard-toast"><CheckCircle2 />{notice}</div>}
    </section>
  </main>;
}

function DashboardWorkspace({ section, onOpenField, showNotice }) {
  const views = {
    fleet: {
      eyebrow:'Device operations · Offline-first assurance',
      title:'Fleet & device assurance',
      description:'Monitor field availability, encrypted sync queues, and evidence against the prototype hardware requirements.',
      icon:<Tablet />, action:'Register device',
      stats:[['24','Registered devices','Across 6 EMS stations'],['18','Online & synced','75% of fleet'],['4','Offline-ready','31 encrypted events queued'],['2','Need attention','Battery or sync threshold']],
      tableTitle:'Device inventory & synchronization', tableDetail:'Live operational state with no patient data exposed',
      columns:['Device / unit','Hardware profile','Connectivity','Battery','Last sync'],
      rows:[
        ['ResQTab 03 · EMS-03','Sony evaluation unit','Online','87%','Now'],
        ['ResQTab 07 · EMS-07','Sony evaluation unit','Offline-ready','64%','8 min ago'],
        ['ResQTab 12 · EMS-12','Rugged fallback','Online','92%','1 min ago'],
        ['ResQTab 09 · EMS-09','Sony evaluation unit','Action needed','41%','18 min ago'],
        ['ResQTab 04 · EMS-04','Rugged fallback','Online','78%','2 min ago']
      ],
      checkTitle:'Hardware compliance evidence',
      checks:[['2D barcode response <2 sec','Verified','done'],['72–96 hour encrypted offline operation','Verified','done'],['Battery endurance: full EMS shift','Bench test due','progress'],['IP54 and 1.2 m drop evidence','Supplier evidence needed','warning'],['Scanner SDK and Android security support','Under evaluation','progress']],
      decision:'Device selection remains gated: Sony is preferred, but ruggedization, scanner-module availability, battery, and SDK evidence must pass before procurement.',
      guardrail:'Remote wipe and device retirement procedures are required before any live patient data is enabled.'
    },
    cases: {
      eyebrow:'Case operations · Minimum necessary access',
      title:'Case operations',
      description:'Supervise active EMS cases, intervention documentation, and synchronization without exposing patient details in analytics.',
      icon:<HeartPulse />, action:'Export case summary',
      stats:[['7','Active cases','Across 6 field units'],['47','Cases today','39 closed · 1 escalated'],['96%','Documentation complete','Target ≥ 95%'],['3','Awaiting sync','Preserved on encrypted devices']],
      tableTitle:'Active and recently closed cases', tableDetail:'Role-restricted clinical registry',
      columns:['Case','Chief complaint','Unit','Status','Record state'],
      rows:[
        ['RQ-20847 · Khalid A.','Chest pain','EMS-03','Active · 12m','Synced'],
        ['RQ-20846 · Patient S.M.','Shortness of breath','EMS-07','Active · 19m','Queued offline'],
        ['RQ-20845 · Patient F.K.','Trauma','EMS-12','Closed · 10:18','Complete'],
        ['RQ-20844 · Restricted','Anaphylaxis','EMS-04','Closed · 09:52','Supervisor review'],
        ['RQ-20843 · Restricted','Seizure','EMS-09','Closed · 09:31','Queued offline']
      ],
      checkTitle:'Documentation quality',
      checks:[['Patient identifier captured','100%','done'],['Medication dose, route, and time','98%','done'],['Vitals and clinical observations','91%','progress'],['Alert acknowledgements signed','100%','done'],['Cases beyond sync threshold','0','done']],
      decision:'One closed case has a documented clinical override and is routed to a supervisor; the attending paramedic’s decision remains preserved in the audit record.',
      guardrail:'Case access follows role and unit assignment. Dashboard analytics remain PHI-minimized by default.'
    },
    safety: {
      eyebrow:'Clinical assurance · Human-in-the-loop review',
      title:'Clinical safety review',
      description:'Review deterministic rule outcomes, alert acknowledgements, overrides, and medication-risk trends.',
      icon:<ShieldCheck />, action:'Open review queue',
      stats:[['1,284','Medication scans','Today across all units'],['12','Risks intercepted','0.93% alert rate'],['3','Critical alerts','All administration prevented'],['1','Override recorded','Awaiting final review']],
      tableTitle:'Safety event review queue', tableDetail:'Every outcome is linked to its active ruleset',
      columns:['Event','Rule category','Severity','Outcome','Reviewer'],
      rows:[
        ['ALG-184','Allergy · Aspirin','Critical','Prevented','Dr. Al-Salem'],
        ['DOS-077','Dose outside range','High','Dose corrected','Nurse H. Zayed'],
        ['ROU-029','Route mismatch','Medium','Corrected','Auto-reviewed'],
        ['TIM-113','Repeat interval','Medium','Administration delayed','Auto-reviewed'],
        ['OVR-012','Contraindication','High','Override documented','Review due']
      ],
      checkTitle:'Safety review coverage',
      checks:[['Critical alerts reviewed','3 / 3','done'],['Overrides with clinical rationale','1 / 1','done'],['Rule evaluation available offline','24 / 24 devices','done'],['Adverse incident linkage','No open incidents','done'],['Monthly safety-board pack','Due 7 Jul','progress']],
      decision:'All live logic is deterministic and clinician approved. Autonomous AI clinical recommendations are not enabled in the pilot.',
      guardrail:'Alert rates are monitored for fatigue, but warning thresholds cannot be changed without medical safety approval.'
    },
    protocols: {
      eyebrow:'Clinical governance · Versioned knowledge',
      title:'Protocols & rulesets',
      description:'Control approval, publishing, rollback, and device distribution of medication rules and EMS protocols.',
      icon:<FileClock />, action:'Propose revision',
      stats:[['v4.2','Active ruleset','Published 18 Jun 2026'],['24/24','Devices current','Last distribution 10:21'],['98%','Approval coverage','1 change pending'],['1,842','Medication items','Database 2026.06']],
      tableTitle:'Governed clinical library', tableDetail:'Only approved versions can reach field devices',
      columns:['Protocol','Version','Governance state','Effective date','Owner'],
      rows:[
        ['Acute Coronary Syndrome · ACS-04','v4.2','Active','18 Jun 2026','Dr. Al-Salem'],
        ['Anaphylaxis · ANA-02','v2.8','Active','02 Jun 2026','Dr. N. Faris'],
        ['Adult Cardiac Arrest · CPR-06','v6.1','Active','14 May 2026','Clinical board'],
        ['Trauma Triage · TRA-05','v3.6','Review due','05 Jul 2026','Dr. R. Aziz'],
        ['Seizure · SEI-03','v3.1 draft','Awaiting approval','Not scheduled','Dr. N. Faris']
      ],
      checkTitle:'Change-control lifecycle',
      checks:[['Source and clinical rationale attached','Required','done'],['Independent clinician review','Required','done'],['Simulation regression test','24 / 25 passed','progress'],['Named approver and effective date','Pending for 1 draft','warning'],['Rollback package retained','Verified','done']],
      decision:'Active cases retain the ruleset loaded when the case began; only new cases receive a newly approved version after synchronization.',
      guardrail:'Medication database licensing and client-provided source validation remain required before production use.'
    },
    pilot: {
      eyebrow:'Controlled deployment · Evidence-based gates',
      title:'Pilot readiness',
      description:'Track the evidence and owner decisions required before deployment to the first 1–3 EMS units.',
      icon:<CheckCircle2 />, action:'Download gate pack',
      stats:[['84%','Overall readiness','Target ≥ 90% to launch'],['44/48','Crew trained','4 simulation sessions due'],['91%','Security controls','DPIA review outstanding'],['68%','Integration readiness','FHIR sandbox operational']],
      tableTitle:'Pilot gate register', tableDetail:'Go-live requires clinical, technical, and operational acceptance',
      columns:['Workstream','Readiness','Gate state','Next evidence','Owner'],
      rows:[
        ['Hardware & field fit','76%','At risk','IP54/drop + battery report','Device lead'],
        ['People & simulation','92%','On track','4 crew assessments','Training lead'],
        ['Clinical governance','98%','On track','ACS-04 sign-off','Dr. Al-Salem'],
        ['Security & privacy','91%','On track','Approve DPIA','Security owner'],
        ['FHIR / ePCR readiness','68%','Dependency','Name target ePCR/CAD','Integration lead']
      ],
      checkTitle:'Pilot exit criteria',
      checks:[['Zero unresolved critical safety defects','Met','done'],['Offline recovery and sync test','Met','done'],['Clinical rules formally approved','1 item open','progress'],['Downtime and lost-device drill','Scheduled 6 Jul','progress'],['Support and incident rota accepted','Owner needed','warning']],
      decision:'The recommended launch decision is conditional: complete hardware evidence, remaining training, and client identification of the target ePCR/CAD system.',
      guardrail:'Simulation and controlled pilot use do not constitute SFDA approval or production medical-device certification.'
    },
    audit: {
      eyebrow:'Accountability · Immutable-style event history',
      title:'Audit trail',
      description:'Trace clinical, administrative, authentication, ruleset, device, and synchronization events.',
      icon:<Activity />, action:'Export signed log',
      stats:[['18,420','Events today','All sources'],['100%','Actor attribution','User or device identity'],['0','Integrity failures','Payload hashes verified'],['365 d','Audit retention','Policy proposal']],
      tableTitle:'Recent high-value events', tableDetail:'Times shown in Arabia Standard Time',
      columns:['Time / event','Actor','Object','Result','Integrity'],
      rows:[
        ['10:29:14 · alert_acknowledged','A. Rahman · EMS-03','ALG-184','Recorded','Hash verified'],
        ['10:28:51 · intervention_cancelled','A. Rahman · EMS-03','Aspirin 300 mg','Safety stop','Hash verified'],
        ['10:21:08 · ruleset_distributed','System service','Clinical Rules v4.2','24 devices','Hash verified'],
        ['10:16:42 · sync_completed','ResQTab 07','14 queued events','Accepted','Hash verified'],
        ['09:58:20 · admin_login','Faisal Al-Rashid','Operations dashboard','MFA success','Hash verified']
      ],
      checkTitle:'Audit control coverage',
      checks:[['Clinical scan and alert events','Captured','done'],['Rule changes and approvals','Captured','done'],['Admin and authentication events','Captured','done'],['Device, sync, and security events','Captured','done'],['SIEM export connector','Pilot design ready','progress']],
      decision:'Audit records preserve actor, action, object, result, timestamp, ruleset version, and payload integrity metadata.',
      guardrail:'Support logs, crash telemetry, notifications, and analytics must never contain patient-identifiable data.'
    },
    admin: {
      eyebrow:'Administration · Least privilege',
      title:'Access & deployment administration',
      description:'Manage role-based access, administrative MFA, deployment boundaries, and integration configuration.',
      icon:<Settings />, action:'Invite administrator',
      stats:[['68','Active users','Across 6 stations'],['100%','Admin MFA','8 of 8 enforced'],['5','Defined roles','Least-privilege scopes'],['Saudi','Primary region','MOD/on-prem ready']],
      tableTitle:'Role and access model', tableDetail:'Access is reviewed by role, station, and operational need',
      columns:['Role','Members','Primary scope','MFA','Review state'],
      rows:[
        ['Paramedic','48','Assigned cases and field protocols','Device policy','Current'],
        ['Supervisor','8','Unit cases and override review','Required','Current'],
        ['Clinical reviewer','4','Rules, alerts, safety reports','Required','Current'],
        ['Operations admin','6','Users, fleet, reporting','Required','Current'],
        ['Support engineer','2','PHI-restricted diagnostics','Required','Review due']
      ],
      checkTitle:'Deployment controls',
      checks:[['Saudi-hosted patient data and backups','Configured','done'],['Cross-border support disabled by default','Configured','done'],['Session timeout and account lockout','Enforced','done'],['Remote wipe through MDM','Pilot devices enrolled','done'],['Named production hosting provider','Client decision needed','warning']],
      decision:'Support access is time-bound, approved, logged, and restricted from patient content unless a separately authorized incident requires it.',
      guardrail:'Source-code ownership, design-file ownership, support warranty, and final IP terms remain contractual decisions outside application RBAC.'
    }
  };
  const view = views[section] || views.fleet;

  return <div className="dashboard-content workspace-content">
    <div className="workspace-heading">
      <div><span className="dashboard-kicker">{view.eyebrow}</span><h1>{view.title}</h1><p>{view.description}</p></div>
      <div className="dashboard-heading-actions">
        <button className="period-picker" onClick={() => showNotice(`${view.title} filters opened`)}><Search />Filter view<ChevronDown /></button>
        <button className="open-field" onClick={() => showNotice(`${view.action} workflow opened`)}>{view.icon}{view.action}</button>
        <button className="workspace-field-button" onClick={onOpenField}><Tablet />Field app</button>
      </div>
    </div>

    <section className="workspace-stats">
      {view.stats.map(([value,label,detail], index) => <article key={label}><span className={`workspace-stat-icon tone-${index}`}>{index === 0 ? view.icon : index === 1 ? <CheckCircle2 /> : index === 2 ? <ShieldCheck /> : <CircleAlert />}</span><div><strong>{value}</strong><span>{label}</span><small>{detail}</small></div></article>)}
    </section>

    <section className="workspace-grid">
      <article className="dashboard-card workspace-table-card">
        <div className="card-heading"><div><span className="card-icon navy">{view.icon}</span><div><h2>{view.tableTitle}</h2><p>{view.tableDetail}</p></div></div><button onClick={() => showNotice(`${view.tableTitle} refreshed`)}>Refresh data</button></div>
        <div className="workspace-table-scroll">
          <div className="workspace-table-row workspace-table-head" style={{'--workspace-columns':view.columns.length}}>{view.columns.map(column => <span key={column}>{column}</span>)}</div>
          {view.rows.map((row,index) => <button className="workspace-table-row" style={{'--workspace-columns':view.columns.length}} key={row[0]} onClick={() => showNotice(`${row[0]} details opened`)}>{row.map((cell,cellIndex) => <span key={`${cell}-${cellIndex}`} className={cellIndex === 0 ? 'workspace-primary-cell' : ''}>{cell}{cellIndex === 0 && <small>View evidence and history</small>}</span>)}<ChevronRight /></button>)}
        </div>
      </article>

      <aside className="workspace-side">
        <article className="dashboard-card workspace-check-card">
          <div className="card-heading"><div><span className="card-icon teal"><CheckCircle2 /></span><div><h2>{view.checkTitle}</h2><p>Current evidence and exceptions</p></div></div></div>
          <div className="workspace-checks">{view.checks.map(([label,status,tone]) => <div key={label}><span className={tone}>{tone === 'done' ? <Check /> : tone === 'warning' ? <AlertTriangle /> : <Clock3 />}</span><div><strong>{label}</strong><small>{status}</small></div></div>)}</div>
        </article>
        <article className="workspace-decision"><span><Stethoscope /></span><div><small>DECISION CONTEXT</small><p>{view.decision}</p></div></article>
      </aside>
    </section>

    <section className="workspace-guardrail"><ShieldCheck /><div><strong>Governance guardrail</strong><span>{view.guardrail}</span></div><button onClick={() => showNotice('Related policy evidence opened')}>View policy<ChevronRight /></button></section>
  </div>;
}

function DashboardMetric({ icon, label, value, detail, change, tone }) {
  return <article className="dashboard-metric"><span className={`metric-symbol ${tone}`}>{icon}</span><div className="metric-copy"><span>{label}</span><strong>{value}</strong><small>{detail}</small></div><b className={tone === 'coral' ? 'metric-change coral' : 'metric-change'}>{change}</b></article>;
}

function AssuranceItem({ icon, title, value, status, detail, tone }) {
  return <div className="assurance-item"><span className={`assurance-icon ${tone}`}>{icon}</span><div><div className="assurance-label"><strong>{title}</strong><b>{value}%</b></div><div className="assurance-track"><i style={{width:`${value}%`}} /></div><span>{status}</span><small>{detail}</small></div></div>;
}

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function submit(e) {
    e.preventDefault();
    if (username === 'admin' && password === 'Toriabra') onLogin();
    else setError('Username or password is incorrect.');
  }

  return (
    <main className="stage login-stage">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <div className="login-shell">
        <section className="login-story">
          <Brand large />
          <div className="story-content">
            <div className="eyebrow"><ShieldCheck size={15} /> EMS clinical safety</div>
            <h1>Every scan.<br />A safer decision.</h1>
            <p>Rapid medication verification and clinical guidance, designed for emergency care—even when the network is not.</p>
            <div className="story-stats">
              <div><strong>&lt;2 sec</strong><span>Scan response</span></div>
              <div><strong>96 hrs</strong><span>Offline ready</span></div>
              <div><strong>100%</strong><span>Audit trail</span></div>
            </div>
          </div>
          <small>Advanced proof-of-concept · Simulation use only</small>
        </section>
        <section className="login-card">
          <div className="mobile-brand"><Brand /></div>
          <div className="login-icon"><LockKeyhole size={24} /></div>
          <h2>Welcome back</h2>
          <p>Sign in to access your assigned EMS unit.</p>
          <form onSubmit={submit}>
            <label>Username<input autoFocus value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter username" /></label>
            <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" /></label>
            {error && <div className="login-error"><AlertTriangle size={15} />{error}</div>}
            <button className="primary login-submit" type="submit">Sign in securely <ChevronRight size={18} /></button>
          </form>
          <div className="demo-credentials">Prototype access: <button type="button" onClick={() => {setUsername('admin'); setPassword('Toriabra');}}>admin / Toriabra</button></div>
          <div className="login-security"><ShieldCheck size={16} /> Protected clinical environment</div>
        </section>
      </div>
    </main>
  );
}

function Brand({ large = false }) {
  return <div className={large ? 'brand brand-large' : 'brand'}><div className="brand-mark"><Activity /></div><div><strong>ResQ<span>Scan</span></strong><small>Clinical Safety System</small></div></div>;
}

function StatusBar({ now, offline }) {
  return <div className="status-bar">
    <span>{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
    <div><Bluetooth size={12} />{offline ? <Signal size={13} className="muted" /> : <Wifi size={13} />}<BatteryFull size={16} /><span>87%</span></div>
  </div>;
}

function AppHeader({ patient, screen, onDashboard, onMenu }) {
  const titles = { home: 'Field Console', patient: 'Patient identification', medication: 'Medication scan', alert: 'Safety alert', protocols: 'Clinical protocols', records: 'Case record', more: 'Settings & account' };
  return <header className="app-header">
    <Brand />
    <div className="header-title">{titles[screen]}</div>
    <div className="header-actions">
      <button className="dashboard-tab" onClick={onDashboard} aria-label="Open operations dashboard"><LayoutDashboard size={15} /><span>Dashboard</span></button>
      {patient && <div className="patient-chip"><span>{patient.initials}</span>{patient.name.split(' ')[0]}</div>}
      <button className="icon-button" onClick={onMenu} aria-label="Menu"><Menu size={21} /></button>
    </div>
  </header>;
}

function HomeScreen({ navigate, patient, setPatient, patientEntryMode, setPatientEntryMode, caseOpen, setCaseOpen, records, offline, notify }) {
  const active = patient || PATIENTS[0];
  return <div className="home-screen">
    <div className="unit-strip">
      <div><span className="unit-icon"><Zap size={17} /></span><div><strong>Unit EMS-03</strong><small>Prince Sultan Medical Response</small></div></div>
      <span className={offline ? 'sync-badge offline' : 'sync-badge'}>{offline ? <Signal size={13} /> : <Check size={13} />}{offline ? 'Offline · 4 queued' : 'Synced just now'}</span>
    </div>
    {!caseOpen ? (
      <section className="hero-panel">
        <div className="hero-copy">
          <span className="section-kicker">Ready for response</span>
          <h2>Start a new<br />patient case</h2>
          <p>Identify the patient, verify medications, and document interventions in one continuous workflow.</p>
          <button className="primary hero-action" onClick={() => {setPatientEntryMode('scan'); setCaseOpen(true); navigate('patient');}}><ScanLine size={22} /> Scan patient ID</button>
          <button className="text-button" onClick={() => {setPatientEntryMode('manual'); setCaseOpen(true); navigate('patient');}}>Enter details manually <ChevronRight size={16} /></button>
        </div>
        <div className="hero-visual"><div className="scanner-ring"><QrCode size={64} /><span className="scan-beam" /></div></div>
      </section>
    ) : (
      <section className="active-case">
        <div className="active-case-title">
          <div><span className="pulse-dot" /><div><small>ACTIVE CASE · 08:42 ELAPSED</small><h2>{active.name}</h2></div></div>
          <span className="risk-badge">{active.risk} priority</span>
        </div>
        <div className="case-grid">
          <div><small>Chief complaint</small><strong>{active.complaint}</strong></div>
          <div><small>Patient ID</small><strong>{active.id}</strong></div>
          <div><small>Allergies</small><strong className={active.allergy !== 'None recorded' ? 'danger-text' : ''}>{active.allergy}</strong></div>
          <div><small>Recorded events</small><strong>{records.length}</strong></div>
        </div>
        <div className="case-actions">
          <button className="primary" onClick={() => navigate('medication')}><ScanLine size={20} /> Scan medication</button>
          <button className="secondary" onClick={() => navigate('records')}><FileClock size={19} /> View record</button>
          <button className="secondary" onClick={() => navigate('protocols')}><Stethoscope size={19} /> Protocols</button>
          <button className="text-button close-case" onClick={() => {setCaseOpen(false); setPatient(null); notify('Case saved to device');}}>Close case</button>
        </div>
      </section>
    )}
    <section className="quick-section">
      <div className="section-heading"><div><h3>Field overview</h3><p>Today · 2 July 2026</p></div><button><Bell size={17} /><span>2</span></button></div>
      <div className="metric-grid">
        <Metric icon={<HeartPulse />} value="7" label="Cases completed" accent="teal" />
        <Metric icon={<ScanLine />} value="24" label="Medications scanned" accent="blue" />
        <Metric icon={<ShieldCheck />} value="3" label="Alerts prevented" accent="amber" />
        <Metric icon={<Clock3 />} value="01:42" label="Average response" accent="purple" />
      </div>
    </section>
  </div>;
}

function Metric({ icon, value, label, accent }) {
  return <div className="metric-card"><span className={`metric-icon ${accent}`}>{icon}</span><div><strong>{value}</strong><small>{label}</small></div></div>;
}

function PatientScreen({ setPatient, patientEntryMode, setPatientEntryMode, navigate, setCaseOpen }) {
  const [mode, setMode] = useState(patientEntryMode);
  const changeMode = (nextMode) => {
    setMode(nextMode);
    setPatientEntryMode(nextMode);
  };
  return <div className="flow-screen">
    <FlowProgress current={1} />
    <div className="flow-heading"><span className="section-kicker">Step 1 of 3</span><h2>Identify patient</h2><p>Scan the wristband or select a simulated patient record.</p></div>
    <div className="segmented"><button className={mode === 'scan' ? 'active' : ''} onClick={() => changeMode('scan')}><QrCode size={17} /> Scan ID</button><button className={mode === 'manual' ? 'active' : ''} onClick={() => changeMode('manual')}><UserRound size={17} /> Manual</button></div>
    {mode === 'scan' && <button className="scan-zone" onClick={() => { setPatient(PATIENTS[0]); setCaseOpen(true); navigate('medication'); }}>
      <div className="corners"><QrCode size={72} /><span className="scan-beam" /></div>
      <strong>Tap to simulate patient scan</strong><small>Align barcode within frame</small>
    </button>}
    {mode === 'manual' && <div className="selection-list">
      {PATIENTS.map((p) => <button key={p.id} onClick={() => { setPatient(p); setCaseOpen(true); navigate('medication'); }}><span className="avatar">{p.initials}</span><div><strong>{p.name}</strong><small>{p.id} · {p.age} yrs · {p.sex}</small></div><ChevronRight /></button>)}
    </div>}
    <div className="safety-note"><ShieldCheck size={18} /><div><strong>Privacy protected</strong><span>Patient data is encrypted on this device and retained for a maximum of 96 hours offline.</span></div></div>
  </div>;
}

function MedicationScreen({ patient, setMedication, navigate }) {
  const [showList, setShowList] = useState(false);
  if (!patient) return <EmptyPatient navigate={navigate} />;
  return <div className="flow-screen">
    <FlowProgress current={2} />
    <div className="patient-summary"><span className="avatar">{patient.initials}</span><div><small>CURRENT PATIENT</small><strong>{patient.name}</strong><span>{patient.age} yrs · {patient.sex} · Blood {patient.blood}</span></div><div className={patient.allergy !== 'None recorded' ? 'allergy-flag' : 'allergy-flag safe'}><AlertTriangle size={16} />{patient.allergy}</div></div>
    <div className="flow-heading centered"><span className="section-kicker">Step 2 of 3</span><h2>Scan medication</h2><p>Verify the medication before administration.</p></div>
    {!showList ? <button className="med-scan-zone" onClick={() => {setMedication(MEDICATIONS[0]); navigate('alert');}}>
      <div className="barcode"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><span className="horizontal-beam" />
      <strong>Tap to scan sample medication</strong><small>Scanner ready · Continuous mode</small>
    </button> : <div className="med-list">{MEDICATIONS.map((m) => <button key={m.id} onClick={() => {setMedication(m); navigate('alert');}}><span style={{background:m.color}}><Pill /></span><div><strong>{m.name}</strong><small>{m.detail}</small></div><ChevronRight /></button>)}</div>}
    <button className="text-button manual-med" onClick={() => setShowList(!showList)}>{showList ? 'Return to scanner' : 'Select from medication list'} <ChevronRight size={16} /></button>
  </div>;
}

function AlertScreen({ patient, medication, navigate, records, setRecords, notify }) {
  const med = medication || MEDICATIONS[0];
  const isDanger = patient?.allergy === med.name;
  const [ack, setAck] = useState(false);
  if (!patient) return <EmptyPatient navigate={navigate} />;
  return <div className={`alert-screen ${isDanger ? 'critical' : 'clear'}`}>
    <FlowProgress current={3} />
    <div className="alert-banner">
      <span className="alert-icon">{isDanger ? <X size={34} /> : <Check size={34} />}</span>
      <div><span>{isDanger ? 'CRITICAL SAFETY ALERT' : 'VERIFICATION PASSED'}</span><h2>{isDanger ? 'Allergy conflict detected' : 'Safe to administer'}</h2><p>{isDanger ? `${patient.name} has a documented allergy to ${med.name}. Do not administer.` : 'No known conflicts were found in the active ruleset.'}</p></div>
    </div>
    <div className="verification-card">
      <div className="med-identity"><span style={{background:med.color}}><Pill size={25} /></span><div><small>SCANNED MEDICATION</small><h3>{med.name}</h3><p>{med.detail}</p></div><span className="verified-chip"><QrCode size={14} />Verified</span></div>
      <div className="check-list">
        <CheckRow label="Patient match" value={patient.name} ok />
        <CheckRow label="Allergy check" value={isDanger ? `Conflict: ${patient.allergy}` : 'No conflict'} ok={!isDanger} />
        <CheckRow label="Dose range" value="Within approved adult range" ok />
        <CheckRow label="Route" value={med.route} ok />
        <CheckRow label="Protocol" value="ACS-04 · Ruleset v4.2" ok />
      </div>
    </div>
    {isDanger ? <>
      <label className="acknowledge"><input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} /><span><strong>I have reviewed this alert</strong><small>Clinical judgment remains with the attending paramedic.</small></span></label>
      <div className="alert-actions"><button className="danger-button" onClick={() => navigate('medication')}><X size={19} /> Cancel medication</button><button disabled={!ack} className="override-button" onClick={() => {setRecords([...records, {type:'Alert override', title:med.name, time:'10:28', detail:'Allergy warning acknowledged'}]); notify('Override documented'); navigate('records');}}>Override & document</button></div>
    </> : <button className="primary full-action" onClick={() => {setRecords([...records, {type:'Medication', title:med.name, time:'10:28', detail:med.detail}]); notify('Intervention documented'); navigate('records');}}><CheckCircle2 size={20} /> Confirm administration</button>}
  </div>;
}

function CheckRow({ label, value, ok }) {
  return <div className={ok ? 'check-row' : 'check-row failed'}><span>{ok ? <Check size={16} /> : <X size={16} />}</span><div><small>{label}</small><strong>{value}</strong></div></div>;
}

function ProtocolsScreen({ notify }) {
  return <div className="list-screen">
    <div className="list-intro"><span className="section-kicker">Offline clinical library</span><h2>Approved protocols</h2><p>Current rulesets are available on this device.</p></div>
    <div className="protocol-list">{PROTOCOLS.map((p, i) => <button key={p.code} onClick={() => notify(`${p.name} opened in simulation mode`)}><span className="protocol-number">0{i + 1}</span><div><h3>{p.name}</h3><p>{p.code} · {p.version} · Approved 18 Jun 2026</p><span><CheckCircle2 size={14} /> Available offline</span></div><ChevronRight /></button>)}</div>
    <div className="ruleset-note"><ShieldCheck size={19} /><div><strong>Ruleset v4.2 is active</strong><span>Clinically approved · Last synced today at 10:21</span></div></div>
  </div>;
}

function RecordsScreen({ patient, records, navigate }) {
  if (!patient) return <EmptyPatient navigate={navigate} />;
  const base = [{type:'Case opened', title:'Patient identified', time:'10:19', detail:`${patient.id} · ${patient.complaint}`}, ...records];
  return <div className="list-screen records-screen">
    <div className="record-header"><div><span className="section-kicker">ACTIVE CASE</span><h2>{patient.name}</h2><p>{patient.id} · Unit EMS-03</p></div><span className="record-status"><span />Recording</span></div>
    <div className="timeline">{base.map((r, i) => <div className="timeline-item" key={`${r.time}-${i}`}><div className="timeline-rail"><span>{r.type === 'Medication' ? <Pill size={15} /> : r.type.includes('Alert') ? <AlertTriangle size={15} /> : <UserRound size={15} />}</span></div><div className="timeline-card"><div><small>{r.type}</small><time>{r.time}</time></div><h3>{r.title}</h3><p>{r.detail}</p></div></div>)}</div>
    <button className="primary full-action" onClick={() => navigate('medication')}><ScanLine size={19} /> Add medication</button>
  </div>;
}

function MoreScreen({ logout, offline }) {
  const items = [
    { icon:<UserRound />, title:'Account', text:'Admin · Field administrator' },
    { icon:<Activity />, title:'Device health', text:'Sony prototype · Battery 87%' },
    { icon:<Wifi />, title:'Sync & connectivity', text:offline ? 'Offline · 4 events queued' : 'Online · All events synchronized' },
    { icon:<ShieldCheck />, title:'Security', text:'Encrypted storage · Session protected' }
  ];
  return <div className="list-screen more-screen"><div className="list-intro"><span className="section-kicker">DEVICE & SESSION</span><h2>Field settings</h2><p>Prototype controls and device status.</p></div><div className="settings-list">{items.map(i => <div key={i.title}><span>{i.icon}</span><div><strong>{i.title}</strong><small>{i.text}</small></div><ChevronRight size={18} /></div>)}</div><button className="logout-button" onClick={logout}>Sign out of ResQScan</button><p className="simulation-note">Prototype build 1.0.0 · For simulation only<br />Not approved for clinical use</p></div>;
}

function FlowProgress({ current }) {
  return <div className="flow-progress">{[1,2,3].map((n) => <React.Fragment key={n}><span className={n <= current ? 'done' : ''}>{n < current ? <Check size={13} /> : n}</span>{n < 3 && <i className={n < current ? 'done' : ''} />}</React.Fragment>)}</div>;
}

function EmptyPatient({ navigate }) {
  return <div className="empty-state"><UserRound size={46} /><h2>No patient selected</h2><p>Identify a patient to continue the clinical workflow.</p><button className="primary" onClick={() => navigate('patient')}>Identify patient</button></div>;
}

function AndroidNav({ onBack, onHome, onOverview }) {
  return <nav className="android-nav"><button onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button><button onClick={onHome} aria-label="Home"><Home size={20} /></button><button onClick={onOverview} aria-label="Overview"><LayoutGrid size={18} /></button></nav>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
