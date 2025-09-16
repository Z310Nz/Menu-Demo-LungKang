'use client';
import { z } from 'zod';
import { BaseForm } from './base-form';
import { depositReceivedSchema } from '@/lib/schemas';
import { DateField, NumberField, SelectField, TextField, TextareaField } from './form-fields';

type DepositReceivedFormValues = z.infer<typeof depositReceivedSchema>;

export function DepositReceivedForm() {
  const defaultValues: DepositReceivedFormValues = {
    transactionDate: new Date(),
    referenceNumber: '',
    responsiblePerson: '',
    notes: '',
    amount: 0,
    depositor: '',
    paymentMethod: 'เงินสด',
    refundDate: new Date(),
  };

  return (
    <BaseForm<DepositReceivedFormValues>
      schema={depositReceivedSchema}
      defaultValues={defaultValues}
    >
      {(form) => (
        <>
          <DateField form={form} name="transactionDate" label="วันที่ทำรายการ" />
          <TextField form={form} name="referenceNumber" label="เลขที่อ้างอิง" placeholder="เช่น DEP-2024-001" />
          <TextField form={form} name="responsiblePerson" label="ผู้รับผิดชอบ" placeholder="ชื่อ-นามสกุล" />
          <NumberField form={form} name="amount" label="จำนวนเงิน" placeholder="0.00" />
          <TextField form={form} name="depositor" label="ผู้ฝาก" placeholder="ชื่อผู้ฝาก" />
          <SelectField form={form} name="paymentMethod" label="วิธีรับเงิน" placeholder="เลือกวิธีรับเงิน" options={['เงินสด', 'โอน', 'เช็ค']} />
          <DateField form={form} name="refundDate" label="กำหนดคืนเงิน" />
          <div className="md:col-span-2">
            <TextareaField form={form} name="notes" label="รายละเอียด/หมายเหตุ" placeholder="รายละเอียดเพิ่มเติม" />
          </div>
        </>
      )}
    </BaseForm>
  );
}
