import { motion } from "framer-motion";
import { Product } from "@/hooks/useFakeStoreData";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Star } from "lucide-react";

interface ProductTableProps {
  products: Product[];
}

const ProductTable = ({ products }: ProductTableProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="rounded-lg border border-border bg-card p-6 shadow-sm"
    >
      <h3 className="text-lg font-semibold text-card-foreground mb-1">Product Data Table</h3>
      <p className="text-sm text-muted-foreground mb-4">Seluruh data produk dari Fake Store API</p>
      <div className="overflow-auto max-h-96 rounded-md border border-border">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-12">ID</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Rating</TableHead>
              <TableHead className="text-right">Reviews</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id} className="hover:bg-muted/30 transition-colors">
                <TableCell className="font-mono text-muted-foreground">{product.id}</TableCell>
                <TableCell className="max-w-xs truncate font-medium">{product.title}</TableCell>
                <TableCell>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                    {product.category}
                  </span>
                </TableCell>
                <TableCell className="text-right font-mono font-semibold">${product.price.toFixed(2)}</TableCell>
                <TableCell className="text-right">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-chart-amber text-chart-amber" />
                    {product.rating.rate}
                  </span>
                </TableCell>
                <TableCell className="text-right text-muted-foreground">{product.rating.count}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </motion.div>
  );
};

export default ProductTable;
