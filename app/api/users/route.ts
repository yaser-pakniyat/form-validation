import { FormSchema } from "@/features/user-form/schemas/userForm.schema";
import { connectDB } from "@/features/user-form/server/database";
import { User } from "@/features/user-form/server/user.model";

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
    const existingUser = await User.findOne({ phone: validData.phone });
    if (existingUser) {
      return Response.json(
        {
          success: false,
          type: "business",
          message: "This phone number is already registered",
          errors: null,
          data: null,
        },
        { status: 409 },
      );
    }

    const newUser = await User.create(validData);
    return Response.json(
      {
        success: true,
        type: "success",
        message: "Registration completed successfully",
        errors: null,
        data: newUser,
      },
      { status: 201 },
    );
  } catch (err) {
    console.error("Server Error:", err);
    return Response.json(
      {
        success: false,
        type: "server",
        message: "An unexpected server error occurred",
        errors: null,
        data: null,
      },
      { status: 500 },
    );
  }
}
