export interface EditorOperation {
  range?: { start: number; end: number };
  text: string;
  replacementType: "insert" | "replace";
}

export function textToInsertOperation(text: string): EditorOperation {
  return { text, replacementType: "insert" };
}
