import StockApp from '../../src/components/StockApp';
export const metadata = { title: 'Admin | Naser Stock Management', description: 'Admin login and dashboard for Naser Stock Management' };
export default function AdminPage() {
  return <StockApp adminRoute />;
}
