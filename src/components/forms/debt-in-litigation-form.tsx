'use client';
import { z } from 'zod';
import { BaseForm } from './base-form';
import { debtInLitigationSchema } from '@/lib/schemas';
import { DateField, NumberField, SelectField, TextField, TextareaField } from './form-fields';

type DebtInLitigationFormValues = z.infer<typeof debtInLitigationSchema>;

export function DebtInLitigationForm() {
  const defaultValues: DebtInLitigationFormValues = {
    transactionDate: new Date(),
    referenceNumber: '',
    responsiblePerson: '',
    notes: '',
    amount: 0,
    debtorId: '',
    caseStatus: 'ยื่นฟ้อง',
  };

  return (
    <BaseForm<DebtInLitigationFormValues>
      schema={debtInLitigationSchema}
      defaultValues={defaultValues}
    >
      {(form) => (
        <>
          <DateField form={form} name="transactionDate" label="วันที่ทำรายการ" />
          <TextField form={form} name="referenceNumber" label="เลขที่อ้างอิง" placeholder="เช่น DEBT-L-2024-001" />
          <TextField form={form} name="responsiblePerson" label="ผู้รับผิดชอบ" placeholder="ชื่อ-นามสกุล" />
          <NumberField form={form} name="amount" label="จำนวนเงิน" placeholder="0.00" />
          <TextField form={form} name="debtorId" label="รหัสลูกหนี้" placeholder="เช่น D-98765" />
          <SelectField form={form} name="caseStatus" label="สถานะคดี" placeholder="เลือกสถานะ" options={['ยื่นฟ้อง', 'พิจารณา', 'ไกล่เกลี่ย', 'อื่นๆ']} />
          <div className="md:col-span-2">
            <TextareaField form={form} name="notes" label="รายละเอียด/หมายเหตุ" placeholder="รายละเอียดเพิ่มเติม" />
          </div>
        </>
      )}
    </BaseForm>
  );
}
