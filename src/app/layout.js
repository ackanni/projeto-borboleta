import '../styles/globals.css';

export const metadata = {
  title: 'Projeto Borboleta',
  description: 'Projeto migrado para Next.js 13+',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
