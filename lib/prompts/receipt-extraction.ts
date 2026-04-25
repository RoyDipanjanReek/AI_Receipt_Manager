export const RECEIPT_EXTRACTION_PROMPT = `Extract structured data from this receipt. Return JSON with:
store_name, date, items (name, price), total, tax.
If something is missing, return null.`;

export function buildImageExtractionInput(imageDataUrl: string) {
  return [
    {
      role: "user",
      content: [
        {
          type: "input_text",
          text: RECEIPT_EXTRACTION_PROMPT,
        },
        {
          type: "input_image",
          image_url: imageDataUrl,
        },
      ],
    },
  ] as const;
}

export function buildPdfExtractionInput(pdfBase64: string) {
  return [
    {
      role: "user",
      content: [
        {
          type: "input_text",
          text: RECEIPT_EXTRACTION_PROMPT,
        },
        {
          type: "input_file",
          file_data: `data:application/pdf;base64,${pdfBase64}`,
          filename: "receipt.pdf",
        } as never,
      ],
    },
  ] as const;
}

export function buildTextFallbackExtractionInput(receiptText: string) {
  return [
    {
      role: "user",
      content: [
        {
          type: "input_text",
          text: `${RECEIPT_EXTRACTION_PROMPT}

Receipt text:
${receiptText}`,
        },
      ],
    },
  ] as const;
}

export function buildReceiptSchemaResponseFormat() {
  return {
    text: {
      format: {
        type: "json_schema",
        name: "receipt_data",
        strict: true,
        schema: {
          type: "object",
          properties: {
            store_name: { type: ["string", "null"] },
            date: { type: ["string", "null"] },
            items: {
              type: ["array", "null"],
              items: {
                type: "object",
                properties: {
                  name: { type: ["string", "null"] },
                  price: { type: ["number", "null"] },
                },
                required: ["name", "price"],
                additionalProperties: false,
              },
            },
            total: { type: ["number", "null"] },
            tax: { type: ["number", "null"] },
          },
          required: ["store_name", "date", "items", "total", "tax"],
          additionalProperties: false,
        },
      },
    },
  } as const;
}
