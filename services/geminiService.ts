import { GoogleGenAI } from "@google/genai";
import { MODEL_NAME } from '../constants';
import { GeneratedResult } from '../types';

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data url prefix (e.g. "data:image/png;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
};

export const generateRetrofitImage = async (
  imageA: File,
  imageB: File | null,
  detailingPrompt: string
): Promise<GeneratedResult> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found in environment variables");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const base64A = await fileToBase64(imageA);
    const base64B = imageB ? await fileToBase64(imageB) : null;

    let prompt = "";
    const parts: any[] = [];

    if (base64B) {
      // Logic with Material Reference
      prompt = `
      ROLE: Architectural Visualizer.
      TASK: Retrofit the building facade shown in the FIRST image (Target Geometry) using the material style shown in the SECOND image (Material Reference).
      
      STRICT CONSTRAINTS:
      - PRESERVE GEOMETRY: Do not change perspective, windows (unless instructed otherwise), or the structural layout of the FIRST image.
      - PRESERVE CONTEXT: Keep street, sky, and neighbors identical to the FIRST image.
      - REMOVE DAMAGE: The final facade must look pristine and newly constructed. Completely cover or repair any broken, dirty, cracks, peeling paint, or aged surfaces from the original image. The old facade texture should be replaced entirely by the new material.
      
      DETAILING INSTRUCTIONS:
      ${detailingPrompt}
      
      OUTPUT: A single photorealistic 8k render of the retrofitted building.
      `;
      
      parts.push({ text: prompt });
      parts.push({ inlineData: { mimeType: imageA.type, data: base64A } });
      parts.push({ inlineData: { mimeType: imageB!.type, data: base64B } });
      
    } else {
      // Logic without Material Reference (Prompt driven)
      prompt = `
      ROLE: Architectural Visualizer.
      TASK: Retrofit the building facade shown in the provided image (Target Geometry).
      
      DESIGN DIRECTION:
      Since no reference material image was provided, you must strictly follow the DETAILING INSTRUCTIONS below to determine the material palette and style.
      If the detailing instructions do not specify a main wall material, use a clean, modern white silicone render by default.
      
      STRICT CONSTRAINTS:
      - PRESERVE GEOMETRY: Do not change perspective, windows (unless instructed otherwise), or the structural layout of the image.
      - PRESERVE CONTEXT: Keep street, sky, and neighbors identical to the original image.
      - REMOVE DAMAGE: The final facade must look pristine and newly constructed. Repair all cracks, dirt, and aging.
      
      DETAILING INSTRUCTIONS:
      ${detailingPrompt}
      
      OUTPUT: A single photorealistic 8k render of the retrofitted building.
      `;

      parts.push({ text: prompt });
      parts.push({ inlineData: { mimeType: imageA.type, data: base64A } });
    }

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: { parts }
    });

    let generatedImageUrl: string | null = null;
    let generatedText: string | null = null;

    if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          generatedImageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        } else if (part.text) {
          generatedText = part.text;
        }
      }
    }

    return {
      imageUrl: generatedImageUrl,
      text: generatedText
    };

  } catch (error) {
    console.error("Error generating retrofit:", error);
    throw error;
  }
};