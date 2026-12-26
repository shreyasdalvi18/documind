export type MockDocument = {
  id: string;
  name: string;
  pages: number;
  added: string;
  color: "pink" | "yellow" | "mint" | "blue";
};

export const DEFAULT_DOCUMENTS: MockDocument[] = [
  { id: "bio-notes", name: "BIO 204 Lecture Notes.pdf", pages: 42, added: "Added today", color: "mint" },
  { id: "gatsby", name: "The Great Gatsby — class edition.pdf", pages: 188, added: "Added yesterday", color: "pink" },
  { id: "cell-bio", name: "Cell Biology Unit 3.pdf", pages: 26, added: "Added yesterday", color: "blue" },
  { id: "research", name: "Research Methods cheat sheet.pdf", pages: 9, added: "Added Monday", color: "yellow" },
];

export const CHAT_STARTERS = [
  "Summarize this PDF",
  "List key points",
  "Explain chapter 2 simply",
];

export const DOCUMENT_SOURCE_TEXT =
  "The mitochondrion is a double-membraned organelle that produces most of the energy required by the cell. The inner membrane folds into cristae, increasing the surface area available for ATP production during cellular respiration. Mitochondria also contain their own DNA and ribosomes.";