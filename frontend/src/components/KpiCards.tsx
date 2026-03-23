import { Shield, Database, TrendingUp, Users } from "lucide-react";

interface KpiCardsProps {
  totalIncidents: number;
  arrestRate: number;
  domesticRate: number;
  avgPerDay: number;
}

const KpiCards = ({ totalIncidents, arrestRate, domesticRate, avgPerDay }: KpiCardsProps) => {
  const cards = [
    {
      label: "Total Incidents",
      value: totalIncidents.toLocaleString(),
      icon: Database,
      change: "+12.3%",
      changePositive: false,
    },
    {
      label: "Arrest Rate",
      value: `${arrestRate}%`,
      icon: Shield,
      change: "-2.1%",
      changePositive: false,
    },
    {
      label: "Domestic Rate",
      value: `${domesticRate}%`,
      icon: Users,
      change: "-0.8%",
      changePositive: true,
    },
    {
      label: "Avg / Day",
      value: avgPerDay.toString(),
      icon: TrendingUp,
      change: "+4.5%",
      changePositive: false,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-lg border border-border bg-card p-4 shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              {card.label}
            </span>
            <card.icon className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-extrabold font-mono text-foreground leading-none">
              {card.value}
            </span>
            <span
              className={`text-[10px] font-semibold font-mono mb-0.5 ${
                card.changePositive ? "text-emerald-600" : "text-accent"
              }`}
            >
              {card.change}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KpiCards;
