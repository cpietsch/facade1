export interface DetailingOption {
  id: string;
  label: string;
  promptText: string;
}

export interface DetailingCategory {
  id: string;
  label: string;
  options: DetailingOption[];
}

export interface GeneratedResult {
  imageUrl: string | null;
  text: string | null;
}