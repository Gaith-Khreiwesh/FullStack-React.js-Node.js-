import React from 'react';

export const metadata = {
  title: 'Carpet Laundry System',
  description: 'SaaS Platform for Carpet Laundry',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
