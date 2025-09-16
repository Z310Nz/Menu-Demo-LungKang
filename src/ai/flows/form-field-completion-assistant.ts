// src/ai/flows/form-field-completion-assistant.ts
'use server';

/**
 * @fileOverview A form field completion assistant AI agent.
 *
 * - formFieldCompletionAssistant - A function that suggests reasonable values for form fields.
 * - FormFieldCompletionAssistantInput - The input type for the formFieldCompletionAssistant function.
 * - FormFieldCompletionAssistantOutput - The return type for the formFieldCompletionAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FormFieldCompletionAssistantInputSchema = z.object({
  formName: z.string().describe('The name of the form.'),
  fieldName: z.string().describe('The name of the field to complete.'),
  existingValues: z.record(z.any()).optional().describe('Existing values in the form.'),
});
export type FormFieldCompletionAssistantInput = z.infer<typeof FormFieldCompletionAssistantInputSchema>;

const FormFieldCompletionAssistantOutputSchema = z.object({
  suggestedValue: z.string().describe('The suggested value for the field.'),
  confidence: z.number().describe('The confidence level of the suggested value (0-1).'),
});
export type FormFieldCompletionAssistantOutput = z.infer<typeof FormFieldCompletionAssistantOutputSchema>;

export async function formFieldCompletionAssistant(input: FormFieldCompletionAssistantInput): Promise<FormFieldCompletionAssistantOutput> {
  return formFieldCompletionAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'formFieldCompletionAssistantPrompt',
  input: {schema: FormFieldCompletionAssistantInputSchema},
  output: {schema: FormFieldCompletionAssistantOutputSchema},
  prompt: `You are a helpful assistant that suggests reasonable values for form fields in Thai forms.

  The user is currently filling out the form "{{formName}}" and needs assistance with the field "{{fieldName}}".
  Here are the existing values in the form:
  {{#if existingValues}}
  {{#each existingValues}}
  - {{@key}}: {{{this}}}
  {{/each}}
  {{else}}
  No existing values.
  {{/if}}

  Suggest a reasonable value for the field, along with a confidence level (0-1).

  Output in JSON format:
  {
    "suggestedValue": "",
    "confidence": 0.0
  }`,
});

const formFieldCompletionAssistantFlow = ai.defineFlow(
  {
    name: 'formFieldCompletionAssistantFlow',
    inputSchema: FormFieldCompletionAssistantInputSchema,
    outputSchema: FormFieldCompletionAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
