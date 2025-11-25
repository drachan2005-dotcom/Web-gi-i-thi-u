import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'PageDone HRM có mức giá như thế nào?',
    answer: 'PageDone HRM hướng tới phục vụ mọi doanh nghiệp ở mọi quy mô và lĩnh vực. Mức giá phù hợp với nhu cầu sử dụng của từng mô hình kinh doanh. Các module có thể được bán tách rời phù hợp với từng nghiệp vụ cụ thể. Vui lòng đăng ký tư vấn để nhận báo giá chi tiết.'
  },
  {
    question: 'Sử dụng PageDone HRM, dữ liệu doanh nghiệp có được bảo mật không?',
    answer: 'Dữ liệu của doanh nghiệp hoàn toàn được bảo mật khi sử dụng PageDone. Hệ thống lưu trữ thông tin trên Cloud và được bảo mật tối đa theo tiêu chuẩn ISO 27001:2013, ISO 27017:2015, ISO 9001:2015. Trung tâm dữ liệu đạt tiêu chuẩn quốc tế Tier 3.'
  },
  {
    question: 'PageDone HRM có dễ sử dụng không?',
    answer: 'PageDone HRM là nền tảng quản trị nguồn nhân lực đáp ứng mọi nghiệp vụ nhân sự đa ngành nghề. Cả cấp quản lý và nhân viên đều có thể dễ dàng sử dụng. Tài khoản được quản lý dựa trên phân quyền phù hợp. Bạn có thể dùng thử miễn phí 15 ngày để trải nghiệm.'
  },
  {
    question: 'Các tính năng bảo mật của PageDone HRM như thế nào?',
    answer: 'PageDone HRM tích hợp đầy đủ các tính năng bảo mật tiên tiến: chấm công Face ID với AI, định vị GPS, xác thực 2FA/OTP, KYC nhân viên, phòng chống insider threat (giới hạn tải file hàng loạt), audit log chi tiết, mã hóa dữ liệu end-to-end.'
  },
  {
    question: 'PageDone có hỗ trợ cài đặt và hướng dẫn sử dụng không?',
    answer: 'Tất cả khách hàng đều được hỗ trợ cài đặt và đào tạo hướng dẫn sử dụng cơ bản miễn phí. Ngoài ra, khách hàng có thể đăng ký đào tạo nghiệp vụ nâng cao với các chuyên gia của chúng tôi. Hỗ trợ kỹ thuật 24/7.'
  },
  {
    question: 'Các ứng dụng của PageDone hoạt động như thế nào?',
    answer: 'Dữ liệu doanh nghiệp được đồng bộ hóa trong hệ sinh thái PageDone. Chỉ cần 1 lần nhập liệu, dữ liệu nhân viên sẽ được liên thông tới tất cả các ứng dụng khác, tránh sai sót và tiết kiệm thời gian.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Câu Hỏi Thường Gặp
          </h2>
          <p className="text-xl text-slate-600">
            Giải đáp các thắc mắc phổ biến về PageDone HRM
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50 transition-all"
              >
                <span className="text-lg font-semibold text-slate-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-blue-600 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 text-slate-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">Vẫn còn thắc mắc?</p>
          <a
            href="#demo"
            className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all transform hover:scale-105"
          >
            Liên hệ với chúng tôi
          </a>
        </div>
      </div>
    </section>
  );
}
