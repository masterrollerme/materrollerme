import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export type Inquiry = {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  product: string;
  message: string;
  page: string;
  created_at: string;
  emailed: boolean;
};

const file = path.join(process.cwd(), "content", "inquiries.json");

export async function readInquiries(): Promise<Inquiry[]> {
  try {
    const raw = await readFile(file, "utf8");
    const data = JSON.parse(raw) as { inquiries?: Inquiry[] };
    return Array.isArray(data.inquiries) ? data.inquiries : [];
  } catch {
    return [];
  }
}

export async function saveInquiry(inquiry: Inquiry) {
  const inquiries = await readInquiries();
  inquiries.unshift(inquiry);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, `${JSON.stringify({ inquiries }, null, 2)}\n`);
}
