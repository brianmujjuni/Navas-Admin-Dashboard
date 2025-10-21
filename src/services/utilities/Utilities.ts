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

export function getInitials (name: string) {
  if (!name) return "";
  const words = name.split("_");
  let initials = "";
  for (let i = 0; i < Math.min(words.length, 2); i++) {
    initials += words[i][0];
  }

  return initials.toUpperCase();
};
