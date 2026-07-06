export type ItemStatus = "want" | "active" | "done" | "dropped";

export type Item = {
  id: number;
  title: string;
  creator: string;
  year: number;
  genre: string;
  status: ItemStatus;
  rating: number | null;
  note: string | null;
};

export type ItemUpdate = Partial<Pick<Item, "status" | "rating" | "note">>;