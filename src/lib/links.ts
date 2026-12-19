import business from '../data/business.json';

export function isPlaceholder(value: string | null | undefined): boolean {
  if (!value) return true;
  return value.includes('[[');
}

export function getWhatsAppUrl(message?: string): string {
  const digits = business.phone.whatsappDigits.replace(/\D/g, '');
  const text = encodeURIComponent(message || business.defaultWhatsAppMessage);
  if (!digits || isPlaceholder(business.phone.whatsappDigits)) {
    return `https://wa.me/?text=${text}`;
  }
  return `https://wa.me/${digits}?text=${text}`;
}

export function getCallUrl(): string {
  const e164 = business.phone.e164;
  if (!e164 || isPlaceholder(e164)) {
    return '#contact-placeholder-phone';
  }
  return `tel:${e164.replace(/\s+/g, '')}`;
}

export function getDirectionsUrl(): string {
  if (!isPlaceholder(business.socials.googleMaps)) {
    return business.socials.googleMaps;
  }
  return business.socials.directionsFallbackUrl;
}

export function getReviewsUrl(): string {
  if (!isPlaceholder(business.socials.googleReviews)) {
    return business.socials.googleReviews;
  }
  return business.socials.directionsFallbackUrl;
}

export function getWriteReviewUrl(): string {
  if (!isPlaceholder(business.socials.googleWriteReview)) {
    return business.socials.googleWriteReview;
  }
  return getReviewsUrl();
}

export function getInstagramUrl(): string | null {
  if (isPlaceholder(business.socials.instagram)) {
    return null;
  }
  return business.socials.instagram;
}

export function getPhoneDisplay(): string {
  return business.phone.display;
}

export function getHoursSummary(): string {
  return business.hours.summary;
}

export function buildLocalBusinessSchema(imageUrl: string) {
  const sameAs: string[] = [];
  if (!isPlaceholder(business.socials.instagram)) {
    sameAs.push(business.socials.instagram);
  }
  if (!isPlaceholder(business.socials.googleMaps)) {
    sameAs.push(business.socials.googleMaps);
  }

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'EntertainmentBusiness',
    name: business.name,
    description: business.description,
    url: business.domain,
    logo: `${business.domain}/images/logo-square-stacked.png`,
    image: imageUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.streetAddress,
      addressLocality: business.address.addressLocality,
      addressRegion: business.address.addressRegion,
      postalCode: business.address.postalCode,
      addressCountry: business.address.addressCountry,
    },
  };

  if (!isPlaceholder(business.phone.e164)) {
    schema.telephone = business.phone.e164;
  }

  if (!isPlaceholder(business.priceRange)) {
    schema.priceRange = business.priceRange;
  }

  const lat = Number(business.geo.latitude);
  const lng = Number(business.geo.longitude);
  if (!isPlaceholder(business.geo.latitude) && !isPlaceholder(business.geo.longitude) && !Number.isNaN(lat) && !Number.isNaN(lng)) {
    schema.geo = {
      '@type': 'GeoCoordinates',
      latitude: lat,
      longitude: lng,
    };
  }

  const validHours = business.hours.schedule
    .filter((d) => !isPlaceholder(d.opens) && !isPlaceholder(d.closes))
    .map((d) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: d.schemaDay,
      opens: d.opens,
      closes: d.closes,
    }));

  if (validHours.length > 0) {
    schema.openingHoursSpecification = validHours;
  }

  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}
