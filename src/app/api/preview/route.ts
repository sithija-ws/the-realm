import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get('secret');
  const slug = searchParams.get('slug');
  const type = searchParams.get('type') || 'project';

  // 1. Verify Shared Preview Secret
  const previewSecret = process.env.PREVIEW_SECRET;
  if (!previewSecret || secret !== previewSecret) {
    return NextResponse.json({ message: 'Invalid or missing preview secret token' }, { status: 401 });
  }

  // 2. Verify Active Admin Session if Supabase is connected
  try {
    const supabase = await createServerClient();
    if (supabase) {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        return NextResponse.json({ message: 'Administrative authentication session required' }, { status: 403 });
      }

      const { data: isAdmin } = await supabase.rpc('is_admin', { user_id: user.id } as never);
      if (!isAdmin) {
        return NextResponse.json({ message: 'Insufficient administrative privileges' }, { status: 403 });
      }
    }
  } catch {
    return NextResponse.json({ message: 'Authentication verification failure' }, { status: 500 });
  }

  // 3. Enable Next.js Draft Mode
  const draft = await draftMode();
  draft.enable();

  // 4. Redirect to target page with draft bypass active
  if (type === 'project' && slug) {
    redirect(`/projects/${slug}`);
  }

  redirect('/');
}
