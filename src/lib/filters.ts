// Takes the current address and returns it with one filter toggled. Without a value, clears that row.
export const nextFilters = (search: string, key: 'type' | 'stack', value?: string) => {
  const next = new URLSearchParams(search);
  const values = new Set(value ? next.getAll(key) : []);
  if (value && !values.delete(value)) values.add(value);
  next.delete(key);
  values.forEach((v) => next.append(key, v));
  return next;
};
