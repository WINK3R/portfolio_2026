/** Une suite d'étapes affichée sous forme de schéma. */
export type Diagram = {
  title: string;
  /** Des cas indépendants : ils s'affichent sans flèche entre eux. */
  parallel?: boolean;
  steps: { title: string; text: string }[];
  caption?: string;
};

export type CodeSample = {
  title: string;
  source: string;
  lines: string[];
  explanation: string[];
};

export type Illustration = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

/** Un sous-titre suivi de ses paragraphes, avec des preuves facultatives. */
export type TextBlock = {
  title?: string;
  paragraphs: string[];
  diagram?: Diagram;
  codeExcerpts?: CodeSample[];
  images?: Illustration[];
};
