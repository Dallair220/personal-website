import { ImageResponse } from 'next/og';
import { site } from '@/lib/data';

export const alt = `${site.name}, Fullstack-Entwickler React & Node.js`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          background: '#0d1826',
          padding: '96px',
        }}
      >
        <div style={{ display: 'flex', width: '120px', height: '6px', background: '#3a74ac' }} />
        <div
          style={{
            display: 'flex',
            marginTop: '48px',
            fontSize: '86px',
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '-0.03em',
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: '20px',
            fontSize: '42px',
            color: '#8bb4da',
            letterSpacing: '-0.02em',
          }}
        >
          Fullstack-Entwickler · React & Node.js
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: '56px',
            fontSize: '28px',
            color: '#94a3b8',
          }}
        >
          {site.location}, Deutschland · paulhermann.me
        </div>
      </div>
    ),
    size
  );
}
