import React, { createContext, useContext, useEffect, useState } from 'react';
import { getStored, setStored } from '../utils/storage';

const EventContext = createContext(null);

const sampleEvents = [
  { id: 'evt-techfest', title: 'TechFest 2027', description: 'A showcase of student innovation, emerging technology and hands-on experiences.', date: '2027-01-28T10:00', venue: 'Innovation Hall', organizer: 'Coding Club', category: 'Technology', capacity: 180, image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=85' },
  { id: 'evt-music', title: 'Campus Music Night', description: 'An open-air evening of live bands, acoustic sets and campus talent.', date: '2027-02-06T18:30', venue: 'Central Amphitheatre', organizer: 'Music Society', category: 'Music', capacity: 240, image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85' },
  { id: 'evt-design', title: 'Design & Innovation Workshop', description: 'Learn practical design thinking and turn an idea into an impactful prototype.', date: '2027-02-14T13:00', venue: 'Design Studio', organizer: 'Creative Design Club', category: 'Workshops', capacity: 60, image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85' },
  { id: 'evt-sports', title: 'Sports Championship', description: 'Campus teams compete across a day of high-energy championship matches.', date: '2027-02-21T09:00', venue: 'University Sports Arena', organizer: 'Sports Club', category: 'Sports', capacity: 300, image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=85' },
  { id: 'evt-business', title: 'Entrepreneurship Meetup', description: 'Connect with founders, mentors and student entrepreneurs building what comes next.', date: '2027-03-05T16:00', venue: 'Founders Forum', organizer: 'Entrepreneurship Club', category: 'Business', capacity: 120, image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85' },
  { id: 'evt-cultural', title: 'Global Cultural Fest', description: 'Food, music and art celebrating the cultures that make our campus unique.', date: '2027-03-12T11:00', venue: 'College Quad', organizer: 'Cultural Council', category: 'Cultural', capacity: 220, image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85' },
];

const sampleClubs = [
  { id: 'club-coding', name: 'Coding Club', description: 'Build, compete and learn software together.', members: 184, category: 'Technology', image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=700&q=80' },
  { id: 'club-photo', name: 'Photography Club', description: 'Capture campus stories through a creative lens.', members: 126, category: 'Creative', image: 'https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=700&q=80' },
  { id: 'club-music', name: 'Music Society', description: 'A stage and community for every kind of performer.', members: 210, category: 'Music', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&q=80' },
  { id: 'club-business', name: 'Entrepreneurship Club', description: 'Turn ideas into ventures with peers and mentors.', members: 98, category: 'Business', image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=700&q=80' },
  { id: 'club-sports', name: 'Sports Club', description: 'Train, compete and celebrate campus athletics.', members: 263, category: 'Sports', image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=700&q=80' },
  { id: 'club-design', name: 'Creative Design Club', description: 'Explore visual design, branding and interaction.', members: 142, category: 'Creative', image: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=700&q=80' },
];

export function EventProvider({ children }) {
  const [events, setEvents] = useState(() => getStored('eventora_events', sampleEvents));
  const [registrations, setRegistrations] = useState(() => getStored('eventora_registrations', []));
  const [clubs, setClubs] = useState(() => getStored('eventora_clubs', sampleClubs));
  const [clubMemberships, setClubMemberships] = useState(() => getStored('eventora_club_memberships', []));
  const [settings, setSettings] = useState(() => getStored('eventora_settings', { name: 'Aarav Shah', emailNotifications: true, theme: 'light' }));

  useEffect(() => setStored('eventora_events', events), [events]);
  useEffect(() => setStored('eventora_registrations', registrations), [registrations]);
  useEffect(() => setStored('eventora_clubs', clubs), [clubs]);
  useEffect(() => setStored('eventora_club_memberships', clubMemberships), [clubMemberships]);
  useEffect(() => setStored('eventora_settings', settings), [settings]);
  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
  }, [settings.theme]);

  const registrationCount = (eventId) => registrations.filter((item) => item.eventId === eventId).length;
  const isRegistered = (eventId) => registrations.some((item) => item.eventId === eventId);

  const registerForEvent = (eventId) => {
    const event = events.find((item) => item.id === eventId);
    if (!event || isRegistered(eventId) || new Date(event.date) < new Date() || registrationCount(eventId) >= event.capacity) return false;
    setRegistrations((items) => [...items, { id: `reg-${Date.now()}`, eventId, registeredAt: new Date().toISOString() }]);
    return true;
  };

  const cancelRegistration = (eventId) => setRegistrations((items) => items.filter((item) => item.eventId !== eventId));
  const createEvent = (event) => setEvents((items) => [...items, { ...event, id: `evt-${Date.now()}` }]);
  const updateEvent = (event) => setEvents((items) => items.map((item) => item.id === event.id ? event : item));
  const deleteEvent = (eventId) => {
    setEvents((items) => items.filter((item) => item.id !== eventId));
    setRegistrations((items) => items.filter((item) => item.eventId !== eventId));
  };
  const toggleClub = (clubId) => setClubMemberships((items) =>
    items.includes(clubId) ? items.filter((id) => id !== clubId) : [...items, clubId]
  );
  const clearDemoData = () => {
    setEvents(sampleEvents);
    setRegistrations([]);
    setClubMemberships([]);
    setSettings({ name: 'Aarav Shah', emailNotifications: true, theme: 'light' });
  };

  return (
    <EventContext.Provider value={{ events, registrations, clubs, clubMemberships, settings, setSettings, registrationCount, isRegistered, registerForEvent, cancelRegistration, createEvent, updateEvent, deleteEvent, toggleClub, clearDemoData }}>
      {children}
    </EventContext.Provider>
  );
}

export const useEvents = () => useContext(EventContext);
