const centerInfo = {
  name: 'Trung tâm Đào tạo Tin học HCMUTE Tech',
  address: 'Số 01 Võ Văn Ngân, Phường Linh Chiểu, TP. Thủ Đức, TP. Hồ Chí Minh',
  phone: '028 3896 8641',
  email: 'contact@hcmutetech.edu.vn',
};

const courses = [
  {
    id: 1,
    courseName: 'Lập trình Frontend với ReactJS',
    duration: 48,
    tuition: 4500000,
    description: 'Xây dựng ứng dụng web hiện đại với React Hooks, React Router, Context API và kết nối REST API.',
    status: true,
  },
  {
    id: 2,
    courseName: 'Phát triển Backend với Node.js & Express',
    duration: 54,
    tuition: 5200000,
    description: 'Thiết kế RESTful API chuyên nghiệp, xác thực JWT, xử lý lỗi tập trung và triển khai lên Cloud.',
    status: true,
  },
  {
    id: 3,
    courseName: 'React Native - Lập trình Ứng dụng Di động',
    duration: 60,
    tuition: 6000000,
    description: 'Phát triển ứng dụng đa nền tảng iOS & Android bằng React Native và Expo.',
    status: true,
  },
  {
    id: 4,
    courseName: 'Cơ sở dữ liệu MongoDB & Thiết kế Schema',
    duration: 36,
    tuition: 3800000,
    description: 'Làm chủ NoSQL, Mongoose ODM, Indexing và Aggregation Pipeline trên MongoDB Atlas.',
    status: false,
  },
  {
    id: 5,
    courseName: 'Python cho Phân tích Dữ liệu',
    duration: 45,
    tuition: 4800000,
    description: 'Xử lý và trực quan hóa dữ liệu thực tế với NumPy, Pandas và Matplotlib.',
    status: true,
  },
  {
    id: 6,
    courseName: 'Docker & Triển khai Ứng dụng Web (DevOps cơ bản)',
    duration: 30,
    tuition: 3500000,
    description: 'Đóng gói ứng dụng với Docker, thiết lập CI/CD GitHub Actions và triển khai lên Render/Cloud.',
    status: false,
  },
];

module.exports = { centerInfo, courses };
