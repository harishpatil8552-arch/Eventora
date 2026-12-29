import React, { useMemo, useState } from 'react';
import { Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight, BarChart3, Bell, CalendarDays, Check, ChevronDown, CircleUserRound,
  ClipboardList, Clock3, Compass, LayoutDashboard, LogOut, Menu, Moon, Plus,
  Search, Settings, Sparkles, Sun, TicketCheck, Trophy, Users, UsersRound, X,
  MapPin, Pencil, Trash2, BriefcaseBusiness
} from 'lucide-react';
import { useEvents } from './context/EventContext';
import { formatDate } from './utils/dateUtils';

const categories = [
  { name: 'Technology', icon: '⌘', color: '#F0EAF6' },
  { name: 'Music', icon: '♫', color: '#FFE3DF' },
  { name: 'Sports', icon: '◎', color: '#DDF3EA' },
  { name: 'Cultural', icon: '✦', color: '#FFF0C9' },
  { name: 'Workshops', icon: '▦', color: '#E5E9FF' },
  { name: 'Business', icon: '↗', color: '#FFE9D5' },
];

function Logo({ light = false }) {
  return <Link className={`logo ${light ? 'logo-light' : ''}`} to="/"><span className="logo-mark"><Sparkles size={18} /></span><span>EVENTORA</span></Link>;
}

function PublicNav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="public-nav">
      <Logo />
      <button className="mobile-menu" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <div className={`public-links ${open ? 'open' : ''}`}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/app/discover" onClick={() => setOpen(false)}>Discover Events</Link>
        <Link to="/app/clubs" onClick={() => setOpen(false)}>Clubs</Link>
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <Link className="nav-login" to="/app">Login</Link>
        <Link className="button button-small" to="/app" onClick={() => setOpen(false)}>Get Started</Link>
      </div>
    </nav>
  );
}

function EventCard({ event, compact = false }) {
  const { isRegistered, registrationCount, registerForEvent } = useEvents();
  const navigate = useNavigate();
  const count = registrationCount(event.id);
  const seatsLeft = event.capacity - count;
  const ended = new Date(event.date) < new Date();
  const registered = isRegistered(event.id);
  return (
    <article className={`event-card ${compact ? 'compact' : ''}`}>
      <div className="event-image-wrap">
        <img src={event.image} alt="" />
        <span className="category-pill">{event.category}</span>
      </div>
      <div className="event-card-body">
        <div className="event-meta"><span><CalendarDays size={14} /> {formatDate(event.date)}</span><span><MapPin size={14} /> {event.venue}</span></div>
        <h3>{event.title}</h3>
        {!compact && <p>{event.description}</p>}
        <div className="event-card-footer">
          <span className={ended ? 'status-ended' : registered ? 'status-registered' : seatsLeft === 0 ? 'status-full' : 'status-open'}>
            {ended ? 'Ended' : registered ? 'Registered' : seatsLeft === 0 ? 'Full' : `${seatsLeft} seats left`}
          </span>
          <button className="text-button" onClick={() => navigate(`/events/${event.id}`)}>View Details <ArrowRight size={15} /></button>
        </div>
        {!compact && (
          <button
            className={`button card-register ${registered ? 'button-secondary' : ''}`}
            disabled={ended || (!registered && seatsLeft === 0)}
            onClick={() => registered ? navigate('/app/registrations') : registerForEvent(event.id)}
          >
            {registered ? 'View Registration' : ended ? 'Registration Closed' : seatsLeft === 0 ? 'Event Full' : 'Register Now'}
          </button>
        )}
      </div>
    </article>
  );
}

