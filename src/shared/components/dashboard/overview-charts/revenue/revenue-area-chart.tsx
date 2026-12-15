"use client";

import { useFormatter, useLocale, useTranslations } from "next-intl";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, type ActiveDotProps } from "recharts";

import { REVENUE_COLOR } from "@/shared/lib/constants/dashboard.constants";
import type { RevenuePeriod, RevenuePoint } from "@/shared/lib/types/dashboard/statistics";
import { formatRevenuePeriod } from "@/shared/lib/utils/dashboard/revenue.utils";
import { ChartContainer, ChartTooltip, type ChartConfig } from "@/shared/ui/chart";
import { RevenueActiveDot, RevenueHighlight } from "./revenue-chart-parts";

// ChartContainer turns the revenue color from the config into this CSS variable.
const REVENUE_CHART_COLOR = "var(--color-revenue)";
const GRADIENT_ID = "revenue-gradient";
const RTL_LOCALE = "ar";
const Y_AXIS_TICK_COUNT = 6;
const AXIS_TICK_MARGIN = 8;
// Recharts sets the tick color inline, so a Tailwind fill class would not win.
// The ltr direction keeps the Arabic axis numbers beside the chart, not on top of it.
const AXIS_TICK = {
  fill: "var(--text-plain)",
  className: "text-[10px] font-bold [direction:ltr]",
};
const CHART_MARGIN = { top: 28, right: 20, bottom: 0, left: 20 };

type RevenueAreaChartProps = {
  points: RevenuePoint[];
  revenuePeriod: RevenuePeriod;
};

export default function RevenueAreaChart({ points, revenuePeriod }: RevenueAreaChartProps) {
  // Translation
  const t = useTranslations("dashboard.revenue");
  const locale = useLocale();
  const format = useFormatter();

  // Variables
  const chartConfig: ChartConfig = {
    revenue: { label: t("title"), color: REVENUE_COLOR },
  };
  const isRtl = locale === RTL_LOCALE;
  const chartData = points.map((point) => ({
    ...point,
    label: formatRevenuePeriod(point, revenuePeriod, locale),
  }));

  // Functions
  const renderActiveDot = ({ cx, cy, payload }: ActiveDotProps) => {
    const { revenue } = payload as RevenuePoint;
    return (
      <RevenueActiveDot cx={cx} cy={cy} label={t("amount", { amount: format.number(revenue) })} />
    );
  };

  return (
    <>
      <ChartContainer
        config={chartConfig}
        role="img"
        aria-label={t("chartLabel")}
        className="aspect-auto h-64.5 w-full flex-1"
      >
        <AreaChart data={chartData} margin={CHART_MARGIN} accessibilityLayer={false}>
          <defs>
            <linearGradient id={GRADIENT_ID} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={REVENUE_CHART_COLOR} stopOpacity={0.5} />
              <stop offset="100%" stopColor={REVENUE_CHART_COLOR} stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            horizontal={false}
            stroke="var(--border-default)"
            strokeOpacity={0.5}
            strokeWidth={0.5}
          />

          <XAxis
            dataKey="label"
            reversed={isRtl}
            interval="preserveStartEnd"
            tick={AXIS_TICK}
            tickLine={false}
            axisLine={false}
            tickMargin={AXIS_TICK_MARGIN}
          />

          <YAxis
            orientation={isRtl ? "right" : "left"}
            width="auto"
            domain={[0, "auto"]}
            niceTicks="snap125"
            tickCount={Y_AXIS_TICK_COUNT}
            tickFormatter={(amount: number) => format.number(amount)}
            tick={AXIS_TICK}
            tickLine={false}
            axisLine={false}
          />

          <ChartTooltip
            cursor={<RevenueHighlight columnCount={chartData.length} />}
            content={() => null}
          />

          <Area
            dataKey="revenue"
            type="monotone"
            stroke={REVENUE_CHART_COLOR}
            strokeWidth={1}
            fill={`url(#${GRADIENT_ID})`}
            activeDot={renderActiveDot}
            isAnimationActive={false}
          />
        </AreaChart>
      </ChartContainer>

      <ul className="sr-only" aria-label={t("chartLabel")}>
        {chartData.map(({ period, label, revenue }) => (
          <li key={period}>
            {t("summaryItem", { period: label, amount: format.number(revenue) })}
          </li>
        ))}
      </ul>
    </>
  );
}
