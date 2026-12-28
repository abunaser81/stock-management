import './globals.css';
import SiteFooter from '../src/components/SiteFooter';
export const metadata = { title: 'Naser Stock Management', description: 'Free stock management software for Naser - products, stock in/out, suppliers, sales and reports' };

export default function RootLayout({ children }) {
  return (<html lang="en"><body>{children}<SiteFooter /></body></html>);
}
