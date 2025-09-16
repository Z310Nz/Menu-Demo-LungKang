'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type UseFormReturn, type FieldValues, type SubmitHandler } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface BaseFormProps<T extends FieldValues> {
  schema: z.ZodType<T>;
  defaultValues: T;
  children: (form: UseFormReturn<T>) => ReactNode;
}

export function BaseForm<T extends FieldValues>({
  schema,
  defaultValues,
  children,
}: BaseFormProps<T>) {
  const form = useForm<T>({
    resolver: zodResolver(schema),
    defaultValues,
  });
  const { toast } = useToast();
  const router = useRouter();

  const onSubmit: SubmitHandler<T> = (data) => {
    console.log(data);
    toast({
      title: 'สำเร็จ',
      description: 'ต้นแบบเท่านั้น – ไม่มีการบันทึกข้อมูล',
    });
  };

  const onReset = () => {
    form.reset(defaultValues);
     toast({
      title: 'ล้างค่า',
      description: 'ข้อมูลในฟอร์มถูกล้างแล้ว',
      variant: 'default',
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2">
            {children(form)}
        </div>

        <div className="flex justify-end space-x-4">
          <Button type="button" variant="secondary" onClick={onReset}>
            ล้างค่า
          </Button>
          <Button type="button" variant="ghost" onClick={() => router.back()}>
            ย้อนกลับ
          </Button>
          <Button type="submit" className="bg-primary hover:bg-primary/90">บันทึก</Button>
        </div>
      </form>
    </Form>
  );
}
