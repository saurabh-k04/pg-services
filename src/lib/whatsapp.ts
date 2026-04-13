import { BUSINESS } from "@/data/mock-data";

export function getWhatsAppUrl(message?: string): string {
  const baseUrl = `https://wa.me/${BUSINESS.whatsapp}`;
  if (message) {
    return `${baseUrl}?text=${encodeURIComponent(message)}`;
  }
  return baseUrl;
}

export function getWhatsAppUrlForPg(pgName: string): string {
  return getWhatsAppUrl(`Hello, I am interested in your PG (${pgName}). Please share details.`);
}

export function getWhatsAppBookingUrl(pgName: string): string {
  return getWhatsAppUrl(`I would like to book a room at ${pgName}. Please share availability and booking details.`);
}

export function getWhatsAppGeneralUrl(): string {
  return getWhatsAppUrl(`Hello, I am interested in ${BUSINESS.name}. Please share details.`);
}
