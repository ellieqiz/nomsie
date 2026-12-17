/**
 * Permanently closed place names (verified via Google Places API) to exclude
 * from live OpenStreetMap results.
 */
export const CLOSED_PLACE_BLOCKLIST: string[] = [
  'Plain Vanilla Bistro',
  'Mama PUTIEN',
  'Blanco Court Beef Noodles',
  'Shi Hui Yuan',
  'Feng Xiang Bak Kut Teh',
  'Honolulu Cafe',
  '檀岛',
];

/**
 * Chain outlets confirmed permanently closed at specific malls only
 * (keeps open branches of the same chain at other malls unaffected).
 */
export const CLOSED_OUTLETS_BY_LOCATION: Record<string, string[]> = {
  westgate: ['Beauty in The Pot', '美滋锅'],
  'ion-orchard': [
    'So Pho',
    'Plain Vanilla',
    'PUTIEN',
    '莆田',
    '4Fingers',
    'Surrey Hills Grocer',
  ],
  jem: [
    'Blanco Court Beef Noodles',
    'Mama PUTIEN',
    '莆田妈妈',
    'Hennessy Duck',
    'Marché Mövenpick',
    'Marche Movenpick',
  ],
  'plaza-singapura': ['Hawker Chan', '了凡', 'Shi Hui Yuan', '实惠园'],
  vivocity: ['Feng Xiang Bak Kut Teh', '丰香肉骨茶'],
  'tampines-mall': ['Ajisen Ramen', '味千拉面'],
  'jewel-changi': ['YUN NANS', '云海肴'],
};
