import { z } from 'zod';

// 1. Define the validation schema
export const CreateMyBookSchema = z.object({
  libraryId: z.string().uuid("Invalid library ID format"),
  currentPage: z.number().int().min(0).default(0),
  status: z.enum(['unread', 'reading', 'completed', 'wishlist', 'paused']).default('unread'),
  
  // Nesting the book properties as discussed earlier
  bookDetails: z.object({
    id: z.string().uuid().optional(),
    title: z.string().min(1, "Title is required"),
    author: z.string().min(1, "Author is required"),
    language: z.string().optional(),
    length: z.number().int().positive().optional(),
    size: z.string().optional(),
    coverType: z.string().optional(),
  })
});

// 2. Infer and export the TypeScript type
export type CreateMyBookDto = z.infer<typeof CreateMyBookSchema>;