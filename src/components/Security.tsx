import { Shield, Lock, Fingerprint, Smartphone, AlertTriangle, FileCheck } from 'lucide-react';

const securityFeatures = [
  {
    icon: Fingerprint,
    title: 'Face ID & KYC',
    description: 'Chấm công bằng nhận diện khuôn mặt AI. Nhân viên phải xác thực KYC trước khi sử dụng hệ thống'
  },
  {
    icon: Smartphone,
    title: 'Xác Thực 2FA',
    description: 'Đăng nhập yêu cầu OTP hoặc email verification. Bảo vệ tài khoản với xác thực hai yếu tố'
  },
  {
    icon: Lock,
    title: 'Mã Hóa Dữ Liệu',
    description: 'Toàn bộ dữ liệu được mã hóa end-to-end theo chuẩn ISO 27001, lưu trữ trên Cloud an toàn'
  },
  {
    icon: AlertTriangle,
    title: 'Phòng Chống Insider Threat',
    description: 'Giới hạn tải xuống file hàng loạt. Yêu cầu xác thực khi thao tác nhạy cảm'
  },
  {
    icon: FileCheck,
    title: 'Audit Log Chi Tiết',
    description: 'Ghi nhận mọi thao tác trong hệ thống. Truy vết và điều tra khi có sự cố bảo mật'
  },
  {
    icon: Shield,
    title: 'Phân Quyền Linh Hoạt',
    description: 'Kiểm soát truy cập dựa trên vai trò. Đảm bảo nhân viên chỉ truy cập dữ liệu cần thiết'
  }
];

export default function Security() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block p-3 bg-red-600 rounded-lg mb-4">
            <Shield className="w-10 h-10" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Bảo Mật Đa Lớp
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Hệ thống bảo mật toàn diện bảo vệ dữ liệu doanh nghiệp khỏi mọi mối đe dọa nội bộ và bên ngoài
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {securityFeatures.map((feature, index) => (
            <div
              key={index}
              className="p-8 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 hover:border-red-500 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/20"
            >
              <div className="w-14 h-14 bg-red-600/20 rounded-lg flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-red-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-300 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-red-400 mb-2">ISO 27001</div>
              <div className="text-slate-300">Chứng nhận bảo mật</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-400 mb-2">ISO 27017</div>
              <div className="text-slate-300">Bảo mật Cloud</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-400 mb-2">Tier 3</div>
              <div className="text-slate-300">Data Center</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-400 mb-2">99.9%</div>
              <div className="text-slate-300">Uptime SLA</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
