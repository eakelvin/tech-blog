export type Story = {
    id: string;
    title: string;
    summary: string;
    source: string;
    url: string;
    minutesAgo: number;
    categories: string[]; // a story can live in several categories
    verified: boolean; // true = confirmed by an official source or feed
  };

  export type Category = {
    slug: string;
    name: string;
  };