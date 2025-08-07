import { ScoreCard } from "@/components/match/ScoreCard";
import { TeamDisplay } from "@/components/match/TeamDisplay";
import { MatchUpdatesFeed } from "@/components/match/MatchUpdatesFeed";
import { Leaderboard } from "@/components/match/Leaderboard";
import { PostMatchAnalysis } from "@/components/match/PostMatchAnalysis";

export default function MatchDetailPage({ params }: { params: { id: string } }) {
    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <ScoreCard matchId={params.id} />
                    <TeamDisplay />
                    <PostMatchAnalysis />
                </div>
                <div className="space-y-8">
                    <Leaderboard />
                    <MatchUpdatesFeed />
                </div>
            </div>
        </div>
    );
}
