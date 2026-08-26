import { Category, PracticeResult, ScenarioItem, UserProfile } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'mc',
    name: 'MC sự kiện',
    description: 'Dẫn chương trình, ứng biến tình huống',
    icon: 'Mic',
  },
  {
    id: 'presentation',
    name: 'Thuyết trình',
    description: 'Trình bày ý tưởng, thuyết phục',
    icon: 'Monitor',
  },
  {
    id: 'interview',
    name: 'Phỏng vấn',
    description: 'Đặt câu hỏi và khai thác thông tin',
    icon: 'Users',
  },
  {
    id: 'livestream',
    name: 'Livestream',
    description: 'Tương tác và giữ chân người xem',
    icon: 'Video',
  },
  {
    id: 'communication',
    name: 'Giao tiếp',
    description: 'Nói chuyện tự tin, hiệu quả hơn',
    icon: 'MessageSquare',
  },
];

export const POPULAR_PRACTICES = [
  {
    id: 'tech-summit-2024',
    title: 'Khai mạc sự kiện công nghệ Tech Summit 2024',
    duration: '5-7 phút',
    categoryTag: 'MC SỰ KIỆN',
    attendees: '500+',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    scenarioId: 'mc-khai-mac',
  },
  {
    id: 'startup-series-a',
    title: 'Thuyết trình gọi vốn dự án Startup Series A',
    duration: '10-12 phút',
    categoryTag: 'THUYẾT TRÌNH',
    difficulty: 'Khó',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80',
    scenarioId: 'pitch-series-a',
  },
  {
    id: 'interview-marketing',
    title: 'Phỏng vấn chuyên sâu chuyên gia Marketing',
    duration: '8-10 phút',
    categoryTag: 'PHỎNG VẤN',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    scenarioId: 'interview-lead',
  },
];

