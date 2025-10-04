import PromptSync from "prompt-sync";

const prompt = PromptSync({ sigint: true });

export function input (message: string): string {
    return prompt(message);
}