
import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // Injected by environment
const ai = new GoogleGenAI({ apiKey });

const FALLBACK_QUEST = (itemName: string, count: number) => ({
  questName: "Supplies Needed",
  questDescription: `We are running low on supplies. Can you bring me ${count} ${itemName}?`
});

export const generateQuestFlavor = async (itemName: string, count: number, playerLevel: number, profession: string) => {
  // Create a timeout promise that resolves to null after 1000ms
  const timeout = new Promise((resolve) => {
    setTimeout(() => {
      resolve(null);
    }, 1000); 
  });

  const apiCall = async () => {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-flash-lite-latest',
        contents: `Write a 1-sentence fantasy RPG quest request from a town NPC.
        The NPC needs ${count} ${itemName}. 
        The player is a level ${playerLevel} ${profession}.
        Tone: Urgent but friendly.
        Output JSON with 'questName' and 'questDescription'.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              questName: { type: Type.STRING },
              questDescription: { type: Type.STRING },
            }
          }
        }
      });
      
      if (response.text) {
          return JSON.parse(response.text);
      }
      return null;
    } catch (error) {
      console.error("Gemini API Error:", error);
      return null;
    }
  };

  // Race the API call against the timeout
  const result = await Promise.race([apiCall(), timeout]);

  if (!result) {
      // If timeout won or API failed, use fallback immediately
      return FALLBACK_QUEST(itemName, count);
  }
  return result;
};

export const chatWithNPC = async (npcName: string, role: string, lastMessage: string) => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-flash-lite-latest',
            contents: `You are ${npcName}, a ${role} in a fantasy RPG town tavern. 
            The player asks: "${lastMessage}".
            Respond in character. Keep it under 2 sentences. Be flavorful.`,
        });
        return response.text;
    } catch (error) {
        console.error("Gemini Chat Error:", error);
        return "The noise of the tavern drowns out their voice.";
    }
};
