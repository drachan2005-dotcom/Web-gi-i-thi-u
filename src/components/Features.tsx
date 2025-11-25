import { Bot, Clock, MapPin, FileCheck, TrendingUp, Users } from 'lucide-react';

const features = [
  {
    icon: Bot,
    title: 'Ứng dụng AI Thông Minh',
    description: 'Hỏi đáp báo cáo, tự động chấm công, tạo đơn từ, trích xuất thông tin giấy tờ với AI'
  },
  {
    icon: Clock,
    title: 'Chấm Công Đa Dạng',
    description: 'GPS, Face ID, QR Code, WiFi. Xử lý linh hoạt ca kíp phức tạp, tự động tạo bảng công'
  },
  {
    icon: MapPin,
    title: 'Định Vị Thông Minh',
    description: 'Theo dõi vị trí nhân viên khi chấm công, đảm bảo nhân viên làm việc đúng địa điểm'
  },
  {
    icon: FileCheck,
    title: 'Quản Lý Thủ Tục',
    description: 'Quy hoạch, bổ nhiệm, thuyên chuyển nhân sự. Quản lý hàng triệu hồ sơ số hóa'
  },
  {
    icon: TrendingUp,
    title: 'Tính Lương Tự Động',
    description: 'Tính lương theo ngày công, ca kíp, OT, doanh số, KPI, sản phẩm. Tự động tính thuế TNCN'
  },
  {
    icon: Users,
    title: 'Đánh Giá Nhân Sự',
    description: 'Quản trị mục tiêu KPI, OKR, BSC. Đánh giá năng lực toàn diện, Performance Review'
  }
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Tính Năng Vượt Trội
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Giải pháp toàn diện từ chấm công, tính lương đến quản trị nhân sự với công nghệ AI tiên tiến
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-slate-50 rounded-xl hover:bg-blue-50 transition-all duration-300 border border-slate-200 hover:border-blue-300 hover:shadow-lg"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-all">
                <feature.icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-all" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
