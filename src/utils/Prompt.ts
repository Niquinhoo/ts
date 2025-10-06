import PromptSync = require("prompt-sync");

const prompt = PromptSync({ sigint: true });

export const input = (msg: string): string => {
    return prompt(msg) as string;
};