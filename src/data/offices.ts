export const COMPANY_INFO = {
  name: 'High Trip Holidays',
  legalName: 'High Trip Holidays Private Limited',
  shortName: 'High Trip Holidays Pvt. Ltd.',
  cin: 'U79120BR2026PTC087611',
  gstin: '10AAICH9148M1ZA',
} as const;

export interface OfficeLocation {
  id: 'delhi' | 'patna';
  label: string;
  address: string;
  fullAddress: string;
  schemaAddress: {
    '@type': 'PostalAddress';
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode?: string;
    addressCountry: string;
  };
}

/**
 * Official office locations displayed across site metadata, legal pages, contact, and footer.
 */
export const OFFICE_LOCATIONS: readonly OfficeLocation[] = [
  {
    id: 'delhi',
    label: 'Delhi Office',
    address: 'Harsha Bhawan, 4th Floor, 13/29 E-Block, Connaught Place, New Delhi - 110001',
    fullAddress: 'Harsha Bhawan, 4th Floor, 13/29 E-Block, Connaught Place, New Delhi - 110001, India',
    schemaAddress: {
      '@type': 'PostalAddress',
      streetAddress: 'Harsha Bhawan, 4th Floor, 13/29 E-Block, Connaught Place',
      addressLocality: 'New Delhi',
      addressRegion: 'Delhi',
      postalCode: '110001',
      addressCountry: 'IN',
    },
  },
  {
    id: 'patna',
    label: 'Patna Office',
    address: 'Kankarbagh, Patna, Bihar',
    fullAddress: 'Kankarbagh, Patna, Bihar, India',
    schemaAddress: {
      '@type': 'PostalAddress',
      streetAddress: 'Kankarbagh',
      addressLocality: 'Patna',
      addressRegion: 'Bihar',
      addressCountry: 'IN',
    },
  },
];
