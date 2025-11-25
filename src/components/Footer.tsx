import { Shield, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center mb-4">
              <Shield className="w-8 h-8 text-blue-400 mr-2" />
              <h3 className="text-2xl font-bold">PageDone</h3>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Giải pháp quản trị nhân sự thông minh với công nghệ AI và bảo mật đa lớp cho doanh nghiệp hiện đại.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Sản phẩm</h4>
            <ul className="space-y-3 text-slate-400">
              <li><a href="#features" className="hover:text-blue-400 transition-colors">Tính năng</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Bảng giá</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Tích hợp</a></li>
              <li><a href="#demo" className="hover:text-blue-400 transition-colors">Dùng thử</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Công ty</h4>
            <ul className="space-y-3 text-slate-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Về chúng tôi</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Khách hàng</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Tuyển dụng</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Liên hệ</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-start">
                <Mail className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                <span>contact@pagedone.com</span>
              </li>
              <li className="flex items-start">
                <Phone className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                <span>1900 xxxx</span>
              </li>
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                <span>Việt Nam</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm mb-4 md:mb-0">
              © 2024 PageDone. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-slate-400">
              <a href="#" className="hover:text-blue-400 transition-colors">Chính sách bảo mật</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Điều khoản sử dụng</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Bảo mật dữ liệu</a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800">
          <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-500">
            <div className="flex items-center">
              <Shield className="w-4 h-4 mr-1" />
              ISO 27001
            </div>
            <div className="flex items-center">
              <Shield className="w-4 h-4 mr-1" />
              ISO 27017
            </div>
            <div className="flex items-center">
              <Shield className="w-4 h-4 mr-1" />
              ISO 9001
            </div>
            <div className="flex items-center">
              <Shield className="w-4 h-4 mr-1" />
              Tier 3 Data Center
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
