'use server';

import { revalidatePath } from 'next/cache';

export async function addSermon(formData: FormData) {
  const password = formData.get('password') as string;
  const title = (formData.get('title') as string)?.trim();
  const speaker = (formData.get('speaker') as string)?.trim();
  const date = (formData.get('date') as string)?.trim();
  const videoUrl = (formData.get('videoUrl') as string)?.trim();
  const notes = (formData.get('notes') as string)?.trim();

  if (password !== process.env.ADMIN_PASSWORD) {
    return { success: false, error: 'Incorrect admin password.' };
  }

  if (!title || !speaker || !date) {
    return { success: false, error: 'Title, speaker, and date are required.' };
  }

  try {
    // Save your sermon here (e.g., Supabase, Neon, or Sanity)
    // const newSermon = { title, speaker, date, videoUrl, notes };

    // Immediately refreshes the /sermons page on your website
    revalidatePath('/sermons');

    return { success: true };
  } catch (err) {
    console.error('Failed to add sermon:', err);
    return { success: false, error: 'Could not publish sermon. Please try again.' };
  }
}