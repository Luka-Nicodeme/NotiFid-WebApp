import { memo, useCallback, useId, useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const CHART_MARGIN = { top: 18, right: 16, left: 4, bottom: 8 };
const AXIS_TICK = { fill: "#94a3b8", fontSize: 12 };

const ChartTooltipContent = memo(function ChartTooltipContent({
  active,
  payload,
  label,
  valueLabel,
}) {
  if (!active || !payload?.length) {
    return null;
  }

  const activePoint = payload[0]?.payload;

  if (!activePoint) {
    return null;
  }

  return (
    <div className="rounded-lg border border-slate-700 bg-slate-900/95 px-3 py-2 text-xs text-slate-100 shadow-lg backdrop-blur">
      <p className="font-semibold text-slate-50">{label}</p>
      <p className="mt-1 text-slate-200">{valueLabel(activePoint.value)}</p>
    </div>
  );
});

function getYAxisWidth(data) {
  const longestValueLength = Math.max(
    ...data.map((point) => String(point.value).length),
    1,
  );

  return Math.max(32, Math.min(52, 16 + longestValueLength * 8));
}

function getYAxisDomainMax(data) {
  const maxValue = Math.max(...data.map((point) => point.value), 0);

  if (maxValue <= 5) {
    return maxValue + 1;
  }

  return Math.ceil(maxValue * 1.1);
}

function MetricLineChart({
  data,
  valueLabel,
  height = 300,
  lineColor = "#67e8f9",
  areaStartColor = "#67e8f9",
  areaEndColor = "#8b5cf6",
}) {
  const gradientId = useId().replace(/:/g, "");
  const yAxisWidth = useMemo(() => getYAxisWidth(data), [data]);
  const yAxisDomainMax = useMemo(() => getYAxisDomainMax(data), [data]);
  const tooltipTrigger = useMemo(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      return "hover";
    }

    return window.matchMedia("(pointer: coarse)").matches ? "click" : "hover";
  }, []);
  const renderTooltipContent = useCallback(
    (props) => <ChartTooltipContent {...props} valueLabel={valueLabel} />,
    [valueLabel],
  );
  const dot = useMemo(
    () => ({ r: 4, fill: lineColor, stroke: "#0f172a", strokeWidth: 2 }),
    [lineColor],
  );
  const activeDot = useMemo(
    () => ({ r: 6, fill: lineColor, stroke: "#f8fafc", strokeWidth: 2 }),
    [lineColor],
  );
  const cursor = useMemo(
    () => ({ stroke: lineColor, strokeOpacity: 0.18, strokeWidth: 1 }),
    [lineColor],
  );

  return (
    <div
      className="relative isolate w-full overflow-hidden rounded-[20px]"
      style={{ height }}
    >
      <div className="pointer-events-none absolute -left-8 top-4 h-20 w-20 rounded-full bg-cyan-400/8 blur-2xl" />
      <div className="pointer-events-none absolute -right-8 bottom-2 h-20 w-20 rounded-full bg-violet-500/8 blur-2xl" />

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={CHART_MARGIN} accessibilityLayer={false}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={areaStartColor} stopOpacity={0.24} />
              <stop offset="100%" stopColor={areaEndColor} stopOpacity={0.04} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#334155" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="label" axisLine={false} tickLine={false} tick={AXIS_TICK} />
          <YAxis
            allowDecimals={false}
            axisLine={false}
            tickLine={false}
            tick={AXIS_TICK}
            width={yAxisWidth}
            domain={[0, yAxisDomainMax]}
          />
          <Tooltip
            trigger={tooltipTrigger}
            isAnimationActive={false}
            cursor={cursor}
            wrapperStyle={{ zIndex: 60, outline: "none" }}
            content={renderTooltipContent}
            allowEscapeViewBox={{ x: true, y: true }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={lineColor}
            strokeWidth={3}
            fill={`url(#${gradientId})`}
            fillOpacity={1}
            isAnimationActive={false}
            dot={dot}
            activeDot={activeDot}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default memo(MetricLineChart);
