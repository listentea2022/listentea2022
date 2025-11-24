import { GoogleGenAI } from "@google/genai";
import { AiFusionRequest } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Existing analysis function (kept for fallback or specific checks)
export const analyzeBusinessModel = async (context: string) => {
  try {
    const prompt = `
      作为商业顾问，请简要分析以下模式的风险与机会：
      ${context}
      请使用 Markdown 格式输出，文字颜色要深色以适应浅色背景。
    `;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    return { text: response.text ?? "", sources: [] };
  } catch (error) {
    console.error(error);
    return { text: "Analysis failed.", sources: [] };
  }
};

export const generateExecutionSteps = async () => {
  try {
    const prompt = `Generate a short checklist for a laundry brand launch. Markdown format.`;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    return response.text ?? "";
  } catch (error) {
    console.error(error);
    return "";
  }
};

// NEW: Fusion Function
export const refineStrategyWithAi = async (request: AiFusionRequest): Promise<string> => {
  try {
    const prompt = `
      你通过扮演品牌“净界 (PureScope)”的首席战略官。
      
      当前战略板块：【${request.sectionTitle}】
      原始方案：
      ${request.originalContent}

      用户的修改意见/新想法：
      "${request.userIdeas}"

      任务：
      请将用户的想法深度融合进原始方案中。
      1. 保持专业、高科技、落地的文风。
      2. 不要只是简单拼接，要重新组织逻辑，使之成为一个完整的执行方案。
      3. 输出格式必须是 Markdown。
      4. 重点：确保方案具体可行，包含数字、具体动作。
      
      请直接输出修改后的Markdown内容。
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // Using Flash for speed as per guidelines for text tasks
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Low latency preferred for interactive editing
      }
    });

    return response.text ?? "";
  } catch (error) {
    console.error("Fusion Error:", error);
    throw error;
  }
};