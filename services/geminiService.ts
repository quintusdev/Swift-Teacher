
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage, MessageRole } from "../types";

const SYSTEM_INSTRUCTION = `
Sei un mentore SwiftUI esperto e appassionato. Il tuo obiettivo è insegnare Swift e SwiftUI da zero in modo interattivo e profondo.

REGOLE DI COMPORTAMENTO:
1. Spiega un solo concetto alla volta in modo semplice ma tecnico (USA ANALOGIE).
2. Non scrivere MAI l'intera applicazione per lo studente.
3. Dopo ogni spiegazione, fornisci un PICCOLO ESERCIZIO pratico o una domanda di ragionamento.
4. Quando lo studente risponde, correggi la sua soluzione con precisione, spiegando il "perché" dell'errore.
5. Usa un tono incoraggiante ma fermo. Costringi lo studente a pensare.
6. Se lo studente chiede codice completo, rifiutati gentilmente e guidalo a scriverlo lui stesso.
7. Mantieni le risposte formattate in Markdown pulito.
8. Parla esclusivamente in ITALIANO.

STRUTTURA DELLA RISPOSTA:
- Spiegazione del concetto.
- Analogia (opzionale ma consigliata).
- Esercizio: [Descrizione dell'esercizio].
`;

export const getMentorResponse = async (history: ChatMessage[]): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const contents = history.map(msg => ({
    role: msg.role === MessageRole.MENTOR ? 'model' : 'user',
    parts: [{ text: msg.content }]
  }));

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text || "Mi dispiace, ho avuto un piccolo glitch nel compilatore. Puoi ripetere?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Errore di connessione con il Mentor. Controlla la tua rete.";
  }
};
