export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function buildWhatsAppUrl(
  phone: string,
  params?: {
    branch?: string;
    service?: string;
    stylist?: string;
    date?: string;
    time?: string;
    customNote?: string;
  }
): string {
  const cleanPhone = phone.replace(/[^0-9]/g, "");
  
  let message = `Hello Deepak’s Spa Salon,\nI would like to enquire about booking an appointment.`;

  if (params?.branch) {
    message += `\n• Location: ${params.branch}`;
  }
  if (params?.service) {
    message += `\n• Service: ${params.service}`;
  }
  if (params?.stylist) {
    message += `\n• Preferred Specialist: ${params.stylist}`;
  }
  if (params?.date) {
    message += `\n• Preferred Date: ${params.date}`;
  }
  if (params?.time) {
    message += `\n• Preferred Time: ${params.time}`;
  }
  if (params?.customNote) {
    message += `\n• Note: ${params.customNote}`;
  }

  message += `\nPlease let me know available slots. Thank you!`;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
