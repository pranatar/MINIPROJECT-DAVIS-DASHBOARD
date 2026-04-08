import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { motion } from "framer-motion";

interface CategoryBarChartProps {
  data: { category: string; avgPrice: number; avgRating: number; totalProducts: number }[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          backgroundColor: "hsl(0 0% 100%)",
          border: "1px solid hsl(220 15% 90%)",
          borderRadius: "10px",
          padding: "10px 14px",
          fontSize: 13,
          boxShadow: "0 4px 16px rgba(0,0,0,0.10)",
        }}
      >
        <p style={{ fontWeight: 700, marginBottom: 8, color: "hsl(220 20% 20%)", borderBottom: "1px solid hsl(220 15% 90%)", paddingBottom: 6 }}>
          {label}
        </p>
        {payload.map((entry: any) => (
          <p key={entry.dataKey} style={{ color: entry.fill, margin: "3px 0" }}>
            {entry.name}:{" "}
            <strong>
              {entry.dataKey === "avgPrice" ? `$${Number(entry.value).toFixed(2)}` : entry.value}
            </strong>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const CategoryBarChart = ({ data }: CategoryBarChartProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-lg border border-border bg-card p-6 shadow-sm"
    >
      <h3 className="text-lg font-semibold text-card-foreground mb-1">Category Comparison</h3>
      <p className="text-sm text-muted-foreground mb-4">Perbandingan avg. harga &amp; jumlah produk per kategori</p>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} barCategoryGap="25%" barGap={4} margin={{ right: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 90%)" />
            <XAxis dataKey="category" tick={{ fontSize: 11 }} stroke="hsl(220 10% 50%)" />

            {/* Sumbu kiri: Avg Price dalam dollar */}
            <YAxis
              yAxisId="price"
              orientation="left"
              tick={{ fontSize: 12 }}
              stroke="hsl(235 70% 60%)"
              tickFormatter={(v) => `$${v}`}
            />

            {/* Sumbu kanan: Total Products angka asli */}
            <YAxis
              yAxisId="products"
              orientation="right"
              tick={{ fontSize: 12 }}
              stroke="hsl(170 60% 45%)"
              allowDecimals={false}
              tickCount={7}
            />

            <Tooltip content={<CustomTooltip />} />
            <Legend />

            <Bar
              yAxisId="price"
              dataKey="avgPrice"
              name="Avg Price ($)"
              fill="hsl(235 70% 60%)"
              radius={[6, 6, 0, 0]}
              opacity={0.9}
            />
            <Bar
              yAxisId="products"
              dataKey="totalProducts"
              name="Total Products"
              fill="hsl(170 60% 45%)"
              radius={[6, 6, 0, 0]}
              opacity={0.9}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default CategoryBarChart;
