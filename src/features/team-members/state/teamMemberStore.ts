import type { TeamMember } from "../types";

const STORAGE_KEY = "aihrly.selectedTeamMemberId";

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "00000000-0000-0000-0000-000000000001",
    name: "Alice Mensah",
    role: "Recruiter",
  },
  {
    id: "00000000-0000-0000-0000-000000000002",
    name: "Bob Asante",
    role: "Recruiter",
  },
  {
    id: "00000000-0000-0000-0000-000000000003",
    name: "Carol Owusu",
    role: "HiringManager",
  },
];

export function getSelectedTeamMemberId() {
  return window.localStorage.getItem(STORAGE_KEY);
}

export function setSelectedTeamMemberId(teamMemberId: string) {
  window.localStorage.setItem(STORAGE_KEY, teamMemberId);
  window.dispatchEvent(new Event("team-member-changed"));
}

export function getSelectedTeamMember() {
  const selectedId = getSelectedTeamMemberId();
  return TEAM_MEMBERS.find((member) => member.id === selectedId) ?? null;
}

export function subscribeToTeamMemberChanges(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("team-member-changed", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("team-member-changed", callback);
  };
}