function Home() {
  const { events } = useEvents();
  return (
    <div className="public-page">
      <PublicNav />
      <header className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span></span> Made for campus life</div>
          <h1>Discover Events.<br /><em>Make Memories.</em><br />Find Your People.</h1>
          <p>Your campus, your community, your experiences. Explore college events and connect with people who share your interests.</p>
          <div className="hero-actions">
            <Link className="button" to="/app/discover">Explore Events <ArrowRight size={18} /></Link>
            <Link className="button button-cream" to="/app">Join Eventora</Link>
          </div>
          <div className="social-proof">
            <div className="avatars"><span>AS</span><span>RM</span><span>JL</span><span>+</span></div>
            <div><strong>2,400+ students</strong><small>Active this semester · demo data</small></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <img src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1000&q=88" alt="Students at a campus event" />
          </div>
          <div className="floating-card floating-date"><CalendarDays size={20} /><div><strong>12+</strong><span>Events this month</span></div></div>
          <div className="floating-card floating-clubs"><UsersRound size={20} /><div><strong>18 clubs</strong><span>Ready to welcome you</span></div></div>
        </div>
      </header>

      <section className="section featured" id="discover">
        <div className="section-heading"><div><span className="section-kicker">What’s happening</span><h2>Featured Events</h2></div><Link className="text-link" to="/app/discover">View all events <ArrowRight size={17} /></Link></div>
        <div className="event-grid">{events.slice(0, 3).map((event) => <EventCard key={event.id} event={event} />)}</div>
      </section>

      <section className="section categories-section">
        <div className="section-heading centered"><div><span className="section-kicker">Find your interest</span><h2>Explore Categories</h2></div></div>
        <div className="category-grid">{categories.map((item) => <Link className="category-card" key={item.name} to="/app/discover" style={{ background: item.color }}><span className="category-icon">{item.icon}</span><strong>{item.name}</strong><ArrowRight size={17} /></Link>)}</div>
      </section>

      <section className="section benefits" id="about">
        <div className="benefit-copy"><span className="section-kicker">Why Eventora?</span><h2>Campus life,<br />made <em>meaningful.</em></h2><p>Everything you need to find your community and make the most of every semester.</p></div>
        <div className="benefit-list">
          {[['Discover activities', 'Find the events that match your interests, schedule and goals.', Compass], ['Easy registration', 'Reserve your place in seconds and manage every detail.', TicketCheck], ['Build community', 'Meet people in clubs and groups across campus.', Users], ['Stay organized', 'Keep upcoming and completed experiences in one place.', ClipboardList]].map(([title, copy, Icon]) =>
            <div className="benefit-item" key={title}><span><Icon size={22} /></span><div><h3>{title}</h3><p>{copy}</p></div></div>
          )}
        </div>
      </section>

      <section className="section clubs-preview">
        <div className="section-heading"><div><span className="section-kicker">Student communities</span><h2>Meet the clubs</h2></div><Link className="text-link" to="/app/clubs">Explore clubs <ArrowRight size={17} /></Link></div>
        <ClubGrid limit={3} />
      </section>

      <section className="cta-section"><div><span className="section-kicker light">Your campus is waiting</span><h2>Make this semester<br />one to remember.</h2></div><Link className="button button-cream" to="/app/discover">Explore Events <ArrowRight size={18} /></Link></section>
      <footer className="footer"><div className="footer-brand"><Logo light /><p>The easiest way to discover, join and remember campus life.</p></div><div><h4>Explore</h4><Link to="/app/discover">Events</Link><Link to="/app/clubs">Clubs</Link><Link to="/app">Dashboard</Link></div><div><h4>Company</h4><a href="#about">About</a><a href="mailto:hello@eventora.demo">Contact</a><span>Privacy</span></div><div><h4>Connect</h4><span>Instagram</span><span>LinkedIn</span><span>Community</span></div><div className="copyright">© 2026 Eventora. Demo student platform.</div></footer>
    </div>
  );
}

function ClubGrid({ limit, listOverride }) {
  const { clubs, clubMemberships, toggleClub } = useEvents();
  const list = listOverride ? listOverride : (limit ? clubs.slice(0, limit) : clubs);
  return <div className="club-grid">{list.map((club) => <article className="club-card" key={club.id}><img src={club.image} alt="" /><div><span className="club-category">{club.category}</span><h3>{club.name}</h3><p>{club.description}</p><div className="club-card-footer"><span><Users size={15} /> {club.members + (clubMemberships.includes(club.id) ? 1 : 0)} members</span><button className={clubMemberships.includes(club.id) ? 'button button-secondary' : 'button'} onClick={() => toggleClub(club.id)}>{clubMemberships.includes(club.id) ? 'Leave' : 'Join club'}</button></div></div></article>)}</div>;
}

