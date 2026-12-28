import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useReports } from '../context/ReportsContext';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/reports', label: 'Reports' },
  { to: '/settings', label: 'Settings' },
];

const linkClass = ({ isActive }) =>
  [
    'flex h-10 items-center gap-3 rounded-lg px-3 text-[15px] transition-colors duration-150',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
    isActive ? 'bg-brand-soft font-semibold text-brand-ink' : 'font-medium text-ink-muted hover:bg-fill-2',
  ].join(' ');

/**
 * Desktop sidebar (≥1200px static, 768–1199px collapsible drawer).
 * Mobile navigation lives in <BottomNav /> at the foot of AppLayout.
 */
export default function Sidebar({ open = false, onClose, onUploadClick }) {
  const { uploadsRemaining, maxUploads } = useReports();
  const atLimit = uploadsRemaining <= 0;

  return (
    <>
      {open ? (
        <div
          className="fixed inset-0 z-30 bg-scrim-drawer lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      ) : null}

      <nav
        aria-label="Main navigation"
        className={[
          'fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col gap-6 border-r border-line bg-surface p-4 transition-transform duration-200',
          'lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        <div className="flex items-center gap-3 pl-2">
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-lg bg-primary"
          >
            <img src="/logo-mark.png" alt="" className="h-5 w-5" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-ink">Profit Peak</span>
          {/* Below lg the top bar has its own toggle. */}
          <ThemeToggle className="ml-auto hidden lg:grid" />
        </div>

        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            onClick={onUploadClick}
            disabled={atLimit}
            aria-disabled={atLimit}
            title={atLimit ? `Upload limit reached (${maxUploads} max on this demo)` : undefined}
            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-highlight text-[15px] font-semibold text-brand-950 transition-colors hover:bg-highlight-hover active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-highlight disabled:cursor-not-allowed disabled:bg-fill-3 disabled:text-ink-faint disabled:hover:bg-fill-3"
          >
            <span aria-hidden="true" className="text-lg leading-none">
              +
            </span>
            Upload New PDF
          </button>
          <p className="px-1 text-center text-[12px] text-ink-faint">
            {atLimit ? 'Upload limit reached' : `${uploadsRemaining} of ${maxUploads} uploads left`}
          </p>
        </div>

        <div className="flex flex-col gap-1">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} onClick={onClose}>
              {({ isActive }) => (
                <>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-highlight' : 'bg-fill-4'}`}
                  />
                  {l.label}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <SidebarFooter />
      </nav>
    </>
  );
}

function SidebarFooter() {
  const { user, logout } = useAuth();
  const email = user?.email || 'Signed in';
  const initials = email.slice(0, 2).toUpperCase();

  return (
    <div className="mt-auto flex flex-col gap-2.5 border-t border-line-soft pt-3.5">
      <div className="flex items-center gap-2.5 px-1.5">
        <span
          aria-hidden="true"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-[13px] font-semibold text-brand-ink"
        >
          {initials}
        </span>
        <span className="truncate text-[13px] font-medium text-ink-soft">{email}</span>
      </div>
      <button
        type="button"
        onClick={logout}
        className="h-9 rounded-lg border border-line bg-surface text-[13px] font-medium text-ink-muted transition-colors hover:bg-fill-1 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        Log out
      </button>
    </div>
  );
}
