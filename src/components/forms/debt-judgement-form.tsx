'use client';
import { z } from 'zod';
import { BaseForm } from './base-form';
import { debtJudgementSchema } from '@/lib/schemas';
import { DateField, NumberField, TextField, TextareaField } from './form-fields';

type DebtJudgementFormValues = z.infer<typeof debtJudgementSchema>;

export function DebtJudgementForm() {
  const defaultValues: DebtJudgementFormValues = {
    transactionDate: new Date(),
    referenceNumber: '',
    responsiblePerson: '',
    notes: '',
    debtorId: '',
    judgementDate: new Date(),
    judgementAmount: 0,
    paymentPlan: '',
  };

  return (
    <BaseForm<DebtJudgementFormValues>
      schema={debtJudgementSchema}
      defaultValues={defaultValues}
    >
      {(form) => (
        <>
          <DateField form={form} name="transactionDate" label="วันที่ทำรายการ" />
          <TextField form={form} name="referenceNumber" label="เลขที่อ้างอิง" placeholder="เช่น DEBT-J-2024-001" />
          <TextField form={form} name="responsiblePerson" label="ผู้รับผิดชอบ" placeholder="ชื่อ-นามสกุล" />
          <TextField form={form} name="debtorId" label="รหัสลูกหนี้" placeholder="เช่น D-98765" />
          <DateField form={form} name="judgementDate" label="วันที่คำพิพากษา" />
          <NumberField form={form} name="judgementAmount" label="ยอดตามคำพิพากษา" placeholder="0.00" />
          <div className="md:col-span-2">
            <TextareaField form={form} name="paymentPlan" label="แผนการชำระ" placeholder="รายละเอียดแผนการชำระหนี้" />
          </div>
          <div className="md:col-span-2">
            <TextareaField form={form} name="notes" label="รายละเอียด/หมายเหตุ" placeholder="รายละเอียดเพิ่มเติม" />
          </div>
        </>
      )}
    </BaseForm>
  );
}
