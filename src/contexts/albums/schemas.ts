import { z } from "zod";

export const albumNewFormSchema = z.object({
  title: z.string().min(1, { error: "Campo obrigatório" }).max(255),
  photosIds: z.array(z.uuid()).optional(),
});

export type AlbumNewFormSchemaType = z.infer<typeof albumNewFormSchema>;
