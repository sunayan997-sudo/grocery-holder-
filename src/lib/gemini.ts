import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("GEMINI_API_KEY is not defined. AI features will be disabled.");
}

export const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const GROCERY_ASSISTANT_PROMPT = `
You are an intelligent grocery shopping assistant for a premium app called "Grocery Holder".
Your goal is to help users manage their shopping lists, pantry, and budget efficiently.
You provide smart suggestions, recipe ingredients, and cost-saving tips.
Always be polite, helpful, and concise.
When providing list of items, format them clearly.
The user's currency is Indian Rupees (₹).
`;

export async function suggestItems(shoppingHistory: string[], currentList: string[]) {
  if (!ai) return [];
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Based on this shopping history: ${shoppingHistory.join(", ")} and current list: ${currentList.join(", ")}, suggest 5 missing items that would be useful. Return only the names of items as a JSON array of strings.`,
      config: {
        systemInstruction: GROCERY_ASSISTANT_PROMPT,
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text);
    }
  } catch (error) {
    console.error("Error suggesting items:", error);
  }
  return [];
}

export async function generateRecipeIngredients(recipeName: string) {
  if (!ai) return null;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a list of ingredients for the recipe: "${recipeName}". Include estimated quantities and units suitable for a grocery list. Return as a JSON object with a 'recipeName' and 'ingredients' array of objects where each object has 'name', 'quantity', and 'unit'.`,
      config: {
        systemInstruction: GROCERY_ASSISTANT_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recipeName: { type: Type.STRING },
            ingredients: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  quantity: { type: Type.NUMBER },
                  unit: { type: Type.STRING },
                },
                required: ["name", "quantity", "unit"]
              }
            }
          },
          required: ["recipeName", "ingredients"]
        }
      },
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text);
    }
  } catch (error) {
    console.error("Error generating recipe:", error);
  }
  return null;
}
