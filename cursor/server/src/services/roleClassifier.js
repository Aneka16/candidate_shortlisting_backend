// Rule-based structural role classification using ingredient name and basic metadata.

const AROMATIC_KEYWORDS = [
  'onion',
  'garlic',
  'shallot',
  'ginger',
  'leek',
  'scallion',
  'celery',
  'carrot',
];

const FAT_KEYWORDS = [
  'oil',
  'butter',
  'ghee',
  'lard',
  'cream',
  'mayonnaise',
  'fat',
];

const UMAMI_KEYWORDS = [
  'parmesan',
  'cheese',
  'miso',
  'soy sauce',
  'anchovy',
  'anchovies',
  'mushroom',
  'shiitake',
  'kombu',
  'fish sauce',
  'nutritional yeast',
  'tomato',
  'tomato paste',
];

const ACID_KEYWORDS = [
  'lemon',
  'lime',
  'vinegar',
  'wine',
  'yogurt',
  'buttermilk',
  'tamaring',
  'tamarind',
];

const TEXTURE_KEYWORDS = [
  'bread',
  'crumb',
  'crouton',
  'nut',
  'almond',
  'walnut',
  'cashew',
  'hazelnut',
  'seed',
  'crust',
  'batter',
  'flour',
  'rice',
  'pasta',
];

const GARNISH_KEYWORDS = [
  'parsley',
  'cilantro',
  'basil',
  'chive',
  'mint',
  'spring onion',
  'green onion',
  'microgreen',
  'chili flakes',
  'sesame seeds',
  'lemon zest',
];

export function classifyIngredientRole(ingredientName, clusterLabel) {
  const name = (ingredientName || '').toLowerCase();
  const cluster = (clusterLabel || '').toLowerCase();

  const text = `${name} ${cluster}`;

  const hasAny = (keywords) => keywords.some((k) => text.includes(k));

  if (hasAny(AROMATIC_KEYWORDS)) return 'Aromatic Base';
  if (hasAny(FAT_KEYWORDS)) return 'Fat Medium';
  if (hasAny(UMAMI_KEYWORDS)) return 'Umami Source';
  if (hasAny(ACID_KEYWORDS)) return 'Acid Component';
  if (hasAny(TEXTURE_KEYWORDS)) return 'Texture Element';
  if (hasAny(GARNISH_KEYWORDS)) return 'Garnish';

  // Fallback based on potential hints in cluster name.
  if (cluster.includes('base') || cluster.includes('aromatic')) return 'Aromatic Base';
  if (cluster.includes('garnish')) return 'Garnish';
  if (cluster.includes('sauce')) return 'Umami Source';

  return 'Texture Element';
}

