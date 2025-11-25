import { Factory, ShoppingBag, Building2, Laptop } from 'lucide-react';

const industries = [
  {
    icon: Factory,
    title: 'Ngành Sản Xuất',
    description: 'Xử lý linh hoạt ca kíp phức tạp, tính lương theo sản phẩm, sản lượng, công đoạn',
    features: ['Kết nối máy chấm công', 'Tự động tạo bảng công chuẩn', 'Quản lý BHXH, thai sản']
  },
  {
    icon: ShoppingBag,
    title: 'Thương Mại - Dịch Vụ',
    description: 'Hỗ trợ xoay ca, đổi ca linh hoạt, tránh thiếu người giờ cao điểm',
    features: ['Đồng bộ đa chi nhánh', 'Tính lương theo doanh số, KPI', 'Quản lý hoa hồng']
  },
  {
    icon: Building2,
    title: 'Xây Dựng',
    description: 'Chấm công GPS tại công trường, quản lý hồ sơ hợp đồng, CCCD, bằng cấp',
    features: ['Định vị GPS', 'Quản lý dự án', 'Tính lương linh hoạt']
  },
  {
    icon: Laptop,
    title: 'Công Nghệ & Dịch Vụ',
    description: 'Phù hợp ngành CNTT, Logistics, Quảng cáo, F&B, Du lịch',
    features: ['Làm việc từ xa', 'Đánh giá hiệu suất', 'AI hỗ trợ báo cáo']
  }
];

export default function Industries() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Đáp Ứng Mọi Ngành Nghề
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            17,000+ doanh nghiệp ở mọi lĩnh vực tin dùng PageDone HRM
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start mb-6">
                <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <industry.icon className="w-7 h-7 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {industry.title}
                  </h3>
                  <p className="text-slate-600">
                    {industry.description}
                  </p>
                </div>
              </div>
              <ul className="space-y-3">
                {industry.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-slate-700">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
