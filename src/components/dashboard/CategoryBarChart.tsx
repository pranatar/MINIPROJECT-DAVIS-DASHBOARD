import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { motion } from "framer-motion";

interface CategoryBarChartProps {
  data: { category: string; avgPrice: number; avgRating: number; totalProducts: number }[];
}

const CategoryBarChart = ({ data }: CategoryBarChartProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-lg border border-border bg-card p-6 shadow-sm"
    >
      <h3 className="text-lg font-semibold text-card-foreground mb-1">Category Comparison</h3>
      <p className="text-sm text-muted-foreground mb-4">Perbandingan rata-rata harga per kategori</p>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 90%)" />
            <XAxis dataKey="category" tick={{ fontSize: 11 }} stroke="hsl(220 10% 50%)" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(220 10% 50%)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0 0% 100%)",
                border: "1px solid hsl(220 15% 90%)",
                borderRadius: "8px",
                fontSize: 13,
              }}
            />
            <Legend />
            <Bar dataKey="avgPrice" name="Avg Price ($)" fill="hsl(235 70% 60%)" radius={[6, 6, 0, 0]} />
            <Bar dataKey="totalProducts" name="Total Products" fill="hsl(170 60% 45%)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default CategoryBarChart;
