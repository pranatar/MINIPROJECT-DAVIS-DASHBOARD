import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";

interface PriceLineChartProps {
  data: { id: number; name: string; price: number; rating: number }[];
}

const PriceLineChart = ({ data }: PriceLineChartProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-lg border border-border bg-card p-6 shadow-sm"
    >
      <h3 className="text-lg font-semibold text-card-foreground mb-1">Price Trend by Product</h3>
      <p className="text-sm text-muted-foreground mb-4">Harga produk berdasarkan ID (tren harga)</p>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 90%)" />
            <XAxis dataKey="id" tick={{ fontSize: 12 }} stroke="hsl(220 10% 50%)" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(220 10% 50%)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0 0% 100%)",
                border: "1px solid hsl(220 15% 90%)",
                borderRadius: "8px",
                fontSize: 13,
              }}
            />
            <Line type="monotone" dataKey="price" stroke="hsl(235 70% 60%)" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default PriceLineChart;
