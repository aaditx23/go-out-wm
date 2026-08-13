import { NTFY_TOPIC } from "./questions";

export async function sendYesNotification(item: string): Promise<void> {
  try {
    const res = await fetch(`https://ntfy.sh/${NTFY_TOPIC}`, {
      method: "POST",
      headers: {
        Title: "SHE SAID YES!!",
        Priority: "urgent",
        Tags: "heart,tada,crown",
        "Content-Type": "text/plain; charset=utf-8",
      },
      body: `She said YES to ${item}! The royal decree is set — Saturday is ON!`,
    });

    if (!res.ok) {
      console.error(`ntfy responded ${res.status}:`, await res.text());
    }
  } catch (err) {
    console.error("ntfy fetch failed:", err);
  }
}
