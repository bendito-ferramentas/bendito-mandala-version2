export const ODD_HREF = "https://odd.studio/"
export const ADMIN_MAIL = "the.email@example.com"

export const SHEET_RANGES = {
  macro: 'Macro-Territories!B2:C20',
  territories: 'Territories!B2:H20',
  territoryMoodboards: 'TerritoryMoodboards!B2:F200',
  tiers: 'Tiers!C2:D6',
  brands: 'Brands!B2:M200',
  products: 'Products!B2:M200',
  inputProducts: 'user_input!A1:K200',
  productTypes: 'product_formats!A2:A7',
  brandArchitectures: 'brand_architectures!A2:A6',
  productClaims: 'product_claims!A2:B77',
}

export const MACRO_ORDER = [ 1, 2, 3, 4 ]
export const TERRITORY_ORDER = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14 ]


export const MANDALA_CONFIG = {
  innerRadiusK: .0875,
  outerRadiusK: .5,
  margin: 100,
  trTitlePad: 12,
  mtPad: 48,
  mtWidth: 6,
  mtTitlePad: 64,
  tierPad: 1,
  cornerRadius: 8,

  tierRadius: 8,
  
  productRadius: 5,
  brandRadius: 20,
  itemsCollisionPad: 1.5,
  
  angleOffset: -( Math.PI + 3*Math.PI/5 ) / 2,
  macroPadAngle: 0.02,
}

export const UI_COLORS = {
  'background': '#F6F4EE',
  'background-darker': '#E7E7E7',
  'text-primary': '#5B5561',
  'primary': '#5B5561',
  'primary-darker': '#504857',
}

