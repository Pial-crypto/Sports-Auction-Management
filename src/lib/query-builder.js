// src/lib/query-builder.js
export class QueryBuilder {
  constructor(base = {}) {
    this.filters = { ...base };
  }
  where(key, value) {
    if (value !== undefined && value !== null && value !== "") this.filters[key] = value;
    return this;
  }
  in(key, values) {
    if (Array.isArray(values) && values.length) this.filters[key] = { $in: values };
    return this;
  }
  range(key, min, max) {
    const r = {};
    if (min != null) r.$gte = min;
    if (max != null) r.$lte = max;
    if (Object.keys(r).length) this.filters[key] = r;
    return this;
  }
  search(term, fields) {
    if (term) this.filters.$or = (fields || []).map((f) => ({ [f]: { $regex: term, $options: "i" } }));
    return this;
  }
  sort(field, direction = "asc") {
    this.sortField = field;
    this.sortDirection = direction;
    return this;
  }
  page(p) { this.pageNum = Number(p) || 1; return this; }
  limit(n) { this.limitNum = Number(n) || 20; return this; }
  build() {
    return {
      filters: this.filters,
      sort: this.sortField ? { [this.sortField]: this.sortDirection === "desc" ? -1 : 1 } : null,
      page: this.pageNum || 1,
      limit: this.limitNum || 20,
    };
  }
}
export function createQuery() { return new QueryBuilder(); }