const dashboardLinks = [
  { to: '/app', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/app/discover', label: 'Discover Events', icon: Compass },
  { to: '/app/registrations', label: 'My Registrations', icon: TicketCheck },
  { to: '/app/clubs', label: 'Clubs', icon: UsersRound },
  { to: '/app/manage', label: 'Manage Events', icon: ClipboardList },
  { to: '/app/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/app/settings', label: 'Settings', icon: Settings },
];

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { settings } = useEvents();
  return (
    <div className="dashboard-shell">
      {sidebarOpen && <button className="sidebar-backdrop" aria-label="Close sidebar" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <Logo />
        <div className="sidebar-label">Workspace</div>
        <nav>{dashboardLinks.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={() => setSidebarOpen(false)}><Icon size={18} /><span>{label}</span></NavLink>)}</nav>
        <div className="organizer-note"><span className="demo-dot"></span><div><strong>Demo organizer mode</strong><small>Local app data only</small></div></div>
        <Link className="sidebar-back" to="/"><LogOut size={17} /> Back to website</Link>
      </aside>
      <main className="dashboard-main">
        <header className="dashboard-header">
          <button className="mobile-menu dashboard-menu" onClick={() => setSidebarOpen(true)}><Menu /></button>
          <div className="dashboard-search"><Search size={17} /><input aria-label="Search" placeholder="Search events, clubs..." /></div>
          <div className="header-actions"><button className="icon-button" aria-label="Notifications"><Bell size={19} /><span></span></button><button className="profile-button" onClick={() => setProfileOpen(!profileOpen)}><div className="avatar">{settings.name.split(' ').map((word) => word[0]).join('').slice(0, 2)}</div><div><strong>{settings.name}</strong><small>Student</small></div><ChevronDown size={15} /></button>{profileOpen && <div className="profile-menu"><Link to="/app/settings" onClick={() => setProfileOpen(false)}>Profile settings</Link><Link to="/" onClick={() => setProfileOpen(false)}>View public website</Link></div>}</div>
        </header>
        <div className="dashboard-content"><Routes><Route index element={<DashboardOverview />} /><Route path="discover" element={<DiscoverEvents />} /><Route path="registrations" element={<MyRegistrations />} /><Route path="clubs" element={<ClubsPage />} /><Route path="manage" element={<ManageEvents />} /><Route path="analytics" element={<Analytics />} /><Route path="settings" element={<SettingsPage />} /></Routes></div>
      </main>
    </div>
  );
}

function PageHeading({ eyebrow, title, action }) {
  return <div className="page-heading"><div>{eyebrow && <span>{eyebrow}</span>}<h1>{title}</h1></div>{action}</div>;
}

function StatCard({ icon: Icon, value, label, tone }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={20} /></div><div><strong>{value}</strong><span>{label}</span></div></article>;
}

function DashboardOverview() {
  const { events, registrations, isRegistered } = useEvents();
  const now = new Date();
  const upcoming = events.filter((event) => new Date(event.date) >= now);
  const completed = events.filter((event) => new Date(event.date) < now);
  const registeredEvents = registrations.map((reg) => events.find((event) => event.id === reg.eventId)).filter(Boolean);
  const counts = categories.map((category) => ({ name: category.name, value: events.filter((event) => event.category === category.name).length }));
  return (
    <div>
      <PageHeading eyebrow="Tuesday, 29 December" title="Good morning, Aarav" />
      <div className="stats-grid"><StatCard icon={CalendarDays} value={events.length} label="Available events" tone="purple" /><StatCard icon={TicketCheck} value={registrations.length} label="My registrations" tone="coral" /><StatCard icon={Clock3} value={upcoming.length} label="Upcoming events" tone="mint" /><StatCard icon={Check} value={completed.length} label="Completed events" tone="cream" /></div>
      <div className="dashboard-grid">
        <section className="panel upcoming-panel"><div className="panel-heading"><h2>Featured upcoming</h2><Link to="/app/discover">View all</Link></div><div className="upcoming-list">{upcoming.slice(0, 3).map((event) => <article className="upcoming-item" key={event.id}><img src={event.image} alt="" /><div><span>{formatDate(event.date)}</span><h3>{event.title}</h3><small><MapPin size={13} /> {event.venue}</small></div><button onClick={() => window.location.href = `/events/${event.id}`}>{isRegistered(event.id) ? 'View' : 'Details'}</button></article>)}</div></section>
        <section className="panel category-panel"><div className="panel-heading"><h2>Event categories</h2><span>Distribution</span></div><div className="donut" style={{ background: 'conic-gradient(#5B2A86 0 33%, #FF6B6B 33% 50%, #B8E0D2 50% 67%, #F0C78A 67% 83%, #8FA6FF 83% 100%)' }}><div><strong>{events.length}</strong><span>Events</span></div></div><div className="category-legend">{counts.filter((item) => item.value).map((item) => <span key={item.name}><i></i>{item.name}<strong>{item.value}</strong></span>)}</div></section>
      </div>
      <div className="dashboard-grid lower">
        <section className="panel"><div className="panel-heading"><h2>Recent registrations</h2><Link to="/app/registrations">View all</Link></div>{registeredEvents.length ? registeredEvents.slice(-3).reverse().map((event) => <div className="registration-row" key={event.id}><div className="mini-event-icon"><TicketCheck size={18} /></div><div><strong>{event.title}</strong><span>{formatDate(event.date)} · {event.venue}</span></div><span className="registered-badge">Registered</span></div>) : <div className="empty-state small"><TicketCheck /><p>No registrations yet</p><Link to="/app/discover">Discover events</Link></div>}</section>
        <section className="panel"><div className="panel-heading"><h2>Upcoming timeline</h2></div><div className="timeline">{upcoming.slice(0, 4).map((event, index) => <div className="timeline-item" key={event.id}><span>{formatDate(event.date, { month: 'short', day: 'numeric', year: undefined })}</span><i className={index === 0 ? 'active' : ''}></i><div><strong>{event.title}</strong><small>{event.venue}</small></div></div>)}</div></section>
      </div>
    </div>
  );
}

