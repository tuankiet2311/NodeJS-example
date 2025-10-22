const Course = require('../models/Course');
class SiteController {
  // [GET] /
  async home(req, res, next) {
    try {
      const courses = await Course.find({deletedAt: null}).lean();
      res.render('home', { courses });
      // res.json(courses);
    } catch (err) {
      // res.status(400).json({ error: 'Error' });
      next(err);
    }
  }

  // [GET] /search
  search(req, res) {
    res.render('search');
  }
}

module.exports = new SiteController();
