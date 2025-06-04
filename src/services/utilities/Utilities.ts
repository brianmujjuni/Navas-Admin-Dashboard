export function formartDate(inputDate: any) {
  const [year, month, day] = inputDate.split("-");
  return `${day}-${month}-${year}`;
}
