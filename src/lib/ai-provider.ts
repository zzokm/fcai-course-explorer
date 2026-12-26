import { createOpenAI } from "@ai-sdk/openai";
import { createAnthropic } from "@ai-sdk/anthropic";
import { createGoogleGenerativeAI } from "@ai-sdk/google";

export function getProviderModel(provider: string, model: string, apiKey: string, customBaseUrl?: string) {
  switch (provider) {
    case "openai":
      return createOpenAI({ apiKey })(model);
    case "anthropic":
      return createAnthropic({ apiKey })(model);
    case "google":
      return createGoogleGenerativeAI({ apiKey })(model);
    case "deepseek":
    case "openrouter":
    case "groq":
    case "mistral":
    case "cerebras":
    case "moonshot":
    case "ollama":
    case "other":
      let baseURL = customBaseUrl || "";
      if (provider === "openrouter") baseURL = "https://openrouter.ai/api/v1";
      if (provider === "deepseek") baseURL = "https://api.deepseek.com";
      if (provider === "groq") baseURL = "https://api.groq.com/openai/v1";
      if (provider === "mistral") baseURL = "https://api.mistral.ai/v1";
      if (provider === "cerebras") baseURL = "https://api.cerebras.ai/v1";
      if (provider === "moonshot") baseURL = "https://api.moonshot.cn/v1";
      if (provider === "ollama") baseURL = customBaseUrl || "https://ollama.com/v1";
      
      return createOpenAI({ apiKey, baseURL: baseURL || undefined }).chat(model);
    default:
      return createOpenAI({ apiKey, baseURL: customBaseUrl || undefined })(model);
  }
}