function DiscoverEvents() {
  const { events } = useEvents();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [date, setDate] = useState('');
  const [sort, setSort] = useState('upcoming');
  const filtered = useMemo(() => events.filter((event) =>
    event.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'All' || event.category === category) &&
    (!date || event.date.startsWith(date))
  ).sort((a, b) => sort === 'name' ? a.title.localeCompare(b.title) : new Date(a.date) - new Date(b.date)), [events, search, category, date, sort]);
  return <div><PageHeading eyebrow="Find your next experience" title="Discover Events" /><div className="filter-bar"><div className="filter-search"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search events by title" /></div><select value={category} onChange={(e) => setCategory(e.target.value)}><option>All</option>{categories.map((item) => <option key={item.name}>{item.name}</option>)}</select><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="upcoming">Upcoming first</option><option value="name">Name A–Z</option></select></div><div className="results-label">{filtered.length} events found</div><div className="event-grid dashboard-events">{filtered.map((event) => <EventCard key={event.id} event={event} />)}</div></div>;
}

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, isRegistered, registerForEvent, cancelRegistration, registrationCount } = useEvents();
  const event = events.find((item) => item.id === id);
  if (!event) return <div className="public-page"><PublicNav /><div className="empty-state"><h2>Event not found</h2><button className="button" onClick={() => navigate('/app/discover')}>Back to events</button></div></div>;
  const registered = isRegistered(event.id);
  const seats = event.capacity - registrationCount(event.id);
  const ended = new Date(event.date) < new Date();
  return <div className="public-page"><PublicNav /><main className="details-page"><button className="back-link" onClick={() => navigate(-1)}>← Back</button><div className="details-banner"><img src={event.image} alt="" /><span className="category-pill">{event.category}</span></div><div className="details-layout"><div className="details-copy"><h1>{event.title}</h1><p>{event.description}</p><h3>About this event</h3><p>This campus experience is open to students who want to learn, connect and take part in a vibrant community activity.</p></div><aside className="details-booking"><div><CalendarDays /><span><small>Date & time</small><strong>{formatDate(event.date)} · {new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</strong></span></div><div><MapPin /><span><small>Venue</small><strong>{event.venue}</strong></span></div><div><Users /><span><small>Organizer</small><strong>{event.organizer}</strong></span></div><div><TicketCheck /><span><small>Availability</small><strong>{ended ? 'Registration ended' : seats === 0 ? 'Event full' : `${seats} seats available`}</strong></span></div><button className={`button ${registered ? 'button-secondary' : ''}`} disabled={!registered && (ended || seats === 0)} onClick={() => registered ? cancelRegistration(event.id) : registerForEvent(event.id)}>{registered ? 'Cancel Registration' : ended ? 'Registration Closed' : seats === 0 ? 'Event Full' : 'Register for Event'}</button></aside></div></main></div>;
}

