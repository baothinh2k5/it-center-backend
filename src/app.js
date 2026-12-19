const express = require('express');
const cors = require('cors');
const courseController = require('./controllers/course.controller');
const apiRoutes = require('./routes/course.routes');
const { notFound, errorHandler } = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Trang chào mừng hiển thị nhanh danh sách API khi mở link Render trên trình duyệt
app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    service: 'IT Training Center Backend API',
    endpoints: {
      health: 'GET /health',
      center: 'GET /api/center',
      allCourses: 'GET /api/courses',
      openCourses: 'GET /api/courses?status=true',
      courseDetail: 'GET /api/courses/:id',
      searchCourses: 'GET /api/courses/search?name=React',
    },
  });
});

// Chức năng 1: Kiểm tra trạng thái Server
app.get('/health', courseController.getHealth);

// Các API nghiệp vụ trung tâm & khóa học
app.use('/api', apiRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
