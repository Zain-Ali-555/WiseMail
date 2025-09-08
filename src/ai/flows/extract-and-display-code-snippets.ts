'use server';
/**
 * @fileOverview Extracts and displays code snippets from emails.
 *
 * - extractAndDisplayCodeSnippets - A function that handles the extraction and display of code snippets from email content.
 * - ExtractAndDisplayCodeSnippetsInput - The input type for the extractAndDisplayCodeSnippets function.
 * - ExtractAndDisplayCodeSnippetsOutput - The return type for the extractAndDisplayCodeSnippets function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractAndDisplayCodeSnippetsInputSchema = z.object({
  emailBody: z.string().describe('The HTML body of the email to extract code snippets from.'),
});
export type ExtractAndDisplayCodeSnippetsInput = z.infer<
  typeof ExtractAndDisplayCodeSnippetsInputSchema
>;

const ExtractAndDisplayCodeSnippetsOutputSchema = z.object({
  codeSnippets: z
    .array(z.string())
    .describe('An array of code snippets extracted from the email.'),
});

export type ExtractAndDisplayCodeSnippetsOutput = z.infer<
  typeof ExtractAndDisplayCodeSnippetsOutputSchema
>;

export async function extractAndDisplayCodeSnippets(
  input: ExtractAndDisplayCodeSnippetsInput
): Promise<ExtractAndDisplayCodeSnippetsOutput> {
  return extractAndDisplayCodeSnippetsFlow(input);
}

const extractCodeSnippetsPrompt = ai.definePrompt({
  name: 'extractCodeSnippetsPrompt',
  input: {schema: ExtractAndDisplayCodeSnippetsInputSchema},
  output: {schema: ExtractAndDisplayCodeSnippetsOutputSchema},
  prompt: `You are an expert at extracting code snippets from email bodies.\n\n  Given the following email body, extract all code snippets.  Respond with a JSON array of strings where each string is a code snippet.\n\n  Email Body: {{{emailBody}}}`,
});

const extractAndDisplayCodeSnippetsFlow = ai.defineFlow(
  {
    name: 'extractAndDisplayCodeSnippetsFlow',
    inputSchema: ExtractAndDisplayCodeSnippetsInputSchema,
    outputSchema: ExtractAndDisplayCodeSnippetsOutputSchema,
  },
  async input => {
    const {output} = await extractCodeSnippetsPrompt(input);
    return output!;
  }
);