function MyRegistrations() {
  const { events, registrations, cancelRegistration } = useEvents();
  const mine = registrations.map((reg) => events.find((event) => event.id === reg.eventId)).filter(Boolean);
  return <div><PageHeading eyebrow="Your activity" title="My Registrations" /><div className="registration-list">{mine.length ? mine.map((event) => <article className="registration-card" key={event.id}><img src={event.image} alt="" /><div><span className="category-pill static">{event.category}</span><h3>{event.title}</h3><p><CalendarDays size={15} /> {formatDate(event.date)} <span>·</span> <MapPin size={15} /> {event.venue}</p></div><div className="registration-actions"><span className={new Date(event.date) < new Date() ? 'status-ended' : 'status-registered'}>{new Date(event.date) < new Date() ? 'Completed' : 'Registered'}</span><button className="text-button" onClick={() => cancelRegistration(event.id)}>Cancel</button></div></article>) : <div className="empty-state"><TicketCheck size={38} /><h2>No registrations yet</h2><p>Explore campus events and reserve your place.</p><Link className="button" to="/app/discover">Discover Events</Link></div>}</div></div>;
}

function ClubsPage() {
  const { clubs, clubMemberships } = useEvents();
  const [search, setSearch] = useState('');
  const filtered = clubs.filter((club) => club.name.toLowerCase().includes(search.toLowerCase()));
  return <div><PageHeading eyebrow="Find your community" title="Student Clubs" /><div className="filter-bar"><div className="filter-search wide"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search clubs" /></div><span className="membership-count">{clubMemberships.length} joined</span></div><ClubGrid listOverride={filtered} /></div>;
}

function ManageEvents() {
  const { events, createEvent, updateEvent, deleteEvent, registrationCount } = useEvents();
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const empty = { title: '', description: '', date: '', venue: '', organizer: 'Demo Student Council', category: 'Technology', capacity: 100, image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85' };
  const [form, setForm] = useState(empty);
  const openCreate = () => { setEditing('new'); setForm(empty); };
  const openEdit = (event) => { setEditing(event.id); setForm(event); };
  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim() || !form.date || !form.venue.trim() || Number(form.capacity) < 1) return;
    if (editing === 'new') createEvent({ ...form, capacity: Number(form.capacity) });
    else updateEvent({ ...form, capacity: Number(form.capacity) });
    setEditing(null);
  };
  return (
    <div>
      <PageHeading eyebrow="Demo organizer mode" title="Manage Events" action={<button className="button" onClick={openCreate}><Plus size={17} /> Create Event</button>} />
      <div className="manage-list">{events.map((event) => <article className="manage-row" key={event.id}><img src={event.image} alt="" /><div><span className="category-pill static">{event.category}</span><h3>{event.title}</h3><p>{formatDate(event.date)} · {event.venue}</p></div><div className="manage-count"><strong>{registrationCount(event.id)}</strong><span>of {event.capacity} registered</span></div><button className="icon-button" aria-label="Edit event" onClick={() => openEdit(event)}><Pencil size={17} /></button><button className="icon-button danger" aria-label="Delete event" onClick={() => setConfirmDelete(event)}><Trash2 size={17} /></button></article>)}</div>
      {editing && <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setEditing(null)}><form className="modal event-form" onSubmit={submit}><div className="modal-heading"><div><span>Event details</span><h2>{editing === 'new' ? 'Create event' : 'Edit event'}</h2></div><button type="button" className="icon-button" onClick={() => setEditing(null)}><X /></button></div><div className="form-grid"><label>Event name<input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label><label>Category<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{categories.map((item) => <option key={item.name}>{item.name}</option>)}</select></label><label className="full">Description<textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label><label>Date & time<input required type="datetime-local" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label><label>Venue<input required value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} /></label><label>Organizer<input required value={form.organizer} onChange={(e) => setForm({ ...form, organizer: e.target.value })} /></label><label>Capacity<input required min="1" type="number" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} /></label></div><div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setEditing(null)}>Cancel</button><button className="button" type="submit">{editing === 'new' ? 'Create Event' : 'Save Changes'}</button></div></form></div>}
      {confirmDelete && <div className="modal-backdrop"><div className="modal confirm-modal"><div className="confirm-icon"><Trash2 /></div><h2>Delete “{confirmDelete.title}”?</h2><p>This removes the event and its registrations.</p><div className="modal-actions"><button className="button button-secondary" onClick={() => setConfirmDelete(null)}>Keep Event</button><button className="button button-danger" onClick={() => { deleteEvent(confirmDelete.id); setConfirmDelete(null); }}>Delete Event</button></div></div></div>}
    </div>
  );
}

