/**
 * Generates an offline-safe SVG data URI thumbnail for mock civic evidence attachments.
 */
export function createMockEvidencePreview(
  title: string,
  subtitle: string,
  accentHex = '#2563EB',
): string {
  const safeTitle = title.replace(/[<>&"']/g, '');
  const safeSub = subtitle.replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="480" viewBox="0 0 800 480">
    <rect width="800" height="480" fill="#0F172A"/>
    <path d="M0 340 L180 260 L340 320 L540 210 L800 310 L800 480 L0 480 Z" fill="#1E293B"/>
    <path d="M0 390 L260 330 L480 380 L800 340 L800 480 L0 480 Z" fill="#172554"/>
    <circle cx="640" cy="120" r="46" fill="${accentHex}" fill-opacity="0.22"/>
    <circle cx="640" cy="120" r="18" fill="${accentHex}"/>
    <rect x="40" y="40" width="180" height="28" rx="14" fill="${accentHex}" fill-opacity="0.25"/>
    <text x="58" y="59" fill="#93C5FD" font-family="sans-serif" font-size="13" font-weight="600">FIELD EVIDENCE</text>
    <text x="40" y="405" fill="#F8FAFC" font-family="sans-serif" font-size="24" font-weight="700">${safeTitle}</text>
    <text x="40" y="438" fill="#94A3B8" font-family="sans-serif" font-size="15">${safeSub}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
