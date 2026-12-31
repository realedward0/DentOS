import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, ChevronDown,
  ChevronLeft, ChevronRight, CircleHelp, ClipboardList, Clock3, Command,
  CreditCard, LayoutDashboard, MessageCircle, MoreHorizontal, Plus, Search,
  Settings2, ShieldCheck, Sparkles, Users, Wallet, ScanFace, Stethoscope
} from "lucide-react";

const appointments = [
  { time: "09:00", name: "Olivia Rhye", treatment: "Composite restoration · 16", doctor: "Dr. James", status: "In progress", tone: "blue", initials: "OR" },
  { time: "09:45", name: "Phoenix Baker", treatment: "Initial examination", doctor: "Dr. Sarah", status: "Checked in", tone: "green", initials: "PB" },
  { time: "10:30", name: "Lana Steiner", treatment: "Root canal treatment · 26", doctor: "Dr. James", status: "Confirmed", tone: "purple", initials: "LS" },
  { time: "11:15", name: "Demi Wilkinson", treatment: "Professional cleaning", doctor: "Dr. Sarah", status: "Confirmed", tone: "amber", initials: "DW" }
];

const activity = [
  { title: "Treatment plan approved", detail: "Olivia Rhye · Dr. James", time: "8 min ago", icon: ClipboardList },
  { title: "New patient registered", detail: "Noah Williams", time: "24 min ago", icon: Users },
  { title: "Payment received", detail: "Invoice #INV-2048 · $240.00", time: "41 min ago", icon: Wallet }
];

function Metric({ label, value, change, note, icon: Icon, positive = true }: {
  label: string; value: string; change: string; note: string; icon: typeof Users; positive?: boolean;
}) {
  return <section className="metric-card">
    <div className="metric-top"><span>{label}</span><span className="metric-icon"><Icon size={18}/></span></div>
    <div className="metric-value">{value}</div>
    <div className="metric-foot"><span className={positive ? "trend up" : "trend down"}>{positive ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>} {change}</span><span>{note}</span></div>
  </section>;
}

