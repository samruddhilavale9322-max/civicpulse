import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';
import type { WeeklyTrendPoint } from '@/types/complaint';

interface ResolutionTrendChartProps {
  data: WeeklyTrendPoint[];
}

/**
 * Clean, lightweight SVG/Tailwind weekly intake vs. resolution chart.
 */
export function ResolutionTrendChart({ data }: ResolutionTrendChartProps) {
  const maxVal = Math.max(
    ...data.flatMap((d) => [d.submitted, d.resolved]),
    1,
  );

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle>Weekly Intake vs. Resolution</CardTitle>
          <CardDescription>
            7-day citywide ticket throughput across municipal crews
          </CardDescription>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#172554]" />
            Submitted
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#2563EB]" />
            Resolved
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex h-52 items-end justify-between gap-2 pt-4">
          {data.map((point) => {
            const subHeight = Math.round((point.submitted / maxVal) * 100);
            const resHeight = Math.round((point.resolved / maxVal) * 100);

            return (
              <div
                key={point.day}
                className="group flex flex-1 flex-col items-center gap-2 h-full justify-end"
              >
                <div className="flex w-full max-w-[44px] flex-1 items-end justify-center gap-1.5">
                  <div
                    title={`${point.day}: ${point.submitted} submitted`}
                    style={{ height: `${Math.max(subHeight, 8)}%` }}
                    className="w-3.5 rounded-t-sm bg-[#172554] transition-opacity group-hover:opacity-85"
                  />
                  <div
                    title={`${point.day}: ${point.resolved} resolved`}
                    style={{ height: `${Math.max(resHeight, 8)}%` }}
                    className="w-3.5 rounded-t-sm bg-[#2563EB] transition-opacity group-hover:opacity-85"
                  />
                </div>
                <div className="text-center">
                  <span className="block text-xs font-medium text-slate-600">
                    {point.day}
                  </span>
                  <span className="block text-[10px] tabular-nums text-slate-400">
                    {point.submitted}/{point.resolved}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
