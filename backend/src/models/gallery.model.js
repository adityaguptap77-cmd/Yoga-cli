const db = require('../db');

const COLUMNS = 'id, title, caption, category, image, alt, wide, status, sort_order, created_at, updated_at';
const asItem = (row) => row ? { ...row, wide: Boolean(row.wide) } : null;

function listPublished(limit) {
  const limitClause = limit === undefined ? '' : ' LIMIT ?';
  const params = limit === undefined ? [] : [limit];
  return db.prepare(`SELECT ${COLUMNS} FROM gallery WHERE status = 'published' ORDER BY sort_order, id${limitClause}`)
    .all(...params).map(asItem);
}

function listAll() {
  return db.prepare(`SELECT ${COLUMNS} FROM gallery ORDER BY sort_order, id`)
    .all().map(asItem);
}

function findById(id) {
  return asItem(db.prepare(`SELECT ${COLUMNS} FROM gallery WHERE id = ?`).get(id));
}

function countAll() {
  return db.prepare('SELECT COUNT(*) AS n FROM gallery').get().n;
}

function create(item) {
  const result = db.prepare(`
    INSERT INTO gallery (title, caption, category, image, alt, wide, status, sort_order)
    VALUES (@title, @caption, @category, @image, @alt, @wide, @status, @sort_order)
  `).run({ ...item, wide: item.wide ? 1 : 0 });
  return findById(result.lastInsertRowid);
}

function update(id, item) {
  db.prepare(`
    UPDATE gallery SET title=@title, caption=@caption, category=@category, image=@image, alt=@alt,
      wide=@wide, status=@status, sort_order=@sort_order, updated_at=datetime('now')
    WHERE id=@id
  `).run({ ...item, id, wide: item.wide ? 1 : 0 });
  return findById(id);
}

function setStatus(id, status) {
  return db.prepare("UPDATE gallery SET status = ?, updated_at = datetime('now') WHERE id = ?")
    .run(status, id).changes;
}

function remove(id) {
  return db.prepare('DELETE FROM gallery WHERE id = ?').run(id).changes;
}

module.exports = { listPublished, listAll, findById, countAll, create, update, setStatus, remove };
