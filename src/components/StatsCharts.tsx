import { useMemo } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Sample } from '@/types';

interface StatsChartsProps {
  samples: Sample[];
  t: (key: string) => string;
  isDark: boolean;
}

export const StatsCharts = ({ samples, t, isDark }: StatsChartsProps) => {
  // Status distribution data
  const statusData = useMemo(() => {
    const counts = {
      pending: samples.filter((s) => s.status === 'pending').length,
      approved: samples.filter((s) => s.status === 'approved').length,
      locked: samples.filter((s) => s.status === 'locked').length,
      rejected: samples.filter((s) => s.status === 'rejected').length,
    };

    return [
      { name: t('pending'), value: counts.pending, color: '#f59e0b' },
      { name: t('approved'), value: counts.approved, color: '#22c55e' },
      { name: t('locked'), value: counts.locked, color: '#e11d48' },
      { name: t('rejected'), value: counts.rejected, color: '#ef4444' },
    ].filter((item) => item.value > 0);
  }, [samples, t]);

  // Material distribution data
  const materialData = useMemo(() => {
    const materials = ['soil', 'concrete', 'asphalt', 'steel', 'aggregate', 'water'] as const;
    
    return materials.map((mat) => ({
      name: t(mat),
      count: samples.filter((s) => s.material === mat).length,
    })).filter((item) => item.count > 0);
  }, [samples, t]);

  const textColor = isDark ? '#e5e7eb' : '#374151';
  const gridColor = isDark ? '#374151' : '#e5e7eb';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      {/* Status Distribution Pie Chart */}
      <Card className="shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold text-navy-800 dark:text-white">
            {document.documentElement.lang === 'ar' 
              ? 'توزيع حالات العينات' 
              : 'Sample Status Distribution'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: isDark ? '#1f2937' : '#fff',
                  border: `1px solid ${gridColor}`,
                  borderRadius: '8px',
                }}
                itemStyle={{ color: textColor }}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                iconType="circle"
                wrapperStyle={{ color: textColor }}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Material Distribution Bar Chart */}
      <Card className="shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold text-navy-800 dark:text-white">
            {document.documentElement.lang === 'ar' 
              ? 'توزيع المواد' 
              : 'Material Distribution'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={materialData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis 
                dataKey="name" 
                tick={{ fill: textColor, fontSize: 12 }}
                axisLine={{ stroke: gridColor }}
                tickLine={{ stroke: gridColor }}
              />
              <YAxis 
                tick={{ fill: textColor, fontSize: 12 }}
                axisLine={{ stroke: gridColor }}
                tickLine={{ stroke: gridColor }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: isDark ? '#1f2937' : '#fff',
                  border: `1px solid ${gridColor}`,
                  borderRadius: '8px',
                }}
                itemStyle={{ color: textColor }}
              />
              <Bar 
                dataKey="count" 
                fill="#1e3a66" 
                radius={[4, 4, 0, 0]}
                name={document.documentElement.lang === 'ar' ? 'العدد' : 'Count'}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default StatsCharts;
