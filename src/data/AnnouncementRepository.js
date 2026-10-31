// src/data/AnnouncementRepository.js

export class AnnouncementRepository {
  constructor(db) { this.db = db; this.cache = new Map(); }

  async findById(id) {
    if (this.cache.has(id)) return this.cache.get(id);
    const result = await this.db.findUnique({ where: { id } });
    if (result) this.cache.set(id, result);
    return result;
  }

  async findAll(filters = {}) {
    const results = await this.db.findMany({ where: filters });
    return results;
  }

  async create(data) {
    const result = await this.db.create({ data });
    this.cache.set(result.id, result);
    return result;
  }

  async update(id, data) {
    const result = await this.db.update({ where: { id }, data });
    this.cache.set(id, result);
    return result;
  }

  async delete(id) {
    await this.db.delete({ where: { id } });
    this.cache.delete(id);
    return { deleted: true, id };
  }

  async count(filters = {}) {
    return this.db.count({ where: filters });
  }

  async exists(id) {
    const c = await this.db.count({ where: { id } });
    return c > 0;
  }

  async customQuery1(params) {
    const results = await this.db.findMany({ where: params, orderBy: { createdAt: "desc" } });
    return results;
  }

  async customQuery2(params) {
    const results = await this.db.findMany({ where: params, orderBy: { createdAt: "desc" } });
    return results;
  }

  async customQuery3(params) {
    const results = await this.db.findMany({ where: params, orderBy: { createdAt: "desc" } });
    return results;
  }

  async customQuery4(params) {
    const results = await this.db.findMany({ where: params, orderBy: { createdAt: "desc" } });
    return results;
  }

  async customQuery5(params) {
    const results = await this.db.findMany({ where: params, orderBy: { createdAt: "desc" } });
    return results;
  }

  async customQuery6(params) {
    const results = await this.db.findMany({ where: params, orderBy: { createdAt: "desc" } });
    return results;
  }

  async customQuery7(params) {
    const results = await this.db.findMany({ where: params, orderBy: { createdAt: "desc" } });
    return results;
  }

  async customQuery8(params) {
    const results = await this.db.findMany({ where: params, orderBy: { createdAt: "desc" } });
    return results;
  }

  async customQuery9(params) {
    const results = await this.db.findMany({ where: params, orderBy: { createdAt: "desc" } });
    return results;
  }

  async customQuery10(params) {
    const results = await this.db.findMany({ where: params, orderBy: { createdAt: "desc" } });
    return results;
  }

  clearCache() { this.cache.clear(); }
}

export function createAnnouncementRepository(db) { return new AnnouncementRepository(db); }
export default AnnouncementRepository;
