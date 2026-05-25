"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cleanAssistantText = cleanAssistantText;
function cleanAssistantText(input) {
    if (!input) {
        return '';
    }
    return input
        .replace(/^\s*\*\s+/gm, '- ')
        .replace(/```[\s\S]*?```/g, '')
        .replace(/`([^`]+)`/g, '$1')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/[ \t]{2,}/g, ' ')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}