export const MARKET_COLORS = {
  // 1: INTENSE ENERGY ----------
  'mt-1': '#D84D42',
  'mt-1-lighter': '#F2D4CC',
  'over-mt-1': '#F6F4EE',

  // 1: Peak Power
  'tr-1': '#D84D42',
  'tr-1-0': '#E85D4F',
  'tr-1-1': '#D97650',
  'tr-1-2': '#C43E35',
  'over-tr-1': '#F6F4EE',
  'over-tr-1-0': '#5B5561',
  'over-tr-1-1': '#5B5561',
  'over-tr-1-2': '#5B5561',

  // 2: Hyper Stimulation
  'tr-2': '#C93E39',
  'tr-2-0': '#D94F47',
  'tr-2-1': '#C93E39',
  'tr-2-2': '#B82E2B',
  'over-tr-2': '#F6F4EE',
  'over-tr-2-0': '#5B5561',
  'over-tr-2-1': '#5B5561',
  'over-tr-2-2': '#5B5561',

  // 2: FOCUSED ENERGY ----------
  'mt-2': '#D4B772',
  'mt-2-lighter': '#F5EDDC',
  'over-mt-2': '#5B5561',

  // 3: Smart Energy
  'tr-3': '#D4B772',
  'tr-3-0': '#E3C86F',
  'tr-3-1': '#D4B772',
  'tr-3-2': '#B89D5B',
  'over-tr-3': '#F6F4EE',
  'over-tr-3-0': '#5B5561',
  'over-tr-3-1': '#5B5561',
  'over-tr-3-2': '#5B5561',

  // 4: Hyper Focus
  'tr-4': '#C4A56B',
  'tr-4-0': '#D4B772',
  'tr-4-1': '#C4A56B',
  'tr-4-2': '#AD8E52',
  'over-tr-4': '#F6F4EE',
  'over-tr-4-0': '#5B5561',
  'over-tr-4-1': '#5B5561',
  'over-tr-4-2': '#5B5561',

  // 3: BALANCED ENERGY ----------
  'mt-3': '#7FA882',
  'mt-3-lighter': '#E1EBE4',
  'over-mt-3': '#5B5561',

  // 5: Clean Energy
  'tr-5': '#7FA882',
  'tr-5-0': '#8FB593',
  'tr-5-1': '#7FA882',
  'tr-5-2': '#6F9573',
  'over-tr-5': '#F6F4EE',
  'over-tr-5-0': '#5B5561',
  'over-tr-5-1': '#5B5561',
  'over-tr-5-2': '#5B5561',

  // 6: Microdose Energy
  'tr-6': '#8FB593',
  'tr-6-0': '#9EC1A2',
  'tr-6-1': '#8FB593',
  'tr-6-2': '#7FA882',
  'over-tr-6': '#F6F4EE',
  'over-tr-6-0': '#5B5561',
  'over-tr-6-1': '#5B5561',
  'over-tr-6-2': '#5B5561',

  // 7: Adaptive Energy
  'tr-7': '#779A7C',
  'tr-7-0': '#86A78B',
  'tr-7-1': '#779A7C',
  'tr-7-2': '#67896C',
  'over-tr-7': '#F6F4EE',
  'over-tr-7-0': '#5B5561',
  'over-tr-7-1': '#5B5561',
  'over-tr-7-2': '#5B5561',

  // 8: Biohacked Energy
  'tr-8': '#6B8E71',
  'tr-8-0': '#7A9D80',
  'tr-8-1': '#6B8E71',
  'tr-8-2': '#5B7D62',
  'over-tr-8': '#F6F4EE',
  'over-tr-8-0': '#5B5561',
  'over-tr-8-1': '#5B5561',
  'over-tr-8-2': '#5B5561',

  // 4: EXPERIENTIAL ENERGY ----------
  'mt-4': '#9580B2',
  'mt-4-lighter': '#EAE3F0',
  'over-mt-4': '#5B5561',

  // 9: Indulgent Energy
  'tr-9': '#A790C0',
  'tr-9-0': '#B5A2D0',
  'tr-9-1': '#A790C0',
  'tr-9-2': '#9578B0',
  'over-tr-9': '#F6F4EE',
  'over-tr-9-0': '#5B5561',
  'over-tr-9-1': '#5B5561',
  'over-tr-9-2': '#5B5561',

  // 10: Social Energy
  'tr-10': '#9580B2',
  'tr-10-0': '#A790C0',
  'tr-10-1': '#9580B2',
  'tr-10-2': '#8570A0',
  'over-tr-10': '#F6F4EE',
  'over-tr-10-0': '#5B5561',
  'over-tr-10-1': '#5B5561',
  'over-tr-10-2': '#5B5561',

  // 11: Convenience Energy
  'tr-11': '#A89BC6',
  'tr-11-0': '#B5A7D2',
  'tr-11-1': '#A89BC6',
  'tr-11-2': '#9B8EBB',
  'over-tr-11': '#F6F4EE',
  'over-tr-11-0': '#5B5561',
  'over-tr-11-1': '#5B5561',
  'over-tr-11-2': '#5B5561',

  // 12: Everyday Ritual
  'tr-12': '#9580B2',
  'tr-12-0': '#A79BBE',
  'tr-12-1': '#9580B2',
  'tr-12-2': '#8C77A8',
  'over-tr-12': '#F6F4EE',
  'over-tr-12-0': '#5B5561',
  'over-tr-12-1': '#5B5561',
  'over-tr-12-2': '#5B5561',

  // 13: Special Ritual
  'tr-13': '#8B77A8',
  'tr-13-0': '#998499',
  'tr-13-1': '#8B77A8',
  'tr-13-2': '#7D6996',
  'over-tr-13': '#F6F4EE',
  'over-tr-13-0': '#5B5561',
  'over-tr-13-1': '#5B5561',
  'over-tr-13-2': '#5B5561',

  // 14: Mood Energy
  'tr-14': '#B5A2D0',
  'tr-14-0': '#C3B3DD',
  'tr-14-1': '#B5A2D0',
  'tr-14-2': '#A393C3',
  'over-tr-14': '#F6F4EE',
  'over-tr-14-0': '#5B5561',
  'over-tr-14-1': '#5B5561',
  'over-tr-14-2': '#5B5561',
}