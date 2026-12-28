import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Settings() {
  const { user, logout } = useAuth();
  const { dark, toggleTheme } = useTheme();

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 px-5 py-8 md:px-10">
      <h1 className="text-[26px] font-semibold tracking-tight text-ink">Settings</h1>

      <Card className="flex flex-col gap-4">
        <h2 className="text-[15.5px] font-semibold text-ink">Account</h2>
        <Input label="Email" value={user?.email || ''} readOnly />
      </Card>

      <Card className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-[15.5px] font-semibold text-ink">Dark mode</h2>
        <button
          type="button"
          role="switch"
          aria-checked={dark}
          aria-label="Dark mode"
          onClick={toggleTheme}
          className={`relative h-7 w-12 shrink-0 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
            dark ? 'bg-highlight' : 'bg-fill-4'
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
          <h2 className="text-[15.5px] font-semibold text-ink">Session</h2>
          <p className="text-[13px] text-ink-subtle">Clears your token from this browser.</p>
        </div>
        <Button variant="danger" onClick={logout}>
          Log out
        </Button>
      </Card>
    </div>
  );
}
