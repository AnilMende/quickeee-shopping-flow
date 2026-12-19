
export function detectCardType(number) {
  const digits = number.replace(/\D/g, "");

  if (/^4/.test(digits)) {
    return "Visa";
  }

  if (
    /^(5[1-5]|2(2[2-9]|[3-6][0-9]|7[01]|720))/.test(digits)
  ) {
    return "Mastercard";
  }

  if (
    /^(508[5-9]|606985|607|608|6521|6522)/.test(digits)
  ) {
    return "RuPay";
  }

  return "Unknown";
}

export function validateUPI(upiId) {
  return /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/.test(
    upiId.trim()
  );
}

export function validateCardNumber(number) {
  const digits = number.replace(/\D/g, "");

  if (digits.length < 12 || digits.length > 19) {
    return false;
  }

  // Luhn checksum
  let sum = 0;
  let shouldDouble = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i]);

    if (shouldDouble) {
      digit *= 2;

      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

export function validateExpiry(expiry) {
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
    return false;
  }

  const [month, year] = expiry.split("/").map(Number);

  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear() % 100;

  return (
    year > currentYear ||
    (year === currentYear && month >= currentMonth)
  );
}

export function validateCVV(cvv) {
  return /^\d{3,4}$/.test(cvv);
}

export function validateAddress(address) {
  return (
    address.fullName.trim().length >= 3 &&
    /^[6-9]\d{9}$/.test(address.phone) &&
    address.addressLine.trim().length >= 5 &&
    address.locality.trim().length >= 2 &&
    address.city.trim().length >= 2 &&
    address.state.trim().length >= 2 &&
    /^\d{6}$/.test(address.pincode)
  );
}