export const SCENARIOS: ScenarioItem[] = [
  {
    id: 'mc-khai-mac',
    categoryId: 'mc',
    title: 'Khai mạc chương trình',
    shortDesc: 'Bạn là MC của một chương trình dành cho sinh viên với khoảng 200 người tham dự.',
    fullDesc: 'Bạn là MC của một chương trình dành cho sinh viên với khoảng 200 người tham dự. Nhiệm vụ của bạn là thu hút sự chú ý, tạo năng lượng tích cực và giới thiệu mục đích chính của sự kiện.',
    duration: '5-7 phút',
    difficulty: 'Dễ',
    audienceSize: '200 sinh viên',
    bannerImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80',
    skills: ['Mở đầu', 'Tạo không khí', 'Giới thiệu', 'Chuyển ý'],
    scriptSteps: [
      {
        time: '00:00 - 00:30',
        title: 'Chào khán giả và giới thiệu chương trình',
        sampleContent: 'Chào mừng toàn thể quý vị đại biểu, các thầy cô và hơn 200 bạn sinh viên nhiệt huyết đã có mặt trong đêm hội hôm nay!',
      },
      {
        time: '00:30 - 01:00',
        title: 'Nêu lý do cuộc thi và ý nghĩa',
        sampleContent: 'Chương trình hôm nay không chỉ là sân chơi học thuật mà còn là bệ phóng kết nối những tài năng trẻ...',
      },
      {
        time: '01:00 - 02:30',
        title: 'Giới thiệu ban tổ chức và nhà tài trợ',
        sampleContent: 'Để sự kiện diễn ra thành công tốt đẹp, chúng tôi xin trân trọng cảm ơn sự đồng hành quý báu từ...',
      },
      {
        time: '02:30 - 03:00',
        title: 'Giới thiệu khách mời',
        sampleContent: 'Đến tham dự cùng chúng ta hôm nay, xin nồng nhiệt chào đón quý vị đại biểu...',
      },
      {
        time: '03:00 - 05:00',
        title: 'Dẫn vào phần tiếp theo',
        sampleContent: 'Và ngay sau đây, hãy cùng đếm ngược 3 - 2 - 1 để chính thức bắt đầu màn tranh tài!',
      },
    ],
    emergencyEvents: [
      {
        title: 'Khách mời chính đến trễ',
        description: 'Ban tổ chức thông báo khách mời chính sẽ đến trễ 10 phút. Bạn sẽ xử lý như thế nào?',
        suggestedAction: 'Tạo minigame giao lưu nhanh với khán giả dưới hội trường hoặc phỏng vấn cảm nghĩ của các bạn sinh viên để giữ nhiệt không khí.',
      },
      {
        title: 'Micro bất ngờ bị rè âm',
        description: 'Micro bị mất tiếng trong 5 giây và phát ra tiếng hú nhẹ. Bạn xử lý như thế nào?',
        suggestedAction: 'Bình tĩnh ra hiệu kỹ thuật đổi micro, nở nụ cười duyên dáng và khuấy động bằng tràng vỗ tay từ khán giả.',
      },
      {
        title: 'Màn hình chiếu bị mất tín hiệu',
        description: 'Slide trình chiếu video khai mạc không hiển thị được. Bạn dẫn dắt tiếp ra sao?',
        suggestedAction: 'Chủ động kể một câu chuyện dẫn nhập ngắn gọn về thông điệp chương trình thay vì đứng chờ đợi.',
      }
    ]
  },
  {
    id: 'mc-gioi-thieu',
    categoryId: 'mc',
    title: 'Giới thiệu khách mời',
    shortDesc: 'Giới thiệu các diễn giả và đại biểu quan trọng lên sân khấu chia sẻ.',
    fullDesc: 'Giới thiệu các diễn giả và đại biểu quan trọng lên sân khấu chia sẻ. Yêu cầu tôn vinh vị thế khách mời với giọng điệu trang trọng và chuẩn mực.',
    duration: '5-6 phút',
    difficulty: 'Dễ',
    bannerImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    skills: ['Tôn vinh', 'Phát âm tên riêng', 'Kiểm soát nhịp độ'],
    scriptSteps: [
      { time: '00:00 - 01:00', title: 'Tạo sự chú ý cho phần xuất hiện' },
      { time: '01:00 - 03:00', title: 'Đọc tiểu sử và thành tựu của diễn giả' },
      { time: '03:00 - 05:00', title: 'Mời lên sân khấu và trao hoa/quà lưu niệm' },
    ],
    emergencyEvents: [
      {
        title: 'Diễn giả chưa sẵn sàng bước lên',
        description: 'Đã đọc tên nhưng diễn giả vẫn đang bận trao đổi phía cánh gà.',
        suggestedAction: 'Nhấn mạnh thêm 1 câu nói truyền cảm hứng nổi tiếng của diễn giả để kéo dài 15 giây lịch thiệp.'
      }
    ]
  },
  {
    id: 'mc-dan-thi',
    categoryId: 'mc',
    title: 'Dẫn dắt phần thi',
    shortDesc: 'Điều phối một cuộc thi nhỏ hoặc minigame tương tác với khán giả.',
    fullDesc: 'Điều phối một cuộc thi nhỏ hoặc minigame tương tác với khán giả. Cần năng lượng dồi dào, giải thích thể lệ rõ ràng và khuấy động không khí.',
    duration: '5-7 phút',
    difficulty: 'Trung bình',
    bannerImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80',
    skills: ['Năng lượng cao', 'Giải thích thể lệ', 'Giao lưu khán giả'],
    scriptSteps: [
      { time: '00:00 - 01:30', title: 'Giới thiệu trò chơi & phần thưởng' },
      { time: '01:30 - 03:30', title: 'Mời thí sinh & phổ biến luật chơi' },
      { time: '03:30 - 06:00', title: 'Dẫn dắt trò chơi & công bố kết quả' },
    ],
    emergencyEvents: [
      {
        title: 'Khán giả rụt rè không ai chịu lên',
        description: 'MC mời nhưng cả khán phòng không ai giơ tay tham gia trò chơi.',
        suggestedAction: 'Bật mí phần quà siêu hấp dẫn hoặc mời một hàng ghế đại diện cử đại biểu để tạo hiệu ứng đám đông.'
      }
    ]
  },
  {
    id: 'mc-be-mac',
    categoryId: 'mc',
    title: 'Bế mạc chương trình',
    shortDesc: 'Tổng kết, cảm ơn và gửi lời chào tạm biệt đến khán giả.',
    fullDesc: 'Tổng kết, cảm ơn và gửi lời chào tạm biệt đến khán giả. Tạo ấn tượng đọng lại và lời kêu gọi hành động cho các chương trình tiếp theo.',
    duration: '3-5 phút',
    difficulty: 'Dễ',
    bannerImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    skills: ['Tổng kết cảm xúc', 'Cảm ơn nhà tài trợ', 'Chào kết'],
    scriptSteps: [
      { time: '00:00 - 01:00', title: 'Lời tri ân và đúc kết cảm xúc' },
      { time: '01:00 - 02:30', title: 'Cảm ơn ê-kíp, nhà tài trợ & khán giả' },
      { time: '02:30 - 04:00', title: 'Lời chào kết và chụp ảnh lưu niệm' },
    ],
    emergencyEvents: [
      {
        title: 'Nhạc kết thúc bật sai bài',
        description: 'Nhạc nền bật bài quá êm dịu thay vì nhạc sôi động bế mạc.',
        suggestedAction: 'Dùng giọng nói sôi nổi để bù đắp năng lượng và đếm nhịp vỗ tay.'
      }
    ]
  },
  {
    id: 'weakness-filler-words',
    categoryId: 'communication',
    title: 'Kiểm soát từ đệm và tốc độ nói khi gặp áp lực',
    shortDesc: 'Khắc phục thói quen dùng từ đệm ừ, à, ờm khi chuyển ý hoặc gặp câu hỏi khó.',
    fullDesc: 'Bài luyện chuyên sâu giúp bạn làm chủ nhịp thở, sử dụng khoảng lặng (pause) thông minh thay vì lạm dụng từ đệm trong khi nói.',
    duration: '10 phút',
    difficulty: 'Trung bình',
    bannerImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    skills: ['Khoảng lặng chiến lược', 'Nhịp thở sâu', 'Từ ngữ dứt khoát'],
    scriptSteps: [
      { time: '00:00 - 03:00', title: 'Luyện đọc đoạn văn loại bỏ từ đệm' },
      { time: '03:00 - 07:00', title: 'Phản xạ trả lời nhanh không dùng ừ/ờ' },
      { time: '07:00 - 10:00', title: 'Thực hành trước áp lực thời gian đếm ngược' },
    ],
    emergencyEvents: [
      {
        title: 'Câu hỏi hóc búa bất ngờ',
        description: 'AI đặt câu hỏi phản biện khó. Hãy im lặng 2 giây lấy hơi trước khi nói.',
        suggestedAction: 'Hít sâu 1 nhịp, nhắc lại câu hỏi của người nghe để có 3 giây suy nghĩ logic.'
      }
    ]
  },
  {
    id: 'next-guest-reflex',
    categoryId: 'mc',
    title: 'Ứng biến nâng cao với khách mời',
    shortDesc: 'Kỹ năng đối đáp thông minh khi khách mời nói quá dài hoặc lạc đề.',
    fullDesc: 'Kỹ năng đối đáp thông minh, ngắt lời khéo léo và xoay chuyển hướng trò chuyện mà không làm phật lòng khách mời trên sân khấu lớn.',
    duration: '7 phút',
    difficulty: 'Trung bình',
    bannerImage: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=80',
    skills: ['Ngắt lời tế nhị', 'Kéo lại chủ đề', 'Hài hước duyên dáng'],
    scriptSteps: [
      { time: '00:00 - 02:00', title: 'Lắng nghe và nắm bắt từ khóa cốt lõi' },
      { time: '02:00 - 05:00', title: 'Kỹ thuật gật đầu đồng thuận và tiếp lời khéo' },
      { time: '05:00 - 07:00', title: 'Dẫn hướng sang phần tiếp theo mạch lạc' },
    ],
    emergencyEvents: [
      {
        title: 'Khách mời say sưa nói quá giờ 5 phút',
        description: 'Đạo diễn nhắc nhở bạn phải kết thúc phần giao lưu ngay lập tức.',
        suggestedAction: 'Tóm tắt 1 câu đắt giá nhất của khách mời rồi mượn ý đó kết chuyển sang tiết mục tiếp theo.'
      }
    ]
  }
];

