export interface FieldItem {
  id: string;
  programme: string;
  year: string;
  figure: number;
  unit: string;
  text: string;
}

export interface FieldContent {
  title: string;
  intro: string;
  region: string;
  prev: string;
  next: string;
  pause: string;
  play: string;
  goTo: string;
  photoSoon: string;
  items: FieldItem[];
}
