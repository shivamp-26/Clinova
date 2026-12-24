import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDaysIcon, ChatBubbleLeftRightIcon, VideoCameraIcon } from '@heroicons/react/24/outline';
import { AuthContext } from '../../context/AuthContext';

const services = [
  [CalendarDaysIcon, 'Appointments', 'Choose a doctor and book an available time.'],
  [ChatBubbleLeftRightIcon, 'Symptom check', 'Describe your symptoms to get a suggested specialty.'],
  [VideoCameraIcon, 'Video visits', 'Join a video consultation from your appointment details.']
];

export const HomePage = () => {
  const { user, isAuthenticated } = useContext(AuthContext);
  const dashboard = user?.role ? `/${user.role.toLowerCase()}/dashboard` : '/login';

  return (
    <main className="bg-white text-slate-900">
      <section className="bg-teal-50">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-12 md:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Book a visit with <span className="text-teal-700">your doctor</span>
            </h1>
            <p className="my-6 max-w-md text-lg leading-relaxed text-slate-600">
              Find a specialist, schedule a consultation and review your appointments in Clinova.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link className="rounded-xl bg-teal-700 px-6 py-3 font-bold text-white no-underline hover:bg-teal-800"
                to={isAuthenticated ? dashboard : '/register'}>
                {isAuthenticated ? 'Open dashboard' : 'Create account'}
              </Link>
              {!isAuthenticated && (
                <Link className="rounded-xl border border-teal-700 px-6 py-3 font-bold text-teal-800 no-underline hover:bg-white"
                  to="/login">Sign in</Link>
              )}
            </div>
          </div>
          <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200"
            alt="Doctor reviewing a patient chart" className="aspect-[4/3] w-full rounded-3xl object-cover" />
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-12 md:grid-cols-3">
        {services.map(([Icon, title, description]) => (
          <article key={title} className="rounded-2xl border border-slate-200 p-6">
            <Icon className="mb-4 h-8 w-8 text-teal-700" aria-hidden="true" />
            <h2 className="mb-2 text-xl font-bold">{title}</h2>
            <p className="leading-relaxed text-slate-600">{description}</p>
          </article>
        ))}
      </section>
      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-600">© 2026 Clinova</footer>
    </main>
  );
};
