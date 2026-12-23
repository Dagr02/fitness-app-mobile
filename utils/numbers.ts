export const toWholeNumber = (text: string): number => Number(text.replace(/\D/g, ''));

export const toDecimalNumber = (text: string): number => Number(text.replace(',', '.')) || 0;