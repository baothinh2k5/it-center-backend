const express = require('express');
const router = express.Router();
const courseController = require('../controllers/course.controller');

// Chức năng 2: Thông tin trung tâm
router.get('/center', courseController.getCenterInfo);

// Chức năng 5: Tìm kiếm khóa học (đặt trước /courses/:id để không bị xung đột route)
router.get('/courses/search', courseController.searchCourses);

// Chức năng 3: Danh sách khóa học (có hỗ trợ lọc ?status=true)
router.get('/courses', courseController.getAllCourses);

// Chức năng 4: Chi tiết khóa học theo id
router.get('/courses/:id', courseController.getCourseById);

module.exports = router;
