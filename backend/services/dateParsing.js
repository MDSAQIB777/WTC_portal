                            /*Made By Ayush Pal */
export const parseDate = (input) => {
  if (!input || typeof input !== "string") return null;
  const parts = input.split("/");
  if (parts.length === 3) {
    const [day, month, year] = parts;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }
  return input; // fallback if already correct
};