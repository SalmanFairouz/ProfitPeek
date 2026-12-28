import { useEffect, useState } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { useAuth } from '../context/AuthContext';

const THEME_KEY = 'pp_theme';

export default function Settings() {
  const { user, logout } = useAuth();

  const [dark, setDark] = useState(() => localStorage.getItem(THEME_KEY) === 'dark');

  // Tailwind dark mode is class-based — toggle on <html> and remember the choice.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 px-5 py-8 md:px-10">
      <h1 className="text-[26px] font-semibold tracking-tight text-slate-900">Settings</h1>

      <Card className="flex flex-col gap-4">
        <h2 className="text-[15.5px] font-semibold text-slate-900">Account</h2>
        <Input label="Email" value={user?.email || ''} readOnly />
      </Card>

      <Card className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-[15.5px] font-semibold text-slate-900">Dark mode</h2>
        <button
          type="button"
          role="switch"
          aria-checked={dark}
          aria-label="Dark mode"
          onClick={() => setDark((d) => !d)}
          className={`relative h-7 w-12 shrink-0 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
            dark ? 'bg-accent-500' : 'bg-slate-300'
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-[left] ${dark ? 'left-6' : 'left-1'}`}
          />
        </button>
      </Card>

      <Card className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-[15.5px] font-semibold text-slate-900">Session</h2>
          <p className="text-[13px] text-slate-500">Clears your token from this browser.</p>
        </div>
        <Button variant="danger" onClick={logout}>
          Log out
        </Button>
      </Card>
    </div>
  );
}
