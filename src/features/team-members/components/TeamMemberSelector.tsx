import { Select } from "../../../shared/components/FormControls";
import { TEAM_MEMBERS } from "../state/teamMemberStore";
import { useSelectedTeamMember } from "../state/useSelectedTeamMember";

export function TeamMemberSelector() {
  const { selectedId, setSelectedTeamMemberId } = useSelectedTeamMember();

  return (
    <Select
      aria-label="Selected team member"
      value={selectedId}
      onChange={(event) => setSelectedTeamMemberId(event.target.value)}
    >
      <option value="">Select team member</option>
      {TEAM_MEMBERS.map((member) => (
        <option key={member.id} value={member.id}>
          {member.name}
        </option>
      ))}
    </Select>
  );
}
