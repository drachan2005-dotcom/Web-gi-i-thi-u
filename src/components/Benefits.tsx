import { Users, BarChart3, Shield } from 'lucide-react';

const benefits = [
  {
    icon: Users,
    title: 'Dành cho HR, C&B',
    items: [
      'Báo cáo cập nhật tức thời giúp tham mưu nhanh chóng',
      'Tự động đăng tin tuyển dụng, tạo hợp đồng, tính lương',
      'Quản lý hồ sơ nhân sự tập trung, phân quyền phù hợp',
      'Tiết kiệm 50% thời gian xử lý công việc'
    ]
  },
  {
    icon: BarChart3,
    title: 'Dành cho CEO, Quản lý',
    items: [
      'Góc nhìn 360° về nhân sự, xây dựng chính sách phúc lợi',
      'Dữ liệu thông minh làm cơ sở ra quyết định bổ nhiệm',
      'Nắm bắt nguyên nhân nhân viên rời bỏ để cải thiện',
      'Dashboard theo dõi hiệu suất toàn doanh nghiệp'
    ]
  },
  {
    icon: Shield,
    title: 'Dành cho IT, Kỹ thuật',
    items: [
      'Kết nối API Public với các hệ thống khác',
      'Trung tâm dữ liệu đạt tiêu chuẩn Tier 3',
      'Chứng chỉ ISO 9001, ISO 27001, ISO 27017',
      'Cam kết bảo mật thông tin tuyệt đối'
    ]
  }
];

export default function Benefits() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Lợi Ích Khi Sử Dụng PageDone
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Giải pháp toàn diện cho mọi vị trí trong doanh nghiệp
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-50 to-blue-50 p-8 rounded-xl border border-blue-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                <benefit.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                {benefit.title}
              </h3>
              <ul className="space-y-4">
                {benefit.items.map((item, idx) => (
                  <li key={idx} className="flex items-start text-slate-700">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">
            Nhận tư vấn 1:1 miễn phí
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Cùng tìm hiểu, hỏi đáp trực tiếp để nhanh chóng nhận ra mức độ phù hợp với doanh nghiệp
          </p>
          <a
            href="#demo"
            className="inline-block px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
          >
            Đặt lịch tư vấn ngay
          </a>
        </div>
      </div>
    </section>
  );
}