export const DEFAULT_PRACTICE_RESULT: PracticeResult = {
  scenarioId: 'mc-khai-mac',
  scenarioTitle: 'Khai mạc chương trình',
  categoryName: 'MC Sự kiện',
  date: '12/10/2024',
  overallScore: 74,
  scriptScore: 76,
  reflexScore: 72,
  durationCompleted: '05:00',
  emergencyCount: 1,
  scriptStrengths: [
    'Bạn đã mở đầu tự tin, giọng rõ ràng và tạo được không khí tốt.',
    'Nội dung đầy đủ các ý chính của một phần khai mạc.'
  ],
  scriptImprovements: [
    'Tốc độ nói hơi nhanh ở một số đoạn, sử dụng từ đệm "ừ", "ờm".'
  ],
  reflexStrengths: [
    'Bạn giữ được bình tĩnh khi gặp sự cố.',
    'Cách xử lý khéo léo, không để khán giả nhận thấy sự lúng túng.'
  ],
  reflexImprovements: [
    'Có khoảng lặng hơi dài trước khi đưa ra hướng xử lý.'
  ],
  radarScript: [
    { label: 'Phát âm', score: 80 },
    { label: 'Ngữ điệu', score: 78 },
    { label: 'Ngắt nghỉ', score: 75 },
    { label: 'Từ đệm', score: 65 },
    { label: 'Tốc độ nói', score: 72 },
  ],
  radarReflex: [
    { label: 'Bình tĩnh', score: 85 },
    { label: 'Linh hoạt', score: 75 },
    { label: 'Sáng tạo', score: 70 },
    { label: 'Logic', score: 72 },
    { label: 'Mạch lạc', score: 78 },
  ],
  scoreDetails: [
    { category: 'Phát âm', score: 80 },
    { category: 'Tốc độ nói', score: 72 },
    { category: 'Ngắt nghỉ', score: 75 },
    { category: 'Ngữ điệu', score: 78 },
    { category: 'Từ đệm', score: 65 },
    { category: 'Diễn đạt', score: 75 },
    { category: 'Ứng biến', score: 72 },
  ],
  generalFeedback: 'Bài nói mạch lạc, xử lý tình huống tương đối bình tĩnh. Cần chú ý giảm tần suất sử dụng từ đệm "ừm", "ờ" để bài nói chuyên nghiệp hơn.',
  transcript: [
    { time: '00:05', speaker: 'mc', text: 'Xin nồng nhiệt chào mừng toàn thể quý vị đại biểu, các thầy cô giáo và các bạn sinh viên đã có mặt ngày hôm nay!' },
    { time: '00:22', speaker: 'mc', text: 'Chương trình của chúng ta... ờm... sẽ là một hành trình kết nối đầy cảm xúc.', hasFillerWord: true },
    { time: '00:45', speaker: 'ai', text: '[AI Phân tích] Tốc độ 135 từ/phút (chuẩn), âm lượng đều đặn.' },
    { time: '02:10', speaker: 'mc', text: 'Và... ừ... chúng tôi xin chân thành cảm ơn nhà tài trợ vàng đã luôn sát cánh.', hasFillerWord: true },
    { time: '03:42', speaker: 'ai', text: '[Sự cố bất ngờ]: Khách mời chính đến trễ 10 phút.' },
    { time: '03:50', speaker: 'mc', text: 'Để không khí thêm phần sôi nổi trước khi đón chào vị khách đặc biệt, xin mời cánh tay của 3 bạn sinh viên may mắn nhất giao lưu nhận quà lưu niệm nào!' }
  ]
};

