import type { DosageForm } from '../services/catalog';

export const EMONOS_CATALOG_DATE = '2026-12-07';

export const emonosCategories = {
  pain: 'Pain relief & fever',
  antibiotics: 'Antibiotics',
  vitamins: 'Vitamins & supplements',
  respiratory: 'Cold, cough & allergy',
  digestive: 'Digestive health',
  cardiovascular: 'Heart & blood pressure',
  skin: 'Skin care',
} as const;

type EmonosProduct = readonly [
  name: string,
  ingredient: string,
  strength: string | null,
  form: DosageForm,
  pack: string,
  category: keyof typeof emonosCategories,
  listedPriceMnt: number,
  prescriptionRequired: boolean,
];

// Each key is the product ID at https://emonos.mn/product/<id>.
// Prices are the listed package prices before discounts, captured on EMONOS_CATALOG_DATE.
export const emonosProducts: Readonly<Record<number, EmonosProduct>> = {
  26046: ['Ибупрофен /Хавон/', 'Ibuprofen', '400 mg', 'TABLET', 'pack of 10', 'pain', 4500, false],
  13385: ['Ибупрофен /Protech/', 'Ibuprofen', '400 mg', 'TABLET', 'pack of 10', 'pain', 1600, false],
  9920: ['Парацетамол', 'Paracetamol', '500 mg', 'TABLET', 'pack of 10', 'pain', 1150, false],
  81713: ['Паракейр', 'Paracetamol', '250 mg', 'CAPSULE', 'pack of 100', 'pain', 33350, false],
  81714: ['Паракейр', 'Paracetamol', '500 mg', 'CAPSULE', 'pack of 100', 'pain', 50000, false],
  44397: ['Чамп', 'Paracetamol', '160 mg/5 ml', 'SYRUP', 'pack of 10', 'pain', 18500, false],
  9029: ['Нурофен /гүзээлзгэнэ/', 'Ibuprofen', '100 mg/5 ml', 'SUSPENSION', 'bottle 150 ml', 'pain', 20500, false],
  7946: ['Панадол экстра', 'Paracetamol + caffeine', '500 mg / 65 mg', 'TABLET', 'pack of 12', 'pain', 7500, true],
  10464: ['Цетирицин', 'Cetirizine', '5 mg', 'TABLET', 'pack of 20', 'respiratory', 4800, true],
  43306: ['Амбролитин', 'Ambroxol hydrochloride', '15 mg/5 ml', 'SYRUP', 'bottle 100 ml', 'respiratory', 20000, false],
  39010: ['Терафлю', 'Paracetamol + pheniramine + phenylephrine + ascorbic acid', '325 mg / 20 mg / 10 mg / 50 mg', 'POWDER', 'sachet', 'respiratory', 4050, false],
  48209: ['Омалокс', 'Oxetacaine + aluminium hydroxide + magnesium hydroxide', null, 'SUSPENSION', '20 sachets of 10 ml', 'digestive', 22700, false],
  37616: ['Котримексазол', 'Sulfamethoxazole + trimethoprim', '480 mg', 'TABLET', 'pack of 10', 'antibiotics', 1300, true],
  7678: ['Амоксициллин', 'Amoxicillin', '250 mg', 'CAPSULE', 'pack of 10', 'antibiotics', 2950, true],
  8359: ['Амоксициллин', 'Amoxicillin', '500 mg', 'CAPSULE', 'pack of 10', 'antibiotics', 4100, true],
  8988: ['Диротон', 'Lisinopril', '10 mg', 'TABLET', 'pack of 28', 'cardiovascular', 31500, true],
  9222: ['Зилт', 'Clopidogrel', '75 mg', 'TABLET', 'pack of 28', 'cardiovascular', 58200, true],
  58862: ['Натурвит цайртай', 'Ascorbic acid + zinc', '500 mg / 10 mg', 'TABLET', 'pack of 60', 'vitamins', 20700, false],
  7228: ['Кальцинова', 'Calcium + vitamins A, B6, C and D3', null, 'TABLET', 'pack of 27', 'vitamins', 14400, false],
  7198: ['Витамин С /21st Century/', 'Ascorbic acid', '1000 mg', 'TABLET', 'pack of 110', 'vitamins', 45500, false],
  7199: ['Витамин С-500', 'Ascorbic acid', '500 mg', 'TABLET', 'pack of 110', 'vitamins', 24000, false],
  8301: ['Витамин С', 'Ascorbic acid', '50 mg', 'OTHER', 'pack of 50', 'vitamins', 850, false],
  82591: ['Витамин Д3 Кид', 'Cholecalciferol', '1000 IU', 'TABLET', 'pack of 90', 'vitamins', 32900, false],
  9853: ['Цайрын исэлтэй тос', 'Zinc oxide', '10%', 'OINTMENT', 'tube 20 g', 'skin', 5000, false],
};

/** Matches the original product identity, so unrelated or renamed local entries get no source label. */
export function emonosProductUrl(medicine: { brand_name: string; generic_name: string; strength: string | null; dosage_form: string; unit: string }) {
  const match = Object.entries(emonosProducts).find(([, [name, ingredient, strength, form, pack]]) =>
    medicine.brand_name === name && medicine.generic_name === ingredient && medicine.strength === strength && medicine.dosage_form === form && medicine.unit === pack
  );
  return match ? `https://emonos.mn/product/${match[0]}` : null;
}
