// api.ts: ฟังก์ชันคุยกับ server

// CP1: ดึงรายการอุปกรณ์
export async function getItems() {
  const res = await fetch("/api/items");
  if (!res.ok) throw new Error(`โหลดไม่สำเร็จ (${res.status})`);
  return res.json();
}

// CP3: ฟังก์ชันกลางสำหรับคำขอที่แก้ข้อมูล
async function send(url: string, method: string, data?: object) {
  const res = await fetch(url, {
    method,
    headers: data ? { "Content-Type": "application/json" } : undefined,
    body: data ? JSON.stringify(data) : undefined,
  });
  if (!res.ok) {
    // ใช้ข้อความจาก server ถ้ามี
    const body = await res.json().catch(() => null);
    throw new Error(body?.message ?? `ทำรายการไม่สำเร็จ (${res.status})`);
  }
}

export const addRequest = (name: string) => send("/api/items", "POST", { name });
export const borrowRequest = (id: number) =>
  send(`/api/items/${id}/borrow`, "POST", { userId: "ก้อง" });
export const returnRequest = (id: number) =>
  send(`/api/items/${id}/return`, "POST");
export const removeRequest = (id: number) => send(`/api/items/${id}`, "DELETE");