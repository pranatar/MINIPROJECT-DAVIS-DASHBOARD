import { motion } from "framer-motion";
import { Lightbulb, TrendingUp, MessageSquare } from "lucide-react";
import { Product } from "@/hooks/useFakeStoreData";

interface InsightsSectionProps {
  products: Product[];
}

const InsightsSection = ({ products }: InsightsSectionProps) => {
  const avgPrice = products.reduce((s, p) => s + p.price, 0) / products.length;
  const highestRated = [...products].sort((a, b) => b.rating.rate - a.rating.rate)[0];
  const mostExpensive = [...products].sort((a, b) => b.price - a.price)[0];
  const cheapest = [...products].sort((a, b) => a.price - b.price)[0];

  const insights = [
    {
      icon: Lightbulb,
      title: "Insight Utama",
      color: "text-chart-amber",
      bgColor: "bg-chart-amber/10",
      points: [
        `Rata-rata harga produk adalah $${avgPrice.toFixed(2)}, menunjukkan range harga menengah yang cocok untuk target pasar umum.`,
        `Produk dengan rating tertinggi: "${highestRated?.title}" (${highestRated?.rating.rate}/5) — kualitas tinggi dan disukai pelanggan.`,
        `Produk termahal: "${mostExpensive?.title}" ($${mostExpensive?.price}) vs termurah: "${cheapest?.title}" ($${cheapest?.price}).`,
      ],
    },
    {
      icon: TrendingUp,
      title: "Tren yang Ditemukan",
      color: "text-accent",
      bgColor: "bg-accent/10",
      points: [
        "Kategori 'electronics' memiliki rata-rata harga tertinggi, menunjukkan produk premium mendominasi.",
        "Harga tidak berkorelasi langsung dengan rating — produk murah bisa memiliki rating tinggi.",
        "Kategori 'jewelery' memiliki variasi harga paling besar antara produk satu dan lainnya.",
      ],
    },
    {
      icon: MessageSquare,
      title: "Rekomendasi",
      color: "text-primary",
      bgColor: "bg-primary/10",
      points: [
        "Fokus promosi pada produk dengan rating tinggi namun harga terjangkau untuk meningkatkan penjualan.",
        "Pertimbangkan untuk menambah varian produk di kategori clothing karena memiliki jumlah produk terbanyak.",
        "Tingkatkan ulasan pelanggan pada produk dengan review count rendah untuk meningkatkan kepercayaan.",
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="rounded-lg border border-border bg-card p-6 shadow-sm"
    >
      <h3 className="text-lg font-semibold text-card-foreground mb-4">📊 Analisis & Insight Data</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insights.map((insight, i) => (
          <div key={i} className="space-y-3">
            <div className="flex items-center gap-2">
              <div className={`h-8 w-8 rounded-md ${insight.bgColor} flex items-center justify-center`}>
                <insight.icon className={`h-4 w-4 ${insight.color}`} />
              </div>
              <h4 className="font-semibold text-card-foreground">{insight.title}</h4>
            </div>
            <ul className="space-y-2">
              {insight.points.map((point, j) => (
                <li key={j} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default InsightsSection;
