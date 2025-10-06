"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.input = void 0;
const PromptSync = require("prompt-sync");
const prompt = PromptSync({ sigint: true });
const input = (msg) => {
    return prompt(msg);
};
exports.input = input;
