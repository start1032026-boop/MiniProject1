type Result = {
  score?: number;
  priority?: string;
  intent?: string;
  team?: string;
  next_action?: string;
  reply?: string;
  summary?: string;
  alert?: string;
  escalation?: string;
  handled_by?: string;
};
export default function ResultCard({ result }: { result: Result | null }) {
  if (!result) return null;

  const badgeColor =
    result.priority === "hot"
      ? "bg-red-100 text-red-700"
      : result.priority === "warm"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-gray-100 text-gray-700";

  return (
    <div className="mt-6 rounded-2xl border bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">AI Result</h2>
        <span className={`rounded-full px-3 py-1 text-sm font-medium ${badgeColor}`}>
          {result.priority ?? "-"}
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-gray-50 p-4">
          <p><strong>Score:</strong> {result.score ?? "-"}</p>
          <p><strong>Priority:</strong> {result.priority ?? "-"}</p>
          <p><strong>Intent:</strong> {result.intent ?? "-"}</p>
          <p><strong>Team:</strong> {result.team ?? "-"}</p>
          <p><strong>Next action:</strong> {result.next_action ?? "-"}</p>
          <p><strong>Alert:</strong> {result.alert ?? "-"}</p>
          <p><strong>Escalation:</strong> {result.escalation ?? "-"}</p>
        </div>

        <div className="rounded-xl bg-gray-50 p-4">
          <p className="mb-2 font-semibold">Summary</p>
          <p className="text-sm text-gray-700">{result.summary ?? "-"}</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-blue-50 p-4">
        <p className="mb-2 font-semibold">Suggested Reply</p>
        <p className="whitespace-pre-wrap text-sm text-gray-800">
          {result.reply ?? "-"}
        </p>
      </div>
    </div>
  );
}