import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { variants } from '../../lib/media';

export const getStaticPaths = variants;

export const GET: APIRoute = async ({ props }) => {
  const body = await sharp(props.file).rotate()
    .resize({ width: props.width, withoutEnlargement: true }).webp({ quality: 86 }).toBuffer();
  return new Response(new Uint8Array(body), { headers: { 'Content-Type': 'image/webp' } });
};
