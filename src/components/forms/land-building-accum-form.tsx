'use client';
import { z } from 'zod';
import { BaseForm } from './base-form';
import { landBuildingAccumSchema } from '@/lib/schemas';
import { DateField, NumberField, SelectField, TextField, TextareaField } from './form-fields';

type LandBuildingAccumFormValues = z.infer<typeof landBuildingAccumSchema>;

export function LandBuildingAccumForm() {
  const defaultValues: LandBuildingAccumFormValues = {
    transactionDate: new Date(),
    referenceNumber: '',
    responsiblePerson: '',
    notes: '',
    assetNumber: '',
    assetType: 'ที่ดิน',
    originalValue: 0,
    accumulatedDepreciation: 0,
    location: '',
  };

  return (
    <BaseForm<LandBuildingAccumFormValues>
      schema={landBuildingAccumSchema}
      defaultValues={defaultValues}
    >
      {(form) => (
        <>
          <DateField form={form} name="transactionDate" label="วันที่ทำรายการ" />
          <TextField form={form} name="referenceNumber" label="เลขที่อ้างอิง" placeholder="เช่น ASSET-2024-001" />
          <TextField form={form} name="responsiblePerson" label="ผู้รับผิดชอบ" placeholder="ชื่อ-นามสกุล" />
          <TextField form={form} name="assetNumber" label="เลขที่ทรัพย์สิน" placeholder="เช่น L-001" />
          <SelectField form={form} name="assetType" label="ประเภททรัพย์สิน" placeholder="เลือกประเภท" options={['ที่ดิน', 'อาคาร', 'ปรับปรุง']} />
          <NumberField form={form} name="originalValue" label="มูลค่าทุนเดิม" placeholder="0.00" />
          <NumberField form={form} name="accumulatedDepreciation" label="ค่าเสื่อมสะสม" placeholder="0.00" />
          <div className="md:col-span-2">
            <TextField form={form} name="location" label="สถานที่ตั้ง" placeholder="ที่อยู่ของทรัพย์สิน" />
          </div>
          <div className="md:col-span-2">
            <TextareaField form={form} name="notes" label="รายละเอียด/หมายเหตุ" placeholder="รายละเอียดเพิ่มเติม" />
          </div>
        </>
      )}
    </BaseForm>
  );
}
