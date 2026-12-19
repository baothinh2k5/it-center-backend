const { centerInfo, courses } = require('../data/centerData');

// Chức năng 1: GET /health
exports.getHealth = (_req, res) => {
  res.status(200).json({
    success: true,
    status: 'OK',
    message: 'Server đang hoạt động bình thường',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
};

// Chức năng 2: GET /api/center
exports.getCenterInfo = (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Lấy thông tin trung tâm thành công',
    data: centerInfo,
  });
};

// Chức năng 3: GET /api/courses (hỗ trợ lọc ?status=true hoặc ?status=false)
exports.getAllCourses = (req, res) => {
  const { status } = req.query;
  let result = courses;

  if (status !== undefined && status !== '') {
    const normalized = String(status).trim().toLowerCase();
    if (normalized === 'true' || normalized === '1') {
      result = courses.filter((c) => c.status === true);
    } else if (normalized === 'false' || normalized === '0') {
      result = courses.filter((c) => c.status === false);
    } else {
      return res.status(400).json({
        success: false,
        message: 'Tham số status không hợp lệ. Vui lòng dùng status=true hoặc status=false',
      });
    }
  }

  res.status(200).json({
    success: true,
    message: 'Lấy danh sách khóa học thành công',
    total: result.length,
    data: result,
  });
};

// Chức năng 5: GET /api/courses/search?name=React
exports.searchCourses = (req, res) => {
  const keyword = (req.query.name || '').trim();

  if (!keyword) {
    return res.status(400).json({
      success: false,
      message: 'Vui lòng cung cấp từ khóa tìm kiếm qua query ?name= (ví dụ: /api/courses/search?name=React)',
    });
  }

  const lowerKeyword = keyword.toLowerCase();
  const matched = courses.filter((c) => c.courseName.toLowerCase().includes(lowerKeyword));

  if (matched.length === 0) {
    return res.status(404).json({
      success: false,
      message: `Không tìm thấy khóa học nào phù hợp với từ khóa "${keyword}"`,
      total: 0,
      data: [],
    });
  }

  res.status(200).json({
    success: true,
    message: `Tìm thấy ${matched.length} khóa học phù hợp với "${keyword}"`,
    total: matched.length,
    data: matched,
  });
};

// Chức năng 4: GET /api/courses/:id
exports.getCourseById = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Mã khóa học (id) phải là số nguyên dương',
    });
  }

  const course = courses.find((c) => c.id === id);

  if (!course) {
    return res.status(404).json({
      success: false,
      message: `Không tìm thấy khóa học có id = ${id}`,
    });
  }

  res.status(200).json({
    success: true,
    message: 'Lấy thông tin chi tiết khóa học thành công',
    data: course,
  });
};
