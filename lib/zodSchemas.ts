import { z } from "zod";

export const courseLevels = ["Benginner", "Intermedi", "Advanced"] as const;

export const courseStatus = ["Draft", "Published", "Archived"] as const;

export const courseCategories = [
  "Development",
  "Busincess",
  "Finance",
  "IT & Software",
  "Office Productivity",
  "Personal Development",
  "Design",
  "Marketing",
  "Health & fitness",
  "Music",
  "Teaching & Academics"
] as const;

export const courseSchema = z.object({
  title: z
    .string()
    .min(3, { message: "Title must be at least 3 char long" })
    .max(100, {
      message: "Title must be at most 100 char long",
    }),
  desc: z.string().min(3, { message: "Desc must be at least 3 char long" }),
  filekey: z.string().min(1, { message: "File is required" }),
  price: z.coerce.number().min(1, {
    message: "Price must be a positive number",
  }),
  duration: z.coerce
    .number()
    .min(1, { message: "Duration must be at least 1 hour" })
    .max(500, { message: "Duration must be at most 500  hour" }),
  level: z.enum(courseLevels, {
    message: "Level is required",
  }),
  category: z.enum(courseCategories , {
    message: "Category is Required"
  }),
  smallDesc: z
    .string()
    .min(3, {
      message: "Small desc must be at lesat 3 char",
    })
    .max(200, { message: "Samll Desc" }),
  slug: z.string().min(3, {
    message: "Slug Must be ",
  }),

  status: z.enum(courseStatus, {
    message: "Status  is required",
  }),
});


export type CouresSchemaType = z.infer<typeof courseSchema>;