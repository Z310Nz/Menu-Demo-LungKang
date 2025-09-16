'use client';
import { z } from 'zod';
import { BaseForm } from './base-form';
import { hirePurchaseSchema } from '@/lib/schemas';
import { DateField, NumberField, TextField, TextareaField } from './form-fields';

type HirePurchaseFormValues = z.infer<typeof hirePurchaseSchema>;

export function HirePurchaseForm() {
  const defaultValues: HirePurchaseFormValues = {
    transactionDate: new Date(),
    referenceNumber: '',
    responsiblePerson: '',
    notes: '',
    amount: 0,
    contractNumber: '',
    counterparty: '',
    totalInstallments: 0,
    paidInstallments: 0,
    nextDueDate: new Date(),
  };

  return (
    <BaseForm<HirePurchaseFormValues>
      schema={hirePurchaseSchema}
      defaultValues={defaultValues}
    >
      {(form) => (
        <>
          <DateField form={form} name="transactionDate" label="วันที่ทำรายการ" />
          <TextField form={form} name="referenceNumber" label="เลขที่อ้างอิง" placeholder="เช่น HP-2024-001" />
          <TextField form={form} name="responsiblePerson" label="ผู้รับผิดชอบ" placeholder="ชื่อ-นามสกุล" />
          <NumberField form={form} name="amount" label="จำนวนเงิน" placeholder="0.00" />
          <TextField form={form} name="contractNumber" label="เลขสัญญา" placeholder="เช่น HP-A-123" />
          <TextField form={form} name="counterparty" label="คู่สัญญา" placeholder="ชื่อคู่สัญญา" />
          <NumberField form={form} name="totalInstallments" label="งวดทั้งหมด" placeholder="เช่น 60" />
          <NumberField form={form} name="paidInstallments" label="งวดที่ชำระแล้ว" placeholder="เช่น 12" />
          <DateField form={form} name="nextDueDate" label="วันที่ครบกำหนดงวดถัดไป" />
          <div className="md:col-span-2">
            <TextareaField form={form} name="notes" label="รายละเอียด/หมายเหตุ" placeholder="รายละเอียดเพิ่มเติม" />
          </div>
        </>
      )}
    </BaseForm>
  );
}