export const INITIAL_USER_PROFILE: UserProfile = {
  name: 'Thu Trang',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  xp: 1250,
  level: 3,
  levelTitle: 'Intermediate',
  nextLevelXp: 1500,
  totalPracticeHours: 12.5,
  avgScore: 78,
  rankPercentile: 15,
  streakDays: 7,
};

export const WEEKLY_PROGRESS_DATA = [
  { week: 'T1', score: 25, label: 'Tuần 1' },
  { week: 'T2', score: 45, label: 'Tuần 2' },
  { week: 'T3', score: 65, label: 'Tuần 3' },
  { week: 'T4', score: 78, label: 'Tuần 4' },
];

export const HISTORY_ITEMS = [
  {
    id: 'h-1',
    title: 'Khai mạc sự kiện',
    category: 'MC Sự kiện',
    date: '12/10/2023',
    score: 82,
    icon: 'Mic',
  },
  {
    id: 'h-2',
    title: 'Giới thiệu sản phẩm mới',
    category: 'Thuyết trình',
    date: '10/10/2023',
    score: 75,
    icon: 'Monitor',
  },
  {
    id: 'h-3',
    title: 'Phản hồi khách hàng',
    category: 'Giao tiếp',
    date: '08/10/2023',
    score: 79,
    icon: 'Users',
  },
  {
    id: 'h-4',
    title: 'Livestream ra mắt BST',
    category: 'Livestream',
    date: '05/10/2023',
    score: 88,
    icon: 'Video',
  },
];

