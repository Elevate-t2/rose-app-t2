"use client";

import { useTranslations } from "next-intl";
import { Pie, PieChart, type PieLabelRenderProps } from "recharts";

import { ORDER_STATUS_COLORS } from "@/shared/lib/constants/dashboard.constants";
import type {
  OrderStatusGroup,
  OrdersStatusSegment,
} from "@/shared/lib/types/dashboard/statistics";
import { ChartContainer, type ChartConfig } from "@/shared/ui/chart";

const DONUT_RADIUS = 85;
const DONUT_HOLE_RADIUS = 48;
const BUBBLE_RADIUS = 15.75;

// Figma draws the slices clockwise from 9 o'clock: green, red, then blue.
const SLICE_ORDER: OrderStatusGroup[] = ["completed", "canceled", "inProgress"];
const START_ANGLE = 180;
const END_ANGLE = -180;

function getPointOnCircle({ cx, cy, midAngle = 0, outerRadius }: PieLabelRenderProps) {
  const angleInRadians = (-midAngle * Math.PI) / 180;

  return {
    x: Number(cx) + Number(outerRadius) * Math.cos(angleInRadians),
    y: Number(cy) + Number(outerRadius) * Math.sin(angleInRadians),
  };
}

export default function OrdersStatusDonut({ segments }: { segments: OrdersStatusSegment[] }) {
  // Translation
  const t = useTranslations("dashboard.ordersStatus");

  // Variables
  const chartConfig: ChartConfig = {
    completed: { label: t("completed"), color: ORDER_STATUS_COLORS.completed },
    inProgress: { label: t("inProgress"), color: ORDER_STATUS_COLORS.inProgress },
    canceled: { label: t("canceled"), color: ORDER_STATUS_COLORS.canceled },
  };
  // ChartContainer turns each config color into a --color-<group> CSS variable.
  const slices = SLICE_ORDER.flatMap((group) =>
    segments
      .filter((segment) => segment.group === group && segment.count > 0)
      .map((segment) => ({ ...segment, fill: `var(--color-${group})` }))
  );

  // Functions
  const renderPercentageBubble = (props: PieLabelRenderProps) => {
    const { x, y } = getPointOnCircle(props);
    const { percent } = props.payload as OrdersStatusSegment;

    return (
      <g>
        <circle
          cx={x}
          cy={y}
          r={BUBBLE_RADIUS}
          className="fill-bg-subtle drop-shadow-[0_0_1px_rgb(0_0_0_/_0.25)]"
        />
        <text
          x={x}
          y={y}
          textAnchor="middle"
          dominantBaseline="central"
          className="fill-text-plain text-[10px] font-bold"
        >
          {t("percentage", { percent })}
        </text>
      </g>
    );
  };

  return (
    <ChartContainer
      config={chartConfig}
      role="img"
      aria-label={t("chartLabel")}
      className="mx-auto -my-4 aspect-square size-50.5"
    >
      <PieChart accessibilityLayer={false}>
        <Pie
          data={slices}
          dataKey="count"
          innerRadius={DONUT_HOLE_RADIUS}
          outerRadius={DONUT_RADIUS}
          startAngle={START_ANGLE}
          endAngle={END_ANGLE}
          stroke="none"
          label={renderPercentageBubble}
          labelLine={false}
          isAnimationActive={false}
        />
      </PieChart>
    </ChartContainer>
  );
}
