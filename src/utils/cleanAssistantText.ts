export function cleanAssistantText(input: string): string {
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
