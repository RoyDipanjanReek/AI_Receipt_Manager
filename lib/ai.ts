import OpenAI from "openai";
import { PDFParse } from "pdf-parse";
import { parseExtractedReceipt } from "@/lib/parser";
import {
  buildImageExtractionInput,
  buildPdfExtractionInput,
  buildReceiptSchemaResponseFormat,
  buildTextFallbackExtractionInput,
} from "@/lib/prompts/receipt-extraction";
import type { ExtractedReceipt } from "@/types/receipt";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function extractReceiptDataFromImage(imageDataUrl: string): Promise<ExtractedReceipt> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("Missing OPENAI_API_KEY in environment.");
  }

  const response = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: buildImageExtractionInput(imageDataUrl),
    ...buildReceiptSchemaResponseFormat(),
  });

  return parseResponse(response.output_text);
}

export async function extractReceiptDataFromPdf(pdfBuffer: Buffer): Promise<ExtractedReceipt> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("Missing OPENAI_API_KEY in environment.");
  }

  const pdfBase64 = pdfBuffer.toString("base64");

  try {
    // Primary path: OpenAI handles OCR+vision directly from PDF content.
    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: buildPdfExtractionInput(pdfBase64),
      ...buildReceiptSchemaResponseFormat(),
    });
    return parseResponse(response.output_text);
  } catch {
    // Fallback path: extract text from PDF and parse text with AI.
    const parser = new PDFParse({ data: pdfBuffer });
    const parsedText = await parser.getText();
    const safeText = parsedText.text?.slice(0, 18_000) || "";
    if (!safeText) {
      throw new Error("Could not read PDF text. Try a clearer scan or image receipt.");
    }

    const fallbackResponse = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: buildTextFallbackExtractionInput(safeText),
      ...buildReceiptSchemaResponseFormat(),
    });
    return parseResponse(fallbackResponse.output_text);
  }
}

function parseResponse(structuredText: string) {
  if (!structuredText) {
    throw new Error("AI response was empty.");
  }
  const parsed = JSON.parse(structuredText);
  return parseExtractedReceipt(parsed);
}
