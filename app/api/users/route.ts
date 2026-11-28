import { FormSchema } from "@/features/user-form/schemas/userForm.schema";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const result = FormSchema.safeParse(data);

  } catch (err) {

  }
}
