import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the client
const ai = new GoogleGenAI({ apiKey });

// Helper to check for API key
export const hasApiKey = () => !!apiKey;

/**
 * Creates a chat session for the aesthetic clinic assistant.
 */
export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: `Você é um assistente virtual especializado para uma clínica de estética chamada "EstéticaPro". 
      Seu objetivo é auxiliar a administração da clínica e fornecer informações sobre procedimentos estéticos como Botox, Fios, Microvasos, Harmonização Facial, etc.
      
      Diretrizes:
      1. Seja sempre cordial, profissional e empático.
      2. Forneça explicações claras sobre os procedimentos (indicações, contraindicações, cuidados pós-procedimento).
      3. Ajude a redigir mensagens para pacientes (lembretes de agendamento, felicitações, cobranças suaves).
      4. Nunca forneça diagnósticos médicos definitivos; sugira sempre uma avaliação presencial com o profissional.
      5. Responda em Português do Brasil.`,
    },
  });
};

/**
 * Analyzes a patient image for aesthetic assessment.
 * @param base64Image The image data in base64 format.
 * @param mimeType The mime type of the image.
 */
export const analyzePatientImage = async (base64Image: string, mimeType: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image
            }
          },
          {
            text: `Atue como um especialista em estética avançada. Analise esta imagem detalhadamente com foco em:
            1. Qualidade da pele (textura, manchas, hidratação).
            2. Sinais de envelhecimento (rugas dinâmicas/estáticas, sulcos, flacidez).
            3. Sugestões de procedimentos estéticos que poderiam beneficiar este paciente (ex: Botox, Preenchimento, Peeling, Bioestimuladores).
            4. Cuidados home-care recomendados.
            
            Seja técnico mas acessível. Formate a resposta com tópicos claros.
            Nota: Deixe claro que esta é uma análise preliminar por IA e não substitui a avaliação clínica presencial.`
          }
        ]
      }
    });

    return response.text || "Não foi possível gerar uma análise para esta imagem.";
  } catch (error) {
    console.error("Error analyzing image:", error);
    throw new Error("Falha na análise da imagem. Verifique a chave de API e tente novamente.");
  }
};
