/** Retired on purpose: we don't take work with patient records. 410 tells search engines to drop it. */
export function GET() {
  return new Response('This page is gone. UnBusy does not take on work with patient records. https://gounbusy.com', { status: 410 });
}
