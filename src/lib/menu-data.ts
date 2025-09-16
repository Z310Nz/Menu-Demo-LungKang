import {
  ReceiptText,
  PiggyBank,
  Siren,
  Gavel,
  Hammer,
  Undo2,
  Car,
  Building2,
  Banknote,
  Users,
  CheckCircle2,
  Power,
  type LucideIcon,
} from 'lucide-react';

export type MenuItem = {
  title: string;
  path: string;
  icon: LucideIcon;
};

export const menuData: MenuItem[] = [
  { title: 'สรุป VAT', path: '/vat-summary', icon: ReceiptText },
  { title: 'สามัญพิเศษ', path: '/special-savings', icon: PiggyBank },
  { title: 'ฉุกเฉิน', path: '/emergency', icon: Siren },
  { title: 'ลูกหนี้ระหว่างดำเนินคดี', path: '/debt-in-litigation', icon: Gavel },
  { title: 'ลูกหนี้ตามคำพิพากษา', path: '/debt-judgement', icon: Hammer },
  { title: 'หนี้สูญคืน', path: '/bad-debt-recovery', icon: Undo2 },
  { title: 'เช่าซื้อ', path: '/hire-purchase', icon: Car },
  { title: 'ที่ดินอาคาร (สะสม)', path: '/land-building-accum', icon: Building2 },
  { title: 'เงินรับฝาก', path: '/deposit-received', icon: Banknote },
  { title: 'ทุนเรือนหุ้น', path: '/share-capital', icon: Users },
  { title: 'ยืนยันยอด', path: '/balance-confirmation', icon: CheckCircle2 },
  { title: 'จบการทำงาน', path: '/work-completion', icon: Power },
];
