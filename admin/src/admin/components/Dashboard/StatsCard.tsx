export default function StatsCard({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="stats-card">
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}
