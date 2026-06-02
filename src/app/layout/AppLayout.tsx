import { NavLink, Outlet } from "react-router-dom";
import { TeamMemberSelector } from "../../features/team-members/components/TeamMemberSelector";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "rounded-ui px-3 py-2 text-sm font-medium transition",
    isActive ? "bg-ink text-white" : "text-muted hover:bg-panel hover:text-ink",
  ].join(" ");

export function AppLayout() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-xl font-semibold">Aihrly</div>
            <div className="text-sm text-muted">Applicant tracking MVP</div>
          </div>
          <nav className="flex flex-wrap items-center gap-2">
            <NavLink to="/jobs" className={navLinkClass}>
              Candidate Jobs
            </NavLink>
            <NavLink to="/team/jobs" className={navLinkClass}>
              Team Jobs
            </NavLink>
            <TeamMemberSelector />
          </nav>
        </div>
      </header>
      <Outlet />
    </div>
  );
}
