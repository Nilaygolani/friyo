// ============================================================================
// YAHA PE APNA WHATSAPP NUMBER LIKHO (Add your WhatsApp number below)
// ----------------------------------------------------------------------------
// Format: Country code + 10-digit mobile number (bina '+' aur bina space ke)
// Example (India +91): "919876543210"
// ============================================================================
export const WHATSAPP_NUMBER = '918849460737';

export const BRAND_INFO = {
  name: 'Friyo',
  tagline: 'Artisan Premixes, Frozen Delights & Spreads',
  whatsappDisplayNote: 'Add your WhatsApp number in src/config/whatsapp.js',
};

/**
 * Extracts digits from WHATSAPP_NUMBER so links work automatically
 * as soon as the owner replaces the placeholder with their real number.
 */
export function getCleanWhatsAppDigits() {
  const digits = String(WHATSAPP_NUMBER || '').replace(/\D/g, '');
  return digits.length >= 7 ? digits : '';
}

export function isWhatsAppNumberConfigured() {
  return getCleanWhatsAppDigits().length >= 7;
}

/**
 * Builds a WhatsApp link with a pre-filled enquiry message.
 * When WHATSAPP_NUMBER is configured (e.g. "919876543210"), it opens
 * that exact chat directly (`https://wa.me/919876543210?text=...`).
 */
export function buildWhatsAppUrl(message) {
  const cleanDigits = getCleanWhatsAppDigits();
  const encodedText = encodeURIComponent(message);

  if (cleanDigits) {
    return `https://wa.me/${cleanDigits}?text=${encodedText}`;
  }

  return `https://wa.me/?text=${encodedText}`;
}

export function buildProductEnquiryMessage(productName, selectedFlavour) {
  if (selectedFlavour) {
    return (
      `Hello Friyo! I would like to enquire about *${productName}* ` +
      `(Preferred Flavour: ${selectedFlavour}). Please share wholesale pricing, ` +
      `pack sizes, and sample availability.`
    );
  }

  return (
    `Hello Friyo! I would like to enquire about *${productName}*. ` +
    `Please share flavour availability, pricing, and bulk/café supply details.`
  );
}

export function buildTrayEnquiryMessage(items) {
  if (!items || items.length === 0) {
    return 'Hello Friyo! I would like to enquire about your product catalogue and pricing.';
  }

  const lines = [
    'Hello Friyo! I would like to enquire about these selected items:',
    '',
    ...items.map(
      (item, index) =>
        `${index + 1}. *${item.productName}*${item.flavour ? ` — Flavour: ${item.flavour}` : ''
        }`
    ),
    '',
    'Please share wholesale rates, pack sizes, and sample details.',
  ];

  return lines.join('\n');
}
