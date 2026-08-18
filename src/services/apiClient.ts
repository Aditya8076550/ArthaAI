import { BusinessProfile, AnalysisResult } from "../types";
import { generateRAGAnalysis } from "./ragEngine";

export async function analyzeBusinessProfile(profile: BusinessProfile): Promise<AnalysisResult> {
  try {
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profile }),
    });

    if (res.ok) {
      const data: AnalysisResult = await res.json();
      return data;
    }
  } catch (err) {
    console.warn("Backend API request failed, falling back to client-side RAG engine:", err);
  }

  // Fallback to verified local RAG engine (zero dependency, guaranteed pitch demo reliability)
  return generateRAGAnalysis(profile);
}
