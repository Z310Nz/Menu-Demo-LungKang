'use client';
import { useEffect } from 'react';
import { z } from 'zod';
import { BaseForm } from './base-form';
import { vatSummarySchema } from '@/lib/schemas';
import { DateField, NumberField, ReadonlyField, SelectField, TextField, TextareaField } from './form-fields';

type VatSummaryFormValues = z.infer<typeof vatSummarySchema>;

export function VatSummaryForm() {
  const defaultValues: VatSummaryFormValues = {
    transactionDate: new Date(),
    referenceNumber: '',
    responsiblePerson: '',
    notes: '',
    amount: 0,
    taxBase: 0,
    taxType: 'ภาษีขาย',
    taxRate: '7%',
    customTaxRate: undefined,
    taxAmount: 0,
  };

  return (
    <BaseForm<VatSummaryFormValues>
      schema={vatSummarySchema}
      defaultValues={defaultValues}
    >
      {(form) => {
        const { watch, setValue } = form;
        const taxBase = watch('taxBase');
        const taxRate = watch('taxRate');
        const customTaxRate = watch('customTaxRate');
        
        useEffect(() => {
          let rate = 0;
          if (taxRate === '7%') rate = 0.07;
          else if (taxRate === 'กำหนดเอง' && customTaxRate) rate = customTaxRate / 100;
          
          setValue('taxAmount', (taxBase || 0) * rate);
        }, [taxBase, taxRate, customTaxRate, setValue]);

        return (
          <>
            <DateField form={form} name="transactionDate" label="วันที่ทำรายการ" />
            <TextField form={form} name="referenceNumber" label="เลขที่อ้างอิง" placeholder="เช่น INV-2024-001" />
            <TextField form={form} name="responsiblePerson" label="ผู้รับผิดชอบ" placeholder="ชื่อ-นามสกุล" />
            <NumberField form={form} name="amount" label="จำนวนเงิน" placeholder="0.00" />
            <NumberField form={form} name="taxBase" label="ฐานภาษี" placeholder="0.00" />
            <SelectField form={form} name="taxType" label="ประเภทภาษี" placeholder="เลือกประเภทภาษี" options={['ภาษีขาย', 'ภาษีซื้อ']} />
            <SelectField form={form} name="taxRate" label="อัตราภาษี" placeholder="เลือกอัตราภาษี" options={['0%', '7%', 'กำหนดเอง']} />
            {watch('taxRate') === 'กำหนดเอง' && (
              <NumberField form={form} name="customTaxRate" label="อัตราภาษีกำหนดเอง (%)" placeholder="เช่น 10" />
            )}
            <ReadonlyField form={form} name="taxAmount" label="จำนวนภาษี" />
            <div className="md:col-span-2">
              <TextareaField form={form} name="notes" label="รายละเอียด/หมายเหตุ" placeholder="รายละเอียดเพิ่มเติม" />
            </div>
          </>
        );
      }}
    </BaseForm>
  );
}
