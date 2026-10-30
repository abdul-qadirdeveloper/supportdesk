import "dotenv/config";
import Anthropic from "@anthropic-ai/sdk";

export const client = new Anthropic();

export const MODELS = {
  haiku: "claude-haiku-5-5",
  sonnet: "claude-sonnet-5-5",
  opus: "claude-opus-5-5",
  fable: "claude-fable-5-1",
} as const;

export type ModelId = (typeof MODELS)[keyof typeof MODELS];