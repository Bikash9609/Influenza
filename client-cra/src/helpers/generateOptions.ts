export type OptionsListItem = { label: string; value: string };

export function generateOptions(options: string[]): OptionsListItem[] {
  return options.map((item) => ({ label: item, value: item }));
}
