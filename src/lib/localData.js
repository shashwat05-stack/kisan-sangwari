const STORAGE_PREFIX = "kisan-sangwari:";

function storageKey(name) {
  return `${STORAGE_PREFIX}${name}`;
}

export function readLocalValue(name, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(storageKey(name));
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeLocalValue(name, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey(name), JSON.stringify(value));
  } catch (error) {
    console.error(`Failed to write local value "${name}":`, error);
  }
}

export function readLocalRecords(name) {
  const records = readLocalValue(name, []);
  if (!Array.isArray(records)) {
    throw new Error(`Saved ${name} data is not a list.`);
  }
  return records;
}

export function createLocalRecord(name, values) {
  const records = readLocalRecords(name);
  const record = {
    ...values,
    id: values.id || globalThis.crypto?.randomUUID?.() || `local-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    created_date: values.created_date || new Date().toISOString(),
  };
  writeLocalValue(name, [record, ...records]);
  return record;
}

export function updateLocalRecord(name, id, changes) {
  const records = readLocalRecords(name);
  const index = records.findIndex((record) => String(record.id) === String(id));
  if (index === -1) {
    throw new Error(`Saved ${name} record ${id} was not found.`);
  }

  const updated = { ...records[index], ...changes };
  records[index] = updated;
  writeLocalValue(name, records);
  return updated;
}
