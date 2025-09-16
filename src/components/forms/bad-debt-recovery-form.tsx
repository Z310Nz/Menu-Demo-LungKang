'use client';
import { z } from 'zod';
import { BaseForm } from './base-form';
import { badDebtRecoverySchema } from '@/lib/schemas';
import { DateField, NumberField, SelectField, TextField, TextareaField } from './form-fields';

type BadDebtRecoveryFormValues = z.infer<typeof badDebtRecoverySchema>;

export function BadDebtRecoveryForm() {
  const defaultValues: BadDebtRecoveryFormValues = {
    transactionDate: new Date(),
    referenceNumber: '',
    responsiblePerson: '',
    notes: '',
    debtorId: '',
    recoveryMethod: 'เงินสด',
    recoveredAmount: 0,
  };

  return (
    <BaseForm<BadDebtRecoveryFormValues>
      schema={badDebtRecoverySchema}
      defaultValues={defaultValues}
    >
      {(form) => (
        <>
          <DateField form={form} name="transactionDate" label="วันที่ทำรายการ" />
          <TextField form={form} name="referenceNumber" label="เลขที่อ้างอิง" placeholder="เช่น BDR-2024-001" />
          <TextField form={form} name="responsiblePerson" label="ผู้รับผิดชอบ" placeholder="ชื่อ-นามสกุล" />
          <TextField form={form} name="debtorId" label="รหัสลูกหนี้" placeholder="เช่น D-54321" />
          <SelectField form={form} name="recoveryMethod" label="วิธีรับคืน" placeholder="เลือกวิธีรับคืน" options={['เงินสด', 'โอน', 'หักกลบ', 'อื่นๆ']} />
          <NumberField form={form} name="recoveredAmount" label="ยอดที่รับคืน" placeholder="0.00" />
          <div className="md:col-span-2">
            <TextareaField form={form} name="notes" label="รายละเอียด/หมายเหตุ" placeholder="รายละเอียดเพิ่มเติม" />
          </div>
        </>
      )}
    </BaseForm>
  );
}
