'use client';
import { z } from 'zod';
import { BaseForm } from './base-form';
import { emergencySchema } from '@/lib/schemas';
import { DateField, NumberField, SelectField, TextField, TextareaField } from './form-fields';

type EmergencyFormValues = z.infer<typeof emergencySchema>;

export function EmergencyForm() {
  const defaultValues: EmergencyFormValues = {
    transactionDate: new Date(),
    referenceNumber: '',
    responsiblePerson: '',
    notes: '',
    amount: 0,
    emergencyType: '',
    paymentChannel: 'เงินสด',
  };

  return (
    <BaseForm<EmergencyFormValues>
      schema={emergencySchema}
      defaultValues={defaultValues}
    >
      {(form) => (
        <>
          <DateField form={form} name="transactionDate" label="วันที่ทำรายการ" />
          <TextField form={form} name="referenceNumber" label="เลขที่อ้างอิง" placeholder="เช่น EMG-2024-001" />
          <TextField form={form} name="responsiblePerson" label="ผู้รับผิดชอบ" placeholder="ชื่อ-นามสกุล" />
          <NumberField form={form} name="amount" label="จำนวนเงิน" placeholder="0.00" />
          <TextField form={form} name="emergencyType" label="ประเภทเหตุฉุกเฉิน" placeholder="เช่น น้ำท่วม, ไฟไหม้" />
          <SelectField form={form} name="paymentChannel" label="ช่องทางรับจ่าย" placeholder="เลือกช่องทาง" options={['เงินสด', 'โอน', 'เช็ค']} />
          <div className="md:col-span-2">
            <TextareaField form={form} name="notes" label="รายละเอียด/หมายเหตุ" placeholder="รายละเอียดเพิ่มเติม" />
          </div>
        </>
      )}
    </BaseForm>
  );
}
