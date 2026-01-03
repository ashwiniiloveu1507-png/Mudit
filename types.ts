
export interface Memory {
  id: number;
  title: string;
  description: string;
  emoji: string;
}

export interface LoveNote {
  content: string;
  category: 'sorry' | 'proposal' | 'romance';
}
