import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import type { ComplaintCategory } from '@/types/complaint';
import { CATEGORY_META } from '@/utils/formatters';

interface CategoryBreakdownProps {
  data: Array<{ category: ComplaintCategory; count: number }>;
  total: number;
}

export function CategoryBreakdown({ data, total }: CategoryBreakdownProps) {
  const sorted = [...data].sort((a, b) => b.count - a.count);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Issue Volume by Department Category</CardTitle>
        <CardDescription>
          Real-time distribution across municipal infrastructure domains
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {sorted.map((item) => {
          const pct = total > 0 ? Math.round((item.count / total) * 100) : 0;
          return (
            <div key={item.category} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">
                  {CATEGORY_META[item.category].label}
                </span>
                <span className="tabular-nums text-xs font-semibold text-slate-900">
                  {item.count} ({pct}%)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all duration-300"
                  style={{ width: `${Math.max(pct, item.count > 0 ? 6 : 0)}%` }}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
