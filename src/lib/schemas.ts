import { z } from 'zod';

const requiredString = (message: string) => z.string().min(1, { message });
const requiredNumber = (message: string) => z.coerce.number({ invalid_type_error: message }).positive({ message: 'ต้องเป็นค่าบวก' });
const optionalNumber = () => z.coerce.number().optional();
const requiredDate = (message: string) => z.coerce.date({ required_error: message, invalid_type_error: "รูปแบบวันที่ไม่ถูกต้อง" });

const commonFields = {
  transactionDate: requiredDate('กรุณาเลือกวันที่ทำรายการ'),
  referenceNumber: requiredString('กรุณากรอกเลขที่อ้างอิง'),
  responsiblePerson: requiredString('กรุณากรอกผู้รับผิดชอบ'),
  notes: z.string().optional(),
  amount: optionalNumber(),
};

export const vatSummarySchema = z.object({
  ...commonFields,
  amount: requiredNumber('กรุณากรอกจำนวนเงิน'),
  taxBase: requiredNumber('กรุณากรอกฐานภาษี'),
  taxType: requiredString('กรุณาเลือกประเภทภาษี'),
  taxRate: requiredString('กรุณาเลือกอัตราภาษี'),
  customTaxRate: optionalNumber(),
  taxAmount: optionalNumber(),
});

export const specialSavingsSchema = z.object({
  ...commonFields,
  amount: requiredNumber('กรุณากรอกจำนวนเงิน'),
  memberId: requiredString('กรุณากรอกเลขสมาชิก'),
  transactionType: requiredString('กรุณาเลือกประเภททำรายการ'),
});

export const emergencySchema = z.object({
  ...commonFields,
  amount: requiredNumber('กรุณากรอกจำนวนเงิน'),
  emergencyType: requiredString('กรุณากรอกประเภทเหตุฉุกเฉิน'),
  paymentChannel: requiredString('กรุณาเลือกช่องทางรับจ่าย'),
});

export const debtInLitigationSchema = z.object({
  ...commonFields,
  amount: requiredNumber('กรุณากรอกจำนวนเงิน'),
  debtorId: requiredString('กรุณากรอกรหัสลูกหนี้'),
  caseStatus: requiredString('กรุณาเลือกสถานะคดี'),
});

export const debtJudgementSchema = z.object({
  ...commonFields,
  debtorId: requiredString('กรุณากรอกรหัสลูกหนี้'),
  judgementDate: requiredDate('กรุณาเลือกวันที่คำพิพากษา'),
  judgementAmount: requiredNumber('กรุณากรอกยอดตามคำพิพากษา'),
  paymentPlan: z.string().optional(),
});

export const badDebtRecoverySchema = z.object({
  ...commonFields,
  debtorId: requiredString('กรุณากรอกรหัสลูกหนี้'),
  recoveryMethod: requiredString('กรุณาเลือกวิธีรับคืน'),
  recoveredAmount: requiredNumber('กรุณากรอกยอดที่รับคืน'),
});

export const hirePurchaseSchema = z.object({
  ...commonFields,
  amount: requiredNumber('กรุณากรอกจำนวนเงิน'),
  contractNumber: requiredString('กรุณากรอกเลขสัญญา'),
  counterparty: requiredString('กรุณากรอกคู่สัญญา'),
  totalInstallments: requiredNumber('กรุณากรอกงวดทั้งหมด'),
  paidInstallments: requiredNumber('กรุณากรอกงวดที่ชำระแล้ว'),
  nextDueDate: requiredDate('กรุณาเลือกวันที่ครบกำหนดงวดถัดไป'),
});

export const landBuildingAccumSchema = z.object({
  ...commonFields,
  assetNumber: requiredString('กรุณากรอกเลขที่ทรัพย์สิน'),
  assetType: requiredString('กรุณาเลือกประเภททรัพย์สิน'),
  originalValue: requiredNumber('กรุณากรอกมูลค่าทุนเดิม'),
  accumulatedDepreciation: requiredNumber('กรุณากรอกค่าเสื่อมสะสม'),
  location: requiredString('กรุณากรอกสถานที่ตั้ง'),
});

export const depositReceivedSchema = z.object({
  ...commonFields,
  amount: requiredNumber('กรุณากรอกจำนวนเงิน'),
  depositor: requiredString('กรุณากรอกผู้ฝาก'),
  paymentMethod: requiredString('กรุณาเลือกวิธีรับเงิน'),
  refundDate: requiredDate('กรุณาเลือกกำหนดคืนเงิน'),
});

export const shareCapitalSchema = z.object({
  ...commonFields,
  memberId: requiredString('กรุณากรอกเลขสมาชิก'),
  shares: requiredNumber('กรุณากรอกจำนวนหุ้น'),
  shareValue: requiredNumber('กรุณากรอกมูลค่าหุ้นต่อหน่วย'),
  totalValue: optionalNumber(),
});

export const balanceConfirmationSchema = z.object({
  ...commonFields,
  partner: requiredString('กรุณากรอกคู่ค้า/ลูกหนี้/เจ้าหนี้'),
  confirmedBalance: requiredNumber('กรุณากรอกยอดที่ยืนยัน'),
  confirmationStatus: requiredString('กรุณาเลือกสถานะการยืนยัน'),
  attachment: z.any().optional(),
});

export const workCompletionSchema = z.object({
  ...commonFields,
  startDate: requiredDate('กรุณาเลือกช่วงเวลาเริ่มต้น'),
  endDate: requiredDate('กรุณาเลือกช่วงเวลาสิ้นสุด'),
  reviewer: requiredString('กรุณากรอกผู้ตรวจทาน'),
  summary: requiredString('กรุณากรอกสรุปผลการทำงาน'),
});