function Analytics() {
  const { events, registrations, registrationCount } = useEvents();
  const now = new Date();
  const upcoming = events.filter((event) => new Date(event.date) >= now).length;
  const completed = events.length - upcoming;
  const seats = events.reduce((total, event) => total + Math.max(0, event.capacity - registrationCount(event.id)), 0);
  const categoryStats = categories.map((category) => ({ name: category.name, value: events.filter((event) => event.category === category.name).length })).filter((item) => item.value).sort((a, b) => b.value - a.value);
  const maxCategory = Math.max(...categoryStats.map((item) => item.value), 1);
  return (
    <div>
      <PageHeading eyebrow="Performance overview" title="Analytics" />
      <div className="stats-grid"><StatCard icon={CalendarDays} value={events.length} label="Total events" tone="purple" /><StatCard icon={TicketCheck} value={registrations.length} label="Total registrations" tone="coral" /><StatCard icon={Users} value={seats} label="Available seats" tone="mint" /><StatCard icon={Trophy} value={`${upcoming} / ${completed}`} label="Upcoming / completed" tone="cream" /></div>
      <div className="dashboard-grid analytics-grid"><section className="panel"><div className="panel-heading"><h2>Popular event categories</h2><span>Events by category</span></div><div className="bar-chart">{categoryStats.map((item) => <div className="bar-row" key={item.name}><span>{item.name}</span><div><i style={{ width: `${(item.value / maxCategory) * 100}%` }} /></div><strong>{item.value}</strong></div>)}</div></section><section className="panel"><div className="panel-heading"><h2>Event status</h2></div><div className="status-cards"><div><span className="status-ring purple">{upcoming}</span><strong>Upcoming</strong></div><div><span className="status-ring coral">{completed}</span><strong>Completed</strong></div></div></section></div>
      <section className="panel registration-table"><div className="panel-heading"><h2>Event registration statistics</h2></div>{events.map((event) => { const count = registrationCount(event.id); return <div className="analytics-row" key={event.id}><strong>{event.title}</strong><div className="progress-track"><i style={{ width: `${Math.min(100, (count / event.capacity) * 100)}%` }} /></div><span>{count} / {event.capacity}</span></div>; })}</section>
    </div>
  );
}

function SettingsPage() {
  const { settings, setSettings, clearDemoData } = useEvents();
  const [confirmClear, setConfirmClear] = useState(false);
  const [saved, setSaved] = useState(false);
  const save = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };
  return (
    <div><PageHeading eyebrow="Personal preferences" title="Settings" /><div className="settings-layout"><form className="panel settings-card" onSubmit={save}><h2>Profile</h2><label>Display name<input value={settings.name} onChange={(e) => setSettings({ ...settings, name: e.target.value })} /></label><label>Email preference<select value={settings.emailNotifications ? 'enabled' : 'disabled'} onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.value === 'enabled' })}><option value="enabled">Event updates enabled</option><option value="disabled">Event updates disabled</option></select></label><button className="button" type="submit">{saved ? <><Check size={17} /> Saved</> : 'Save Preferences'}</button></form><section className="panel settings-card"><h2>Appearance</h2><p>Choose how Eventora looks on this device.</p><div className="theme-options"><button className={settings.theme === 'light' ? 'active' : ''} onClick={() => setSettings({ ...settings, theme: 'light' })}><Sun />Light</button><button className={settings.theme === 'dark' ? 'active' : ''} onClick={() => setSettings({ ...settings, theme: 'dark' })}><Moon />Dark</button></div></section><section className="panel settings-card danger-zone"><h2>Demo data</h2><p>Reset events, registrations and club memberships to first-launch data.</p><button className="button button-danger" onClick={() => setConfirmClear(true)}>Clear Demo Data</button></section></div>{confirmClear && <div className="modal-backdrop"><div className="modal confirm-modal"><h2>Clear demo data?</h2><p>This restores the original sample events and removes registrations and club memberships.</p><div className="modal-actions"><button className="button button-secondary" onClick={() => setConfirmClear(false)}>Cancel</button><button className="button button-danger" onClick={() => { clearDemoData(); setConfirmClear(false); }}>Clear Data</button></div></div></div>}</div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/events/:id" element={<EventDetails />} />
      <Route path="/app/*" element={<DashboardLayout />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default App;
