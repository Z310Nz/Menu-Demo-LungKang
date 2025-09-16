import Link from 'next/link';
import { menuData } from '@/lib/menu-data';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {menuData.map((item) => (
        <Link href={item.path} key={item.path} passHref>
          <Card className="group h-full transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <CardContent className="flex flex-col items-center justify-center p-6 text-center">
              <item.icon className="mb-4 h-12 w-12 text-primary transition-colors group-hover:text-accent" />
              <span className="font-semibold text-foreground">{item.title}</span>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
