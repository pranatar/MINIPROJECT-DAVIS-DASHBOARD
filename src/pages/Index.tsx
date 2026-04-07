import { Package, DollarSign, Star, BarChart3, TrendingUp } from "lucide-react";
import { useFakeStoreData, getCategoryDistribution, getPriceTrend, getCategoryComparison } from "@/hooks/useFakeStoreData";
import KpiCard from "@/components/dashboard/KpiCard";
import PriceLineChart from "@/components/dashboard/PriceLineChart";
import CategoryBarChart from "@/components/dashboard/CategoryBarChart";
import CategoryPieChart from "@/components/dashboard/CategoryPieChart";
import ProductTable from "@/components/dashboard/ProductTable";
import InsightsSection from "@/components/dashboard/InsightsSection";

const Index = () => {
  const { data: products, isLoading, error } = useFakeStoreData();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          <p className="text-muted-foreground text-sm">Loading data from Fake Store API...</p>
        </div>
      </div>
    );
  }

  if (error || !products) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-destructive">Failed to load data. Please try again.</p>
      </div>
    );
  }

  const totalProducts = products.length;
  const avgPrice = (products.reduce((s, p) => s + p.price, 0) / totalProducts).toFixed(2);
  const avgRating = (products.reduce((s, p) => s + p.rating.rate, 0) / totalProducts).toFixed(2);
  const totalReviews = products.reduce((s, p) => s + p.rating.count, 0);
  const categories = new Set(products.map((p) => p.category)).size;

  const priceTrend = getPriceTrend(products);
  const categoryComparison = getCategoryComparison(products);
  const categoryDistribution = getCategoryDistribution(products);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-5 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
            <BarChart3 className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-card-foreground">E-Commerce Products (Online Stores) Analytics</h1>
            <p className="text-sm text-muted-foreground">Interactive Data Visualization Dashboard</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <KpiCard title="Total Products" value={totalProducts} icon={Package} delay={0} subtitle="from Fake Store API" />
          <KpiCard title="Avg. Price" value={`$${avgPrice}`} icon={DollarSign} delay={0.05} subtitle="across all products" />
          <KpiCard title="Avg. Rating" value={`${avgRating}/5`} icon={Star} delay={0.1} subtitle="customer satisfaction" />
          <KpiCard title="Total Reviews" value={totalReviews.toLocaleString()} icon={TrendingUp} delay={0.15} subtitle="all products combined" />
          <KpiCard title="Categories" value={categories} icon={BarChart3} delay={0.2} subtitle="product categories" />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PriceLineChart data={priceTrend} />
          <CategoryBarChart data={categoryComparison} />
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CategoryPieChart data={categoryDistribution} />
          <ProductTable products={products} />
        </div>

        {/* Insights */}
        <InsightsSection products={products} />

        {/* Footer */}
        <footer className="text-center py-4 text-sm text-muted-foreground border-t border-border">
          Data Visualization Mini Project — Sumber: Fake Store API — Built with React + Recharts
        </footer>
      </main>
    </div>
  );
};

export default Index;
