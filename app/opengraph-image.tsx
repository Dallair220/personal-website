import { readFileSync } from 'fs';
import { join } from 'path';
import { ImageResponse } from 'next/og';
import { site } from '@/lib/data';

export const alt = `${site.name}, Fullstack-Entwickler React & Node.js`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  // Foto zur Build-Zeit einbetten, damit die Vorschau (z. B. WhatsApp) ein Bild zeigt.
  const portrait = readFileSync(join(process.cwd(), 'public/portrait.jpg'));
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '64px',
          background: '#0d1826',
          padding: '96px',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={portraitSrc}
          width={264}
          height={264}
          style={{ borderRadius: '32px', objectFit: 'cover', flexShrink: 0 }}
          alt=''
        />

        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ display: 'flex', width: '104px', height: '6px', background: '#3a74ac' }} />
          <div
            style={{
              display: 'flex',
              marginTop: '32px',
              fontSize: '72px',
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
              marginTop: '16px',
              fontSize: '34px',
              color: '#8bb4da',
              letterSpacing: '-0.02em',
            }}
          >
            {site.role}
          </div>
          <div style={{ display: 'flex', marginTop: '40px', fontSize: '26px', color: '#94a3b8' }}>
            {site.location}, Deutschland · paulhermann.me
          </div>
        </div>
      </div>
    ),
    size
  );
}
