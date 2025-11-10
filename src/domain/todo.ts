import { z } from "zod";

export const TodoIdBrand = Symbol("TodoId");
export const TitleBrand = Symbol("Title");
export const DescriptionBrand = Symbol("Description");

export const todoIdSchema = z.uuid().brand(TodoIdBrand);
export type TodoId = z.infer<typeof todoIdSchema>;

export const titleSchema = z.string().min(1).max(1024).brand(TitleBrand);
export type Title = z.infer<typeof titleSchema>;

export const descriptionSchema = z
  .string()
  .max(4096)
  .nonempty()
  .brand(DescriptionBrand);
export type Description = z.infer<typeof descriptionSchema>;

export const todoSchema = z.object({
  id: todoIdSchema,
  title: titleSchema,
  description: descriptionSchema.optional(),
  due: z.date().optional(),
  status: z.enum(["Draft", "InProgress", "Completed", "Cancelled", "Archived"]),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Todo = z.infer<typeof todoSchema>;
