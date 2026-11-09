import { createFileRoute, redirect } from "@tanstack/react-router";
import { fetchACPlayers, fetchACTeams, fetchLeagueDetail, fetchUserId } from "~/app/_actions";
import LeagueDetailTable from "~/app/_components/tables/LeagueDetailTable";

export const Route = createFileRoute("/ffl/$leagueId/")({
  beforeLoad: async () => {
    const userId = await fetchUserId();
    if (!userId) throw redirect({ to: "/" });
    return { userId };
  },
  loader: async ({ params, context: { userId } }) => {
    const leagueId = parseInt(params.leagueId);
    const [league, players, teams] = await Promise.all([
      fetchLeagueDetail({ data: leagueId }),
      fetchACPlayers(),
      fetchACTeams(),
    ]);
    return { league, players, teams, userId };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { league, players, teams, userId } = Route.useLoaderData();
  return (
    <div>
      <LeagueDetailTable league={league} players={players} userId={userId} teams={teams} />
    </div>
  );
}
