import React from 'react';

interface FooterProps {
  onOpenModal?: (title: string, content: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenModal }) => {
  const handleLinkClick = (title: string, content: string) => {
    if (onOpenModal) {
      onOpenModal(title, content);
    }
  };

  return (
    <footer className="w-full bg-[#f9f9ff] border-t border-[#edf0fc] py-6 transition-colors">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#797587]">
        <div className="flex items-center gap-2">
          <span>© 2024 AVORA AI Learning. Nền tảng luyện tập kỹ năng thuyết trình thông minh.</span>
        </div>

        <div className="flex items-center gap-6">
          <button
            id="footer-terms"
            onClick={() =>
              handleLinkClick(
                'Điều khoản dịch vụ',
                'AVORA cam kết bảo vệ môi trường học tập an toàn, chuyên nghiệp và bảo mật thông tin giọng nói của bạn.'
              )
            }
            className="hover:text-[#4d1bdb] transition-colors cursor-pointer"
          >
            Điều khoản
          </button>
          <button
            id="footer-privacy"
            onClick={() =>
              handleLinkClick(
                'Chính sách bảo mật',
                'Dữ liệu âm thanh và bản ghi luyện tập chỉ được sử dụng cho mục đích phân tích kỹ năng và không chia sẻ cho bên thứ ba.'
              )
            }
            className="hover:text-[#4d1bdb] transition-colors cursor-pointer"
          >
            Bảo mật
          </button>
          <button
            id="footer-contact"
            onClick={() =>
              handleLinkClick(
                'Liên hệ hỗ trợ',
                'Mọi góp ý và hỗ trợ kỹ thuật xin gửi về: support@avora.ai hoặc hotline: 1900 8888.'
              )
            }
            className="hover:text-[#4d1bdb] transition-colors cursor-pointer"
          >
            Liên hệ
          </button>
          <button
            id="footer-guide"
            onClick={() =>
              handleLinkClick(
                'Hướng dẫn sử dụng',
                '1. Chọn dạng kỹ năng (MC, Thuyết trình, v.v.).\n2. Chọn tình huống và bật sự cố bất ngờ nếu muốn thử thách.\n3. Cho phép truy cập Mic và bắt đầu nói theo thời gian quy định.\n4. Xem điểm số chi tiết từ AI và thực hiện bài tập khắc phục.'
              )
            }
            className="hover:text-[#4d1bdb] transition-colors cursor-pointer"
          >
            Hướng dẫn
          </button>
        </div>
      </div>
    </footer>
  );
};