export default function Dashboard() {
  return <main className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Stethoscope size={21}/></div><div><strong>DentOS</strong><small>CLINIC WORKSPACE</small></div></div>
      <div className="workspace-switch"><div className="clinic-avatar">N</div><div className="workspace-copy"><strong>Northstar Dental</strong><span>Professional plan</span></div><ChevronDown size={16}/></div>
      <div className="nav-label">WORKSPACE</div>
      <nav className="nav-list">
        <a className="nav-item active"><LayoutDashboard size={18}/> Overview</a>
        <a className="nav-item"><Users size={18}/> Patients <span className="nav-count">1,284</span></a>
        <a className="nav-item"><CalendarDays size={18}/> Appointments</a>
        <a className="nav-item"><ScanFace size={18}/> 3D Dental Studio <span className="new-tag">NEW</span></a>
        <a className="nav-item"><ClipboardList size={18}/> Treatment plans</a>
        <a className="nav-item"><CreditCard size={18}/> Billing & invoices</a>
        <a className="nav-item"><MessageCircle size={18}/> Communications <span className="unread-dot"/></a>
      </nav>
      <div className="nav-label management-label">MANAGEMENT</div>
      <nav className="nav-list">
        <a className="nav-item"><Activity size={18}/> Analytics</a>
        <a className="nav-item"><ShieldCheck size={18}/> Insurance & claims</a>
        <a className="nav-item"><Settings2 size={18}/> Settings</a>
      </nav>
      <div className="sidebar-bottom">
        <div className="help-card"><div className="help-icon"><Sparkles size={17}/></div><strong>Meet your AI assistant</strong><p>Get help with your daily clinic operations.</p><button>Explore assistant <span>↗</span></button></div>
        <div className="profile"><div className="profile-avatar">ED</div><div><strong>Edward Davis</strong><span>Clinic administrator</span></div><MoreHorizontal size={19}/></div>
      </div>
    </aside>
    <section className="main-panel">
      <header className="topbar"><div className="breadcrumbs">Workspace <span>/</span> <strong>Overview</strong></div><div className="top-actions"><div className="search-box"><Search size={16}/><span>Search anything...</span><kbd>⌘ K</kbd></div><button className="icon-button" aria-label="Help"><CircleHelp size={18}/></button><button className="icon-button notification" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-avatar">ED</div></div></header>
      <div className="page-content">
        <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> TUESDAY, DECEMBER 31, 2026</div><h1>Good morning, Edward <span>✳</span></h1><p>Here’s what’s happening at your clinic today.</p></div><button className="primary-button"><Plus size={17}/> New appointment</button></div>
        <div className="metrics-grid">
          <Metric label="Total patients" value="1,284" change="12.8%" note="vs. last month" icon={Users}/>
          <Metric label="Appointments today" value="24" change="8.2%" note="vs. last week" icon={CalendarDays}/>
          <Metric label="Revenue this month" value="$18,420" change="14.6%" note="vs. last month" icon={Wallet}/>
          <Metric label="Treatment acceptance" value="86.4%" change="3.1%" note="vs. last month" icon={Activity}/>
        </div>
        <div className="content-grid">
          <section className="panel appointments-panel">
            <div className="panel-heading"><div><h2>Today’s appointments</h2><p>You have <strong>24 appointments</strong> scheduled today.</p></div><button className="subtle-button">View calendar <ChevronRight size={15}/></button></div>
            <div className="date-strip"><button className="date-arrow"><ChevronLeft size={17}/></button><div className="date-current"><strong>Tuesday, December 31</strong><span>Today · 8:00 AM – 6:00 PM</span></div><button className="date-arrow"><ChevronRight size={17}/></button><div className="date-spacer"/><span className="availability"><i/> Clinic open</span></div>
            <div className="appointment-list">{appointments.map((a) => <div className="appointment-row" key={a.name}><div className="appointment-time">{a.time}</div><div className="patient-avatar tone-{a.tone}">{a.initials}</div><div className="appointment-info"><strong>{a.name}</strong><span>{a.treatment}</span></div><div className="appointment-doctor">{a.doctor}</div><span className={"status status-" + a.tone}>{a.status}</span><button className="row-more" aria-label={"More options for " + a.name}><MoreHorizontal size={18}/></button></div>)}</div>
            <div className="panel-footer"><span>Showing 4 of 24 appointments</span><button>See all appointments <ArrowUpRight size={14}/></button></div>
          </section>
          <section className="panel activity-panel"><div className="panel-heading"><div><h2>Recent activity</h2><p>Latest updates across your clinic.</p></div><button className="more-button"><MoreHorizontal size={19}/></button></div><div className="activity-list">{activity.map((a) => <div className="activity-row" key={a.title}><div className="activity-icon"><a.icon size={17}/></div><div className="activity-copy"><strong>{a.title}</strong><span>{a.detail}</span></div><time>{a.time}</time></div>)}</div><div className="activity-bottom"><span className="activity-live"/> All systems operational</div></section>
        </div>
        <div className="bottom-grid">
          <section className="panel insight-panel"><div className="panel-heading"><div><h2>Clinic performance</h2><p>Revenue overview · Last 7 days</p></div><button className="select-button">This week <ChevronDown size={14}/></button></div><div className="chart-summary"><strong>$4,820.00</strong><span className="trend up"><ArrowUpRight size={14}/> 9.2%</span><small>compared to previous week</small></div><div className="chart" aria-label="Revenue trend chart"><div className="chart-y"><span>$2k</span><span>$1k</span><span>$0</span></div><div className="chart-main"><div className="chart-gridline one"/><div className="chart-gridline two"/><div className="chart-gridline three"/><svg viewBox="0 0 640 150" preserveAspectRatio="none" role="img" aria-label="Revenue increased over seven days"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#5576e8" stopOpacity=".22"/><stop offset="100%" stopColor="#5576e8" stopOpacity="0"/></linearGradient></defs><path d="M0 112 C42 100 52 115 96 91 S160 98 192 77 S250 92 288 66 S350 82 384 54 S440 74 480 48 S550 60 640 15 L640 150 L0 150Z" fill="url(#area)"/><path d="M0 112 C42 100 52 115 96 91 S160 98 192 77 S250 92 288 66 S350 82 384 54 S440 74 480 48 S550 60 640 15" fill="none" stroke="#5878e8" strokeWidth="2.8" vectorEffect="non-scaling-stroke" strokeLinecap="round"/></svg><div className="chart-x"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div></div></section>
          <section className="panel license-panel"><div className="panel-heading"><div><h2>Workspace status</h2><p>Subscription and system health.</p></div><span className="status status-green">Active</span></div><div className="license-plan"><div className="license-symbol"><ShieldCheck size={20}/></div><div><strong>Professional plan</strong><span>Annual subscription</span></div></div><div className="license-detail"><span>License renewal</span><strong>January 31, 2027</strong></div><div className="license-progress"><div/></div><div className="license-foot"><span>31 days remaining</span><span>Renewal reminder enabled</span></div><div className="license-divider"/><div className="system-row"><span><i/> Database connection</span><strong>Healthy</strong></div><div className="system-row"><span><i/> Data backups</span><strong>Up to date</strong></div></section>
        </div>
        <footer className="page-footer"><span>© 2026 DentOS Technologies</span><span>HIPAA-aware architecture <b>·</b> Built for better care</span><span>v0.1.0 · <a>System status</a></span></footer>
      </div>
    </section>
  </main>;
}
