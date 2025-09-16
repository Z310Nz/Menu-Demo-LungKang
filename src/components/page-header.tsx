'use client';
import { usePathname, useRouter } from 'next/navigation';
import { menuData } from '@/lib/menu-data';
import { ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';

export function PageHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';
  const pageInfo = menuData.find((item) => item.path === pathname);
  const title = isHome ? 'เมนูทำงาน' : pageInfo?.title;

  return (
    <header className="mb-8 flex items-center gap-4">
      {!isHome && (
        <Button variant="ghost" size="icon" onClick={() => router.back()} aria-label="ย้อนกลับ">
          <ArrowLeft className="h-6 w-6" />
        </Button>
      )}
      <h1 className="font-headline text-3xl font-bold text-primary">{title}</h1>
    </header>
  );
}
