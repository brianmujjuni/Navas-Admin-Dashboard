export function formartDate(inputDate: any) {
  const [year, month, day] = inputDate.split("-");
  return `${year}-${month}-${day}`;
}

export function formartDate2(inputDate: any) {
  const [year, month, day] = inputDate.split("-");
  return `${day}-${month}-${year}`;
}

export function splitWords(word: string) {
  if (!word) return "";
  const result = word
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
  return result;
}
