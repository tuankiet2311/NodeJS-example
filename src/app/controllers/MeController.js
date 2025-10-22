const Course = require('../models/Course');
class MeController {
  // [GET] me/stored/courses
  async storedCourses(req, res, next) {
    Promise.all([
      Course.find({}).lean(),
      Course.countDocumentsDeleted({})
    ])
    .then(([courses, totalCoursesDeleted]) => {
      res.render('me/stored-courses', { courses, totalCoursesDeleted });
    })
    .catch(next);
  }

  // [GET] me/trash/courses
  async trashCourses(req, res, next) {
    Promise.all([
      Course.findDeleted({}).lean(),
      Course.countDocuments({})
    ])
    .then(([courses, totalCourses]) => {
      res.render('me/trash-courses', { courses, totalCourses });
    })
    .catch(next);
  }
}

module.exports = new MeController();
