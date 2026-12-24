/**
 * app/api/revalidate/route.js
 * ─────────────────────────────────────────────────────────────
 * ISR revalidation webhook for the blog CMS.
 *
 * Called by the backend when a blog post is published, updated,
 * or deleted so that the landing page shows fresh content
 * immediately instead of waiting for the ISR revalidate window.
 *
 * Protected by a shared secret (WEBHOOK_SECRET) to prevent abuse.
 */

import { revalidateTag, revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { POSTS_TAG, postTag } from '@/lib/blog-public';

const WEBHOOK_SECRET = process.env.REVALIDATION_WEBHOOK_SECRET || 'swalook-blog-webhook-secret';

export async function POST(request) {
  try {
    // Verify webhook secret
    const authHeader = request.headers.get('authorization') || '';
    const secret = authHeader.replace(/^Bearer\s+/i, '').trim();

    if (!secret || secret !== WEBHOOK_SECRET) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 },
      );
    }

    const body = await request.json().catch(() => ({}));
    const { action, slug, postId } = body;

    if (!action) {
      return NextResponse.json(
        { success: false, error: 'Missing action field' },
        { status: 400 },
      );
    }

    // Revalidate the specific post page
    if (slug) {
      revalidatePath(`/blog/${slug}`);
    }

    // The list, the sitemap and the feed
    for (const path of ['/blogs', '/sitemap.xml', '/feed.xml']) revalidatePath(path);

    // Every answer kept from the backend, and with it each article that suggests other articles
    revalidateTag(POSTS_TAG, { expire: 0 });
    if (slug) revalidateTag(postTag(slug), { expire: 0 });

    console.log(
      `[revalidate] action=${action} slug=${slug || 'none'} postId=${postId || 'none'}`,
    );

    return NextResponse.json({
      success: true,
      revalidated: true,
      action,
      slug: slug || null,
      now: Date.now(),
    });
  } catch (err) {
    console.error('[revalidate] Error:', err);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 },
    );
  }
}
