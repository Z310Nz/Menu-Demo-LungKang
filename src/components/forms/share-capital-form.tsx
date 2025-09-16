'use client';
import { useEffect } from 'react';
import { z } from 'zod';
import { BaseForm } from './base-form';
import { shareCapitalSchema } from '@/lib/schemas';
import { DateField, NumberField, ReadonlyField, TextField, TextareaField } from './form-fields';

type ShareCapitalFormValues = z.infer<typeof shareCapitalSchema>;

export function ShareCapitalForm() {
  const defaultValues: ShareCapitalFormValues = {
    transactionDate: new Date(),
    referenceNumber: '',
    responsiblePerson: '',
    notes: '',
    memberId: '',
    shares: 0,
    shareValue: 0,
    totalValue: 0,
  };

  return (
    <BaseForm<ShareCapitalFormValues>
      schema={shareCapitalSchema}
      defaultValues={defaultValues}
    >
      {(form) => {
        const { watch, setValue } = form;
        const shares = watch('shares');
        const shareValue = watch('shareValue');

        useEffect(() => {
          setValue('totalValue', (shares || 0) * (shareValue || 0));
        }, [shares, shareValue, setValue]);

        return (
          <>
            <DateField form={form} name="transactionDate" label="วันที่ทำรายการ" />
            <TextField form={form} name="referenceNumber" label="เลขที่อ้างอิง" placeholder="เช่น SC-2024-001" />
            <TextField form={form} name="responsiblePerson" label="ผู้รับผิดชอบ" placeholder="ชื่อ-นามสกุล" />
            <TextField form={form} name="memberId" label="เลขสมาชิก" placeholder="เช่น M-12345" />
            <NumberField form={form} name="shares" label="จำนวนหุ้น" placeholder="0" />
            <NumberField form={form} name="shareValue" label="มูลค่าหุ้นต่อหน่วย" placeholder="0.00" />
            <ReadonlyField form={form} name="totalValue" label="รวมมูลค่า" />
            <div className="md:col-span-2">
              <TextareaField form={form} name="notes" label="รายละเอียด/หมายเหตุ" placeholder="รายละเอียดเพิ่มเติม" />
            </div>
          </>
        );
      }}
    </BaseForm>
  );
}
