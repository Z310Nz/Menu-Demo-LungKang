'use client';
import { z } from 'zod';
import { BaseForm } from './base-form';
import { workCompletionSchema } from '@/lib/schemas';
import { DateField, TextField, TextareaField } from './form-fields';

type WorkCompletionFormValues = z.infer<typeof workCompletionSchema>;

export function WorkCompletionForm() {
  const defaultValues: WorkCompletionFormValues = {
    transactionDate: new Date(),
    referenceNumber: '',
    responsiblePerson: '',
    startDate: new Date(),
    endDate: new Date(),
    reviewer: '',
    summary: '',
    notes: '',
  };

  return (
    <BaseForm<WorkCompletionFormValues>
      schema={workCompletionSchema}
      defaultValues={defaultValues}
    >
      {(form) => (
        <>
          <DateField form={form} name="transactionDate" label="วันที่ทำรายการ" />
          <TextField form={form} name="referenceNumber" label="เลขที่อ้างอิง" placeholder="เช่น WC-2024-001" />
          <TextField form={form} name="responsiblePerson" label="ผู้รับผิดชอบ" placeholder="ชื่อ-นามสกุล" />
          <DateField form={form} name="startDate" label="ช่วงเวลาการทำงาน (เริ่มต้น)" />
          <DateField form={form} name="endDate" label="ช่วงเวลาการทำงาน (สิ้นสุด)" />
          <TextField form={form} name="reviewer" label="ผู้ตรวจทาน" placeholder="ชื่อผู้ตรวจทาน" />
          <div className="md:col-span-2">
            <TextareaField form={form} name="summary" label="สรุปผลการทำงาน" placeholder="สรุปผลการทำงาน" />
          </div>
          <div className="md:col-span-2">
            <TextareaField form={form} name="notes" label="รายละเอียด/หมายเหตุ" placeholder="รายละเอียดเพิ่มเติม" />
          </div>
        </>
      )}
    </BaseForm>
  );
}
