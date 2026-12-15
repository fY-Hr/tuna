// function to get a string from a FormDataEntryValue, or return an empty string if it's null
// for the sake of typescript!! yiiha
export const getString = (value: FormDataEntryValue | null) => {
  return typeof value === "string" ? value : "";
}
