'use client';
import { z } from 'zod';
import { BaseForm } from './base-form';
import { balanceConfirmationSchema } from '@/lib/schemas';
import { DateField, FileField, NumberField, SelectField, TextField, TextareaField } from './form-fields';

type BalanceConfirmationFormValues = z.infer<typeof balanceConfirmationSchema>;

export function BalanceConfirmationForm() {
  const defaultValues: BalanceConfirmationFormValues = {
    transactionDate: new Date(),
    referenceNumber: '',
    responsiblePerson: '',
    notes: '',
    partner: '',
    confirmedBalance: 0,
    confirmationStatus: 'รอตอบกลับ',
  };

  return (
    <BaseForm<BalanceConfirmationFormValues>
      schema={balanceConfirmationSchema}
      defaultValues={defaultValues}
    >
      {(form) => (
        <>
          <DateField form={form} name="transactionDate" label="วันที่ทำรายการ" />
          <TextField form={form} name="referenceNumber" label="เลขที่อ้างอิง" placeholder="เช่น BC-2024-001" />
          <TextField form={form} name="responsiblePerson" label="ผู้รับผิดชอบ" placeholder="ชื่อ-นามสกุล" />
          <TextField form={form} name="partner" label="คู่ค้า/ลูกหนี้/เจ้าหนี้" placeholder="ชื่อคู่ค้า" />
          <NumberField form={form} name="confirmedBalance" label="ยอดที่ยืนยัน" placeholder="0.00" />
          <SelectField form={form} name="confirmationStatus" label="สถานะการยืนยัน" placeholder="เลือกสถานะ" options={['ยืนยันแล้ว', 'ไม่ตรง', 'รอตอบกลับ']} />
          <FileField form={form} name="attachment" label="ไฟล์แนบหลักฐาน" />
          <div className="md:col-span-2">
            <TextareaField form={form} name="notes" label="รายละเอียด/หมายเหตุ" placeholder="รายละเอียดเพิ่มเติม" />
          </div>
        </>
      )}
    </BaseForm>
  );
}
