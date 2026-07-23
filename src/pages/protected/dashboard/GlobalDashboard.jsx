import { memo, useCallback, useMemo, useState } from "react";
import MetricLineChart from "../../../components/charts/MetricLineChart";
import SegmentedControl from "../../../components/ui/SegmentedControl";

const FILTERS = [
  { label: "Jour", value: "jour" },
  { label: "Mois", value: "mois" },
  { label: "Année", value: "annee" },
];

const PASSAGES_SERIES = {
  jour: [
    { label: "09h", value: 8 },
    { label: "11h", value: 14 },
    { label: "13h", value: 11 },
    { label: "15h", value: 17 },
    { label: "17h", value: 13 },
    { label: "19h", value: 9 },
  ],
  mois: [
    { label: "S1", value: 62 },
    { label: "S2", value: 75 },
    { label: "S3", value: 69 },
    { label: "S4", value: 82 },
  ],
  annee: [
    { label: "Jan", value: 220 },
    { label: "Fév", value: 245 },
    { label: "Mar", value: 238 },
    { label: "Avr", value: 264 },
    { label: "Mai", value: 251 },
    { label: "Juin", value: 279 },
  ],
};

const REWARDS_SERIES = {
  jour: [
    { label: "09h", value: 1 },
    { label: "11h", value: 3 },
    { label: "13h", value: 2 },
    { label: "15h", value: 4 },
    { label: "17h", value: 3 },
    { label: "19h", value: 2 },
  ],
  mois: [
    { label: "S1", value: 11 },
    { label: "S2", value: 14 },
    { label: "S3", value: 10 },
    { label: "S4", value: 17 },
  ],
  annee: [
    { label: "Jan", value: 42 },
    { label: "Fév", value: 48 },
    { label: "Mar", value: 45 },
    { label: "Avr", value: 53 },
    { label: "Mai", value: 50 },
    { label: "Juin", value: 57 },
  ],
};

const FilterButtons = memo(function FilterButtons({ value, onChange }) {
  return (
    <SegmentedControl options={FILTERS} value={value} onChange={onChange} />
  );
});

const formatMetricValue = (value) => `${value}`;

const MetricChart = memo(function MetricChart({
  title,
  filter,
  onFilterChange,
  series,
  lineColor,
  areaStartColor,
  areaEndColor,
}) {
  const data = useMemo(() => series[filter], [filter, series]);
  const total = useMemo(
    () => data.reduce((sum, point) => sum + point.value, 0),
    [data],
  );

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur-sm sm:p-5">
      <div className="pointer-events-none absolute left-6 top-6 h-20 w-20 rounded-full bg-cyan-400/7 blur-2xl" />
      <div className="pointer-events-none absolute bottom-0 right-8 h-24 w-24 rounded-full bg-violet-500/8 blur-2xl" />

      <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <h2 className="text-lg font-semibold text-slate-50">{title}</h2>
        <FilterButtons value={filter} onChange={onFilterChange} />
      </div>

      <div className="relative rounded-[24px] border border-white/10 bg-slate-950/70 p-3 sm:p-4">
        <MetricLineChart
          data={data}
          valueLabel={formatMetricValue}
          lineColor={lineColor}
          areaStartColor={areaStartColor}
          areaEndColor={areaEndColor}
        />
      </div>

      <p className="mt-3 text-sm text-slate-400">
        Touchez ou survolez un point pour voir le détail directement sur la courbe.
      </p>
      <p className="mt-3 text-sm text-slate-400">
        Total ({filter}) : <span className="font-semibold text-slate-100">{total}</span>
      </p>
    </section>
  );
});

function GlobalDashboard() {
  const [passagesFilter, setPassagesFilter] = useState("jour");
  const [rewardsFilter, setRewardsFilter] = useState("jour");
  const handlePassagesFilterChange = useCallback((value) => {
    setPassagesFilter(value);
  }, []);
  const handleRewardsFilterChange = useCallback((value) => {
    setRewardsFilter(value);
  }, []);

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      <header>
        <h1 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Dashboard Global
        </h1>
        <p className="mt-1 text-sm text-slate-300">
          Suivi global des passages de cartes et des récompenses distribuées.
        </p>
      </header>

      <MetricChart
        title="Passages de cartes"
        filter={passagesFilter}
        onFilterChange={handlePassagesFilterChange}
        series={PASSAGES_SERIES}
        lineColor="#67e8f9"
        areaStartColor="#67e8f9"
        areaEndColor="#3b82f6"
      />

      <MetricChart
        title="Récompenses distribuées"
        filter={rewardsFilter}
        onFilterChange={handleRewardsFilterChange}
        series={REWARDS_SERIES}
        lineColor="#a78bfa"
        areaStartColor="#a78bfa"
        areaEndColor="#ec4899"
      />
    </section>
  );
}

export default GlobalDashboard;
