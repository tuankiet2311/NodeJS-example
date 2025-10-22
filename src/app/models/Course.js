const mongoose = require('mongoose');
// import thư viện tạo slug
const slugify = require('slugify');
// import thư viện xoá mềm delete sort
const mongooseDelete = require('mongoose-delete');

const Schema = mongoose.Schema;

const Course = new Schema(
  {
    name: { type: String, maxLength: 200, required: true },
    description: { type: String, maxLength: 600 },
    image: { type: String, maxLength: 200 },
    videoId: { type: String, required: true },
    level: { type: String },
    slug: { type: String, unique: true },
  },
  {
    timestamps: true,
  },
);

// Tự động generate slug từ name
Course.pre('save', async function (next) {
  if ((this.isModified('name') || this.isNew) && this.name) {
    let baseSlug = slugify(this.name.toString(), { lower: true, strict: true });
    let slug = baseSlug;
    let randomStr = Math.random().toString(36).substring(2, 8);

    // Lặp cho đến khi tìm được slug chưa tồn tại
    while (await mongoose.models.Course.findOne({ slug })) {
      slug = `${baseSlug}-${randomStr}`;
    }

    this.slug = slug;
  }
  next();
});

// khu vực add plugins
Course.plugin(mongooseDelete, { 
  deletedAt : true,
  overrideMethods: 'all',
});

module.exports = mongoose.model('Course', Course);