export const LEADERBOARD_USERS = [
  { rank: 1, name: 'Hoàng Nam', xp: 4850, level: 'Lv. 6 Master', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80', streak: 24 },
  { rank: 2, name: 'Thu Trang (Bạn)', xp: 1250, level: 'Lv. 3 Intermediate', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80', streak: 7, isCurrentUser: true },
  { rank: 3, name: 'Minh Anh', xp: 1180, level: 'Lv. 3 Intermediate', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80', streak: 12 },
  { rank: 4, name: 'Quốc Bảo', xp: 980, level: 'Lv. 2 Elementary', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80', streak: 5 },
  { rank: 5, name: 'Lan Hương', xp: 850, level: 'Lv. 2 Elementary', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80', streak: 3 },
];

export const BLOG_POSTS = [
  {
    id: 'b-1',
    title: '5 Kỹ thuật vàng giúp MC xử lý sự cố trễ giờ khách mời',
    category: 'Mẹo MC Sự kiện',
    readTime: '4 phút',
    date: '18/10/2024',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80',
    summary: 'Cách làm chủ sân khấu khi chương trình bị delay, giữ lửa cho khán phòng mà không để lộ sự lúng túng.',
  },
  {
    id: 'b-2',
    title: 'Bí quyết loại bỏ từ đệm "ừm", "ờ", "thì là mà" vĩnh viễn',
    category: 'Kỹ năng giọng nói',
    readTime: '6 phút',
    date: '14/10/2024',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80',
    summary: 'Phương pháp tập thở hoành và sử dụng khoảng lặng quyền lực để tăng độ tin cậy trong bài phát biểu.',
  },
  {
    id: 'b-3',
    title: 'Cách mở đầu bài thuyết trình gọi vốn khiến nhà đầu tư chú ý ngay 30s đầu',
    category: 'Thuyết trình',
    readTime: '5 phút',
    date: '10/10/2024',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
    summary: 'Công thức Hook-Story-Offer giúp bài pitch thu hút và đẩy cao tính thuyết phục.',
  },
];
