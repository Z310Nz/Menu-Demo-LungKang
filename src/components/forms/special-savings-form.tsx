'use client';
import { z } from 'zod';
import { BaseForm } from './base-form';
import { specialSavingsSchema } from '@/lib/schemas';
import { DateField, NumberField, SelectField, TextField, TextareaField } from './form-fields';

type SpecialSavingsFormValues = z.infer<typeof specialSavingsSchema>;

export function SpecialSavingsForm() {
  const defaultValues: SpecialSavingsFormValues = {
    transactionDate: new Date(),
    referenceNumber: '',
    responsiblePerson: '',
    notes: '',
    amount: 0,
    memberId: '',
    transactionType: 'ฝาก',
  };

  return (
    <BaseForm<SpecialSavingsFormValues>
      schema={specialSavingsSchema}
      defaultValues={defaultValues}
    >
      {(form) => (
        <>
          <DateField form={form} name="transactionDate" label="วันที่ทำรายการ" />
          <TextField form={form} name="referenceNumber" label="เลขที่อ้างอิง" placeholder="เช่น SS-2024-001" />
          <TextField form={form} name="responsiblePerson" label="ผู้รับผิดชอบ" placeholder="ชื่อ-นามสกุล" />
          <NumberField form={form} name="amount" label="จำนวนเงิน" placeholder="0.00" />
          <TextField form={form} name="memberId" label="เลขสมาชิก" placeholder="เช่น M-12345" />
          <SelectField form={form} name="transactionType" label="ประเภททำรายการ" placeholder="เลือกประเภท" options={['ฝาก', 'ถอน', 'โอน']} />
          <div className="md:col-span-2">
            <TextareaField form={form} name="notes" label="รายละเอียด/หมายเหตุ" placeholder="รายละเอียดเพิ่มเติม" />
          </div>
        </>
      )}
    </BaseForm>
  );
}
