export function formartDate(inputDate: any) {
  const [year, month, day] = inputDate.split("-");
  return `${year}-${month}-${day}`;
}

export function formartDate2(inputDate: any) {
  const [year, month, day] = inputDate.split("-");
  return `${day}-${month}-${year}`;
}

