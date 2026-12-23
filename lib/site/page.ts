import type { Metadata } from 'next';

/** The home page's picture. A page whose folder has its own opengraph-image file passes `ownPicture`, or this one would replace it. */
const images = [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'UnBusy: What’s holding your business back?' }];

/** What search results and shared links say about one page. */
export const page = (path: string, title: string, description: string, ownPicture = false): Metadata => ({
  title: { absolute: `${title} | UnBusy` },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'UnBusy', type: 'website', ...(ownPicture ? {} : { images }) },
  twitter: { card: 'summary_large_image', title, description, ...(ownPicture ? {} : { images }) },
});
