export interface Currency {
  code: string;
  name: string;
  symbol: string;
  rateAgainstEur: number; // 1 EUR = X currency
  country: string;
}

export const SUPPORTED_CURRENCIES: Currency[] = [
  // Primary European & Nordic Currencies
  { code: 'EUR', name: 'Euro', symbol: '€', rateAgainstEur: 1.0, country: 'European Union' },
  { code: 'SEK', name: 'Swedish Krona', symbol: 'kr', rateAgainstEur: 11.45, country: 'Sweden' },
  { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr', rateAgainstEur: 11.65, country: 'Norway' },
  { code: 'DKK', name: 'Danish Krone', symbol: 'kr', rateAgainstEur: 7.46, country: 'Denmark' },
  { code: 'GBP', name: 'British Pound', symbol: '£', rateAgainstEur: 0.86, country: 'United Kingdom' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', rateAgainstEur: 0.96, country: 'Switzerland' },
  { code: 'ISK', name: 'Icelandic Króna', symbol: 'kr', rateAgainstEur: 148.5, country: 'Iceland' },
  { code: 'PLN', name: 'Polish Złoty', symbol: 'zł', rateAgainstEur: 4.32, country: 'Poland' },
  { code: 'CZK', name: 'Czech Koruna', symbol: 'Kč', rateAgainstEur: 25.15, country: 'Czech Republic' },
  { code: 'HUF', name: 'Hungarian Forint', symbol: 'Ft', rateAgainstEur: 395.0, country: 'Hungary' },
  { code: 'RON', name: 'Romanian Leu', symbol: 'lei', rateAgainstEur: 4.97, country: 'Romania' },
  { code: 'BGN', name: 'Bulgarian Lev', symbol: 'лв', rateAgainstEur: 1.95, country: 'Bulgaria' },
  { code: 'HRK', name: 'Croatian Kuna', symbol: 'kn', rateAgainstEur: 7.53, country: 'Croatia' },
  { code: 'RSD', name: 'Serbian Dinar', symbol: 'din', rateAgainstEur: 117.2, country: 'Serbia' },
  { code: 'ALL', name: 'Albanian Lek', symbol: 'L', rateAgainstEur: 100.4, country: 'Albania' },
  { code: 'BAM', name: 'Bosnia-Herzegovina Mark', symbol: 'KM', rateAgainstEur: 1.95, country: 'Bosnia' },
  { code: 'MKD', name: 'Macedonian Denar', symbol: 'ден', rateAgainstEur: 61.5, country: 'North Macedonia' },
  { code: 'GEL', name: 'Georgian Lari', symbol: '₾', rateAgainstEur: 2.92, country: 'Georgia' },
  { code: 'MDL', name: 'Moldovan Leu', symbol: 'L', rateAgainstEur: 19.3, country: 'Moldova' },
  { code: 'UAH', name: 'Ukrainian Hryvnia', symbol: '₴', rateAgainstEur: 44.5, country: 'Ukraine' },

  // Americas
  { code: 'USD', name: 'US Dollar', symbol: '$', rateAgainstEur: 1.08, country: 'United States' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'CA$', rateAgainstEur: 1.48, country: 'Canada' },
  { code: 'MXN', name: 'Mexican Peso', symbol: 'MX$', rateAgainstEur: 18.2, country: 'Mexico' },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', rateAgainstEur: 5.52, country: 'Brazil' },
  { code: 'CLP', name: 'Chilean Peso', symbol: 'CLP$', rateAgainstEur: 1020.0, country: 'Chile' },
  { code: 'COP', name: 'Colombian Peso', symbol: 'COL$', rateAgainstEur: 4250.0, country: 'Colombia' },
  { code: 'PEN', name: 'Peruvian Sol', symbol: 'S/', rateAgainstEur: 4.05, country: 'Peru' },
  { code: 'ARS', name: 'Argentine Peso', symbol: 'AR$', rateAgainstEur: 980.0, country: 'Argentina' },
  { code: 'UYU', name: 'Uruguayan Peso', symbol: '$U', rateAgainstEur: 42.5, country: 'Uruguay' },
  { code: 'CRC', name: 'Costa Rican Colón', symbol: '₡', rateAgainstEur: 565.0, country: 'Costa Rica' },
  { code: 'DOP', name: 'Dominican Peso', symbol: 'RD$', rateAgainstEur: 64.2, country: 'Dominican Republic' },
  { code: 'GTQ', name: 'Guatemalan Quetzal', symbol: 'Q', rateAgainstEur: 8.42, country: 'Guatemala' },
  { code: 'HNL', name: 'Honduran Lempira', symbol: 'L', rateAgainstEur: 26.8, country: 'Honduras' },
  { code: 'NIO', name: 'Nicaraguan Córdoba', symbol: 'C$', rateAgainstEur: 39.8, country: 'Nicaragua' },
  { code: 'PAB', name: 'Panamanian Balboa', symbol: 'B/.', rateAgainstEur: 1.08, country: 'Panama' },
  { code: 'PYG', name: 'Paraguayan Guaraní', symbol: '₲', rateAgainstEur: 8100.0, country: 'Paraguay' },
  { code: 'BOB', name: 'Bolivian Boliviano', symbol: 'Bs', rateAgainstEur: 7.48, country: 'Bolivia' },
  { code: 'JMD', name: 'Jamaican Dollar', symbol: 'J$', rateAgainstEur: 168.0, country: 'Jamaica' },
  { code: 'TTD', name: 'Trinidad & Tobago Dollar', symbol: 'TT$', rateAgainstEur: 7.32, country: 'Trinidad' },
  { code: 'BBD', name: 'Barbadian Dollar', symbol: 'Bds$', rateAgainstEur: 2.16, country: 'Barbados' },
  { code: 'BSD', name: 'Bahamian Dollar', symbol: 'B$', rateAgainstEur: 1.08, country: 'Bahamas' },

  // Middle East & GCC
  { code: 'AED', name: 'UAE Dirham', symbol: 'AED', rateAgainstEur: 3.97, country: 'United Arab Emirates' },
  { code: 'SAR', name: 'Saudi Riyal', symbol: 'SAR', rateAgainstEur: 4.05, country: 'Saudi Arabia' },
  { code: 'QAR', name: 'Qatari Riyal', symbol: 'QAR', rateAgainstEur: 3.93, country: 'Qatar' },
  { code: 'KWD', name: 'Kuwaiti Dinar', symbol: 'KWD', rateAgainstEur: 0.33, country: 'Kuwait' },
  { code: 'BHD', name: 'Bahraini Dinar', symbol: 'BHD', rateAgainstEur: 0.41, country: 'Bahrain' },
  { code: 'OMR', name: 'Omani Rial', symbol: 'OMR', rateAgainstEur: 0.42, country: 'Oman' },
  { code: 'ILS', name: 'Israeli New Shekel', symbol: '₪', rateAgainstEur: 4.02, country: 'Israel' },
  { code: 'JOD', name: 'Jordanian Dinar', symbol: 'JOD', rateAgainstEur: 0.77, country: 'Jordan' },
  { code: 'TRY', name: 'Turkish Lira', symbol: '₺', rateAgainstEur: 36.8, country: 'Turkey' },
  { code: 'EGP', name: 'Egyptian Pound', symbol: 'E£', rateAgainstEur: 52.6, country: 'Egypt' },
  { code: 'LBP', name: 'Lebanese Pound', symbol: 'L£', rateAgainstEur: 96500.0, country: 'Lebanon' },
  { code: 'IQD', name: 'Iraqi Dinar', symbol: 'IQD', rateAgainstEur: 1415.0, country: 'Iraq' },

  // Asia & Pacific
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', rateAgainstEur: 165.0, country: 'Japan' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', rateAgainstEur: 7.82, country: 'China' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', rateAgainstEur: 90.5, country: 'India' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', rateAgainstEur: 1.64, country: 'Australia' },
  { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$', rateAgainstEur: 1.78, country: 'New Zealand' },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', rateAgainstEur: 1.45, country: 'Singapore' },
  { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$', rateAgainstEur: 8.44, country: 'Hong Kong' },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩', rateAgainstEur: 1460.0, country: 'South Korea' },
  { code: 'TWD', name: 'New Taiwan Dollar', symbol: 'NT$', rateAgainstEur: 34.8, country: 'Taiwan' },
  { code: 'THB', name: 'Thai Baht', symbol: '฿', rateAgainstEur: 38.2, country: 'Thailand' },
  { code: 'MYR', name: 'Malaysian Ringgit', symbol: 'RM', rateAgainstEur: 4.88, country: 'Malaysia' },
  { code: 'IDR', name: 'Indonesian Rupiah', symbol: 'Rp', rateAgainstEur: 17200.0, country: 'Indonesia' },
  { code: 'PHP', name: 'Philippine Peso', symbol: '₱', rateAgainstEur: 62.1, country: 'Philippines' },
  { code: 'VND', name: 'Vietnamese Đồng', symbol: '₫', rateAgainstEur: 27100.0, country: 'Vietnam' },
  { code: 'PKR', name: 'Pakistani Rupee', symbol: 'PKR', rateAgainstEur: 301.0, country: 'Pakistan' },
  { code: 'BDT', name: 'Bangladeshi Taka', symbol: '৳', rateAgainstEur: 129.5, country: 'Bangladesh' },
  { code: 'LKR', name: 'Sri Lankan Rupee', symbol: 'Rs', rateAgainstEur: 326.0, country: 'Sri Lanka' },
  { code: 'KZT', name: 'Kazakhstani Tenge', symbol: '₸', rateAgainstEur: 520.0, country: 'Kazakhstan' },
  { code: 'UZS', name: 'Uzbekistani Som', symbol: 'UZS', rateAgainstEur: 13800.0, country: 'Uzbekistan' },
  { code: 'MNT', name: 'Mongolian Tögrög', symbol: '₮', rateAgainstEur: 3720.0, country: 'Mongolia' },
  { code: 'FJD', name: 'Fijian Dollar', symbol: 'FJ$', rateAgainstEur: 2.45, country: 'Fiji' },
  { code: 'PGK', name: 'Papua New Guinean Kina', symbol: 'K', rateAgainstEur: 4.25, country: 'Papua New Guinea' },
  { code: 'NPR', name: 'Nepalese Rupee', symbol: 'NPR', rateAgainstEur: 144.5, country: 'Nepal' },
  { code: 'MVR', name: 'Maldivian Rufiyaa', symbol: 'Rf', rateAgainstEur: 16.7, country: 'Maldives' },

  // Africa
  { code: 'ZAR', name: 'South African Rand', symbol: 'R', rateAgainstEur: 19.8, country: 'South Africa' },
  { code: 'MAD', name: 'Moroccan Dirham', symbol: 'MAD', rateAgainstEur: 10.8, country: 'Morocco' },
  { code: 'KES', name: 'Kenyan Shilling', symbol: 'KSh', rateAgainstEur: 140.0, country: 'Kenya' },
  { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', rateAgainstEur: 1720.0, country: 'Nigeria' },
  { code: 'GHS', name: 'Ghanaian Cedi', symbol: 'GH₵', rateAgainstEur: 16.9, country: 'Ghana' },
  { code: 'TND', name: 'Tunisian Dinar', symbol: 'DT', rateAgainstEur: 3.35, country: 'Tunisia' },
  { code: 'DZD', name: 'Algerian Dinar', symbol: 'DA', rateAgainstEur: 145.0, country: 'Algeria' },
  { code: 'MUR', name: 'Mauritian Rupee', symbol: 'Rs', rateAgainstEur: 50.2, country: 'Mauritius' },
  { code: 'BWP', name: 'Botswana Pula', symbol: 'P', rateAgainstEur: 14.7, country: 'Botswana' },
  { code: 'NAD', name: 'Namibian Dollar', symbol: 'N$', rateAgainstEur: 19.8, country: 'Namibia' },
  { code: 'TZS', name: 'Tanzanian Shilling', symbol: 'TSh', rateAgainstEur: 2950.0, country: 'Tanzania' },
  { code: 'UGX', name: 'Ugandan Shilling', symbol: 'USh', rateAgainstEur: 4020.0, country: 'Uganda' },
  { code: 'RWF', name: 'Rwandan Franc', symbol: 'FRw', rateAgainstEur: 1450.0, country: 'Rwanda' },
  { code: 'ETB', name: 'Ethiopian Birr', symbol: 'Br', rateAgainstEur: 125.0, country: 'Ethiopia' },
  { code: 'ZMW', name: 'Zambian Kwacha', symbol: 'ZK', rateAgainstEur: 28.5, country: 'Zambia' },
  { code: 'MZN', name: 'Mozambican Metical', symbol: 'MT', rateAgainstEur: 69.2, country: 'Mozambique' },
  { code: 'XOF', name: 'West African CFA Franc', symbol: 'CFA', rateAgainstEur: 655.95, country: 'BCEAO (8 Nations)' },
  { code: 'XAF', name: 'Central African CFA Franc', symbol: 'FCFA', rateAgainstEur: 655.95, country: 'BEAC (6 Nations)' },

  // Additional Global & Island Currencies
  { code: 'BAM', name: 'Convertible Mark', symbol: 'KM', rateAgainstEur: 1.95, country: 'Bosnia & Herzegovina' },
  { code: 'AZN', name: 'Azerbaijani Manat', symbol: '₼', rateAgainstEur: 1.84, country: 'Azerbaijan' },
  { code: 'AMD', name: 'Armenian Dram', symbol: '֏', rateAgainstEur: 418.0, country: 'Armenia' },
  { code: 'KGS', name: 'Kyrgyzstani Som', symbol: 'с', rateAgainstEur: 93.5, country: 'Kyrgyzstan' },
  { code: 'TJS', name: 'Tajikistani Somoni', symbol: 'SM', rateAgainstEur: 11.8, country: 'Tajikistan' },
  { code: 'MOP', name: 'Macanese Pataca', symbol: 'MOP$', rateAgainstEur: 8.68, country: 'Macau' },
  { code: 'SCR', name: 'Seychellois Rupee', symbol: 'SR', rateAgainstEur: 15.2, country: 'Seychelles' },
  { code: 'BND', name: 'Brunei Dollar', symbol: 'B$', rateAgainstEur: 1.45, country: 'Brunei' },
  { code: 'KYD', name: 'Cayman Islands Dollar', symbol: 'CI$', rateAgainstEur: 0.90, country: 'Cayman Islands' },
  { code: 'BMD', name: 'Bermudian Dollar', symbol: 'BD$', rateAgainstEur: 1.08, country: 'Bermuda' },
  { code: 'ANG', name: 'Netherlands Antillean Guilder', symbol: 'NAƒ', rateAgainstEur: 1.94, country: 'Curaçao & Sint Maarten' },
  { code: 'AWG', name: 'Aruban Florin', symbol: 'Afl.', rateAgainstEur: 1.94, country: 'Aruba' },
  { code: 'XCD', name: 'East Caribbean Dollar', symbol: 'EC$', rateAgainstEur: 2.92, country: 'OECS (6 Nations)' },
  { code: 'GIP', name: 'Gibraltar Pound', symbol: '£', rateAgainstEur: 0.86, country: 'Gibraltar' },
  { code: 'JEP', name: 'Jersey Pound', symbol: '£', rateAgainstEur: 0.86, country: 'Jersey' },
  { code: 'IMP', name: 'Manx Pound', symbol: '£', rateAgainstEur: 0.86, country: 'Isle of Man' }
];

export const formatCurrencyValue = (
  eurAmount: number,
  currencyCode: string,
  includeCode = false
): string => {
  const curr = SUPPORTED_CURRENCIES.find((c) => c.code === currencyCode) || SUPPORTED_CURRENCIES[0];
  const converted = eurAmount * curr.rateAgainstEur;

  let formatted = '';
  if (converted >= 1000000) {
    formatted = (converted / 1000000).toFixed(2) + 'M';
  } else if (converted >= 1000) {
    formatted = Math.round(converted).toLocaleString();
  } else if (converted >= 10) {
    formatted = converted.toFixed(1);
  } else {
    formatted = converted.toFixed(2);
  }

  if (includeCode) {
    return `${curr.symbol}${formatted} ${curr.code}`;
  }
  return `${curr.symbol}${formatted}`;
};
