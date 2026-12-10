import './globals.css';
export const metadata = { title: 'Kedai Kopi Senja', description: 'Katalog produk UMKM' };
export default function RootLayout({ children }) {
  return (<html lang="id"><body>{children}</body></html>);
}
