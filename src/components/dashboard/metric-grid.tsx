import type { MetricCard } from "@/types";
import { MetricCardItem } from "./metric-card";

interface MetricGridProps {
  cards: MetricCard[];
}

export function MetricGrid({ cards }: MetricGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <MetricCardItem key={card.id} card={card} />
      ))}
    </div>
  );
}
