export const sampleCategories: [string, string][] = [
  ['Pain relief & fever', 'Analgesics and antipyretics'],
  ['Antibiotics', 'Prescription-only antibacterials'],
  ['Vitamins & supplements', 'Vitamins, minerals, supplements'],
  ['Cold, cough & allergy', 'Antihistamines, cough syrups, decongestants'],
  ['Digestive health', 'Antacids, rehydration, laxatives'],
  ['Heart & blood pressure', 'Prescription cardiovascular medicines'],
  ['First aid', 'Antiseptics, dressings, devices'],
  ['Skin care', 'Creams and ointments'],
];

// [brand, generic, strength, form, unit, category#, price, min, rx, barcode]
type MedicineRow = [string, string, string | null, string, string, number, number, number, 0 | 1, string | null];
export const sampleMedicines: MedicineRow[] = [
  ['ParaCare', 'Paracetamol', '500 mg', 'TABLET', 'box of 20', 0, 2500, 30, 0, '4810001000011'],
  ['IbuFast', 'Ibuprofen', '400 mg', 'TABLET', 'box of 20', 0, 4200, 20, 0, '4810001000028'],
  ['ParaCare Kids', 'Paracetamol', '120 mg/5 ml', 'SYRUP', 'bottle 100 ml', 0, 6800, 10, 0, '4810001000035'],
  ['AspiCor', 'Acetylsalicylic acid', '100 mg', 'TABLET', 'box of 30', 5, 3900, 15, 0, null],
  ['Amoxil-M', 'Amoxicillin', '500 mg', 'CAPSULE', 'box of 16', 1, 8900, 15, 1, '4810002000010'],
  ['Azimed', 'Azithromycin', '500 mg', 'TABLET', 'box of 3', 1, 12500, 8, 1, '4810002000027'],
  ['Ciproxin-M', 'Ciprofloxacin', '500 mg', 'TABLET', 'box of 10', 1, 9800, 8, 1, null],
  ['VitaC Max', 'Ascorbic acid', '1000 mg', 'TABLET', 'tube of 20', 2, 12000, 15, 0, '4810003000019'],
  ['D3 Sun', 'Cholecalciferol', '2000 IU', 'CAPSULE', 'box of 60', 2, 18500, 10, 0, '4810003000026'],
  ['ZincPlus', 'Zinc gluconate', '25 mg', 'TABLET', 'box of 30', 2, 9500, 10, 0, null],
  ['Loratin', 'Loratadine', '10 mg', 'TABLET', 'box of 10', 3, 5600, 12, 0, '4810004000018'],
  ['Cetrin', 'Cetirizine', '10 mg', 'TABLET', 'box of 20', 3, 6900, 12, 0, null],
  ['BroncoSyr', 'Ambroxol', '15 mg/5 ml', 'SYRUP', 'bottle 100 ml', 3, 7400, 10, 0, '4810004000025'],
  ['NasoClear', 'Xylometazoline', '0.1 %', 'SPRAY', 'bottle 10 ml', 3, 5900, 10, 0, null],
  ['Omez', 'Omeprazole', '20 mg', 'CAPSULE', 'box of 30', 4, 11200, 10, 0, '4810005000017'],
  ['ReHydra', 'Oral rehydration salts', null, 'POWDER', 'sachet', 4, 900, 40, 0, null],
  ['Loperam', 'Loperamide', '2 mg', 'CAPSULE', 'box of 10', 4, 3600, 10, 0, null],
  ['Amlodip', 'Amlodipine', '5 mg', 'TABLET', 'box of 30', 5, 7800, 10, 1, '4810006000016'],
  ['Losarta', 'Losartan', '50 mg', 'TABLET', 'box of 30', 5, 10400, 10, 1, null],
  ['Betadine-M', 'Povidone-iodine', '10 %', 'OTHER', 'bottle 50 ml', 6, 6500, 8, 0, '4810007000015'],
  ['FlexiBand', 'Adhesive bandages', null, 'DEVICE', 'box of 40', 6, 3200, 10, 0, null],
  ['DigiTherm', 'Digital thermometer', null, 'DEVICE', 'piece', 6, 15000, 3, 0, '4810007000022'],
  ['Hydrocort-M', 'Hydrocortisone', '1 %', 'CREAM', 'tube 15 g', 7, 6200, 6, 0, null],
  ['Panthen', 'Dexpanthenol', '5 %', 'OINTMENT', 'tube 30 g', 7, 8700, 6, 0, null],
];
