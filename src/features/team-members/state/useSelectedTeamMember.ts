import { useSyncExternalStore } from "react";
import {
  getSelectedTeamMember,
  getSelectedTeamMemberId,
  setSelectedTeamMemberId,
  subscribeToTeamMemberChanges,
} from "./teamMemberStore";

export function useSelectedTeamMember() {
  const selectedId = useSyncExternalStore(
    subscribeToTeamMemberChanges,
    () => getSelectedTeamMemberId() ?? "",
  );

  return {
    selectedId,
    selectedTeamMember: getSelectedTeamMember(),
    setSelectedTeamMemberId,
  };
}
