import type { ChatPart } from './types.js';

type ReasoningPart = Extract<ChatPart, { type: 'reasoning' }>;
type ToolPart = Extract<ChatPart, { type: 'tool' }>;

/** An uninterrupted stretch of the agent working: its reasoning and the tools it called. */
export interface Activity {
  kind: 'activity';
  reasoning: ReasoningPart[];
  tools: ToolPart[];
}

/**
 * Agents alternate reasoning and tool calls before answering. Each run of those (until answer
 * text or a custom-rendered part) becomes one activity: one Reasoning block, one row of tools.
 */
export function groupActivity(
  parts: ChatPart[],
  isCustom: (part: ChatPart) => boolean = () => false,
): Array<ChatPart | Activity> {
  const groups: Array<ChatPart | Activity> = [];
  for (const part of parts) {
    const working = (part.type === 'reasoning' || part.type === 'tool') && !isCustom(part);
    if (!working) {
      groups.push(part);
      continue;
    }
    let last = groups.at(-1);
    if (!last || !('kind' in last)) {
      last = { kind: 'activity', reasoning: [], tools: [] };
      groups.push(last);
    }
    if (part.type === 'reasoning') last.reasoning.push(part);
    else last.tools.push(part as ToolPart);
  }
  return groups;
}
