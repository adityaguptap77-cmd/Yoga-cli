const galleryModel = require('../../models/gallery.model');
const { saveImage, removeUpload } = require('../../middleware/upload');
const { clean } = require('../../utils/validate');
const { parsePositiveId } = require('../../utils/helpers');

const CATEGORIES = ['Sound Healing', 'Yoga Therapy', 'Workshops', 'Sanctuary'];
const isChecked = (value) => value === '1' || value === 'true' || value === true;

function readForm(rawBody) {
  const body = rawBody && typeof rawBody === 'object' && !Array.isArray(rawBody) ? rawBody : {};
  const errors = [];
  const title = clean(body.title, 120);
  const caption = clean(body.caption, 600);
  const category = clean(body.category, 40);
  const alt = clean(body.alt, 200);
  const status = clean(body.status, 12);
  const rawOrder = clean(body.sort_order, 5);
  const sort_order = rawOrder === '' ? 0 : /^\d+$/.test(rawOrder) ? Number(rawOrder) : Number.NaN;

  if (title.length < 3) errors.push('Add a title (at least 3 characters).');
  if (!CATEGORIES.includes(category)) errors.push('Choose a valid gallery category.');
  if (!alt) errors.push('Add a short image description for accessibility.');
  if (status !== 'draft' && status !== 'published') errors.push('Choose draft or published status.');
  if (!Number.isInteger(sort_order) || sort_order < 0 || sort_order > 9999) errors.push('Display order must be a whole number from 0 to 9999.');

  return {
    errors,
    data: {
      title,
      caption,
      category,
      alt,
      status,
      sort_order,
      wide: isChecked(body.wide),
    },
  };
}

exports.list = (req, res) => {
  res.json({ ok: true, gallery: galleryModel.listAll() });
};

exports.get = (req, res) => {
  const id = parsePositiveId(req.params.id);
  const item = id ? galleryModel.findById(id) : null;
  if (!item) return res.status(404).json({ ok: false, message: 'Gallery photo not found.' });
  res.json({ ok: true, item });
};

exports.create = (req, res) => {
  const { data, errors } = readForm(req.body);
  const image = saveImage(req.file);
  if (image.error) errors.push(image.error);
  if (!image.path) errors.push('Choose a photo to upload.');
  if (errors.length) {
    if (image.path) removeUpload(image.path);
    return res.status(422).json({ ok: false, message: errors[0], errors });
  }
  let item;
  try {
    item = galleryModel.create({ ...data, image: image.path });
  } catch (err) {
    removeUpload(image.path);
    throw err;
  }
  res.status(201).json({ ok: true, item, message: data.status === 'published' ? 'Gallery photo published.' : 'Gallery photo saved as a draft.' });
};

exports.update = (req, res) => {
  const id = parsePositiveId(req.params.id);
  const existing = id ? galleryModel.findById(id) : null;
  if (!existing) return res.status(404).json({ ok: false, message: 'Gallery photo not found.' });

  const { data, errors } = readForm(req.body);
  const upload = saveImage(req.file);
  if (upload.error) errors.push(upload.error);
  const removeImage = req.body && isChecked(req.body.remove_image);
  const image = upload.path || (removeImage ? '' : existing.image);
  if (!image && data.status === 'published') errors.push('Upload a photo before publishing this gallery item.');
  if (errors.length) {
    if (upload.path) removeUpload(upload.path);
    return res.status(422).json({ ok: false, message: errors[0], errors });
  }

  let item;
  try {
    item = galleryModel.update(id, { ...data, image });
  } catch (err) {
    if (upload.path) removeUpload(upload.path);
    throw err;
  }
  if (existing.image !== image) removeUpload(existing.image);
  res.json({ ok: true, item, message: data.status === 'published' ? 'Gallery photo updated.' : 'Gallery photo saved as a draft.' });
};

exports.toggle = (req, res) => {
  const id = parsePositiveId(req.params.id);
  const item = id ? galleryModel.findById(id) : null;
  if (!item) return res.status(404).json({ ok: false, message: 'Gallery photo not found.' });
  const status = item.status === 'published' ? 'draft' : 'published';
  if (status === 'published' && !item.image) return res.status(422).json({ ok: false, message: 'Upload a photo before publishing this gallery item.' });
  galleryModel.setStatus(id, status);
  res.json({ ok: true, status, message: status === 'published' ? 'Gallery photo published.' : 'Gallery photo moved to drafts.' });
};

exports.remove = (req, res) => {
  const id = parsePositiveId(req.params.id);
  const item = id ? galleryModel.findById(id) : null;
  if (!item) return res.status(404).json({ ok: false, message: 'Gallery photo not found.' });
  galleryModel.remove(id);
  removeUpload(item.image);
  res.json({ ok: true, message: 'Gallery photo deleted.' });
};
