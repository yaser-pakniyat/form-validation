import { FormSchema } from "@/features/user-form/schemas/userForm.schema";
import { connectDB } from "@/features/user-form/server/database";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const result = FormSchema.safeParse(data);
    if (!result.success) {
      return Response.json(
        {
          success: false,
          type: "validation",
          message: "Invalid registration data",
          errors: result.error.issues,
          data: null,
        },
        { status: 400 },
      );
    }
    const validData = result.data;
    await connectDB();
  } catch (err) {

  }
}
