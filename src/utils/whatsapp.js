// Turns a phone number in almost any format (+234 803 456 7890, 08034567890, etc.)
// plus a message into a valid https://wa.me link.
export const buildWhatsAppLink = (rawNumber, message) => {
  let digits = (rawNumber || "").replace(/[^\d]/g, "");

  // Handle Nigerian local format (0803...) by swapping the leading 0 for the
  // country code, since wa.me needs the full international number.
  if (digits.startsWith("0")) {
    digits = "234" + digits.slice(1);
  }

  const encodedMessage = encodeURIComponent(message || "");
  return `https://wa.me/${digits}?text=${encodedMessage}`;
};
