import type { Item, ItemUpdate } from "../types/item";

const API_URL = "http://localhost:3001";

async function checkResponse(response: Response) {
  if (!response.ok) {
    throw new Error("Request failed");
  }

  return response.json();
}

export async function getItems(): Promise<Item[]> {
  const response = await fetch(`${API_URL}/items`);
  return checkResponse(response);
}

export async function getItem(id: number): Promise<Item | null> {
  const response = await fetch(`${API_URL}/items/${id}`);

  if (response.status === 404) {
    return null;
  }

  return checkResponse(response);
}

export async function updateItem(
  id: number,
  updates: ItemUpdate
): Promise<Item> {
  const response = await fetch(`${API_URL}/items/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  });

  return checkResponse(response);
}