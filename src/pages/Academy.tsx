import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { MaterialIcon } from '../components/MaterialIcon';
import { BlurImage } from '../components/BlurImage';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Gift } from 'lucide-react';

export default function Academy() {
  const { t, language } = useLanguage();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const agentLink = 'https://academy.nboxvietnam.vn/course/khoa-hoc-ai-agent';
  const videoLink = 'https://academy.nboxvietnam.vn/course/khoa-hoc-archviz-ai-video';
  // TODO: bổ sung link khi có — để trống thì nút hiển thị nhưng không bấm được
  const renderRegisterLink = '';
  const combo2Link = '';
  const combo3Link = '';
  const ExtButton = ({ href, className, children }: { href?: string; className: string; children: React.ReactNode }) =>
    href ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    ) : (
      <span role="link" aria-disabled="true" className={`${className} cursor-not-allowed opacity-50 pointer-events-none select-none`}>
        {children}
      </span>
    );
  const trialLink = 'https://drive.google.com/drive/folders/1BpgYreZ22JVlrRvumBftILWDlYlTpcqH?usp=sharing';
  const TrialArrow = ({ flip = false }: { flip?: boolean }) => (
    <motion.svg
      viewBox="0 0 64 16"
      className="w-10 md:w-16 h-4 text-primary shrink-0"
      style={{ rotate: flip ? 180 : 0 }}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      animate={{ x: flip ? [0, -6, 0] : [0, 6, 0] }}
      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <path d="M2 8h58M52 2l8 6-8 6" />
    </motion.svg>
  );
  const renderVnd = (value: string) => {
    if (value.endsWith('đ')) {
      return (
        <>
          {value.slice(0, -1)}
          <span className="normal-case">đ</span>
        </>
      );
    }
    return value;
  };

  const courses: Array<{
    title: string;
    description: string;
    perkLabel: string;
    perk: string;
    image: string;
    detailLink: string;
    internal?: boolean;
    registerLink: string;
    isNew?: boolean;
    price: { old: string; now: string; alumni: string };
    hasGift?: boolean;
  }> = [
    {
      title: 'Render AI thực chiến',
      description: language === 'vi'
        ? 'Hướng dẫn học viên ứng dụng các phần mềm Render AI vào công việc, giúp tăng tốc độ xử lý hình. Đồng thời chia sẻ cách đồng bộ nội-ngoại thất khi dùng AI render nhiều hình.'
        : 'Learn to apply AI rendering software to your daily work and speed up image processing, plus how to keep interiors and exteriors consistent when rendering many images with AI.',
      perkLabel: language === 'vi' ? 'Quà tặng' : 'Gift',
      perk: language === 'vi' ? 'App Render Online & 3 App tiện ích khác' : 'Online Render App & 3 other utility apps',
      image: '/app/course-render.webp',
      detailLink: '/courses/course-render-ai',
      internal: true,
      registerLink: renderRegisterLink,
      price: language === 'vi'
        ? { old: '4.000.000đ', now: '3.600.000đ', alumni: '3.200.000đ' }
        : { old: '4,000,000 VND', now: '3,600,000 VND', alumni: '3,200,000 VND' },
    },
    {
      title: 'Archviz AI Video',
      description: language === 'vi'
        ? 'Ứng dụng làm video AI cho ngành kiến trúc, diễn họa, nội-ngoại thất... Nắm kỹ cách tạo video AI chất lượng cao trên nhiều mô hình khác nhau. Từ đó xây dựng THCN hiệu quả.'
        : 'AI video for architecture, visualization, interiors and exteriors. Master high-quality AI video across many models and build an effective personal brand.',
      perkLabel: language === 'vi' ? 'Quà tặng' : 'Gift',
      perk: language === 'vi' ? 'App Video Online & 3 App tiện ích khác' : 'Online Video App & 3 other utility apps',
      image: '/app/course-ai-video.webp',
      detailLink: videoLink,
      registerLink: videoLink,
      isNew: true,
      price: language === 'vi'
        ? { old: '2.500.000đ', now: '2.000.000đ', alumni: '1.200.000đ' }
        : { old: '2,500,000 VND', now: '2,000,000 VND', alumni: '1,200,000 VND' },
    },
    {
      title: 'AI Agents for Architect',
      description: language === 'vi'
        ? 'Khóa học sẽ giúp các Kiến trúc sư xây dựng quy trình AI làm việc tự động một cách hiệu quả. Làm việc với Chat GPT, Codex dựng hình và Vibe Code để tự tạo riêng 1 app AI cá nhân.'
        : 'Helps architects build effective automated AI workflows. Work with ChatGPT, Codex for modeling and Vibe Code to create your own personal AI app.',
      perkLabel: language === 'vi' ? 'Học thử free' : 'Free trial',
      perk: language === 'vi' ? 'Liên hệ để nhận hướng dẫn chi tiết' : 'Contact us for detailed instructions',
      image: '/app/course-ai-agent.webp',
      detailLink: agentLink,
      registerLink: agentLink,
      isNew: true,
      hasGift: true,
      price: language === 'vi'
        ? { old: '6.000.000đ', now: '5.200.000đ', alumni: '4.200.000đ' }
        : { old: '6,000,000 VND', now: '5,200,000 VND', alumni: '4,200,000 VND' },
    },
  ];

  const hasAnyGift = courses.some((c) => c.hasGift);

  const testimonials = language === 'vi' ? [
    { name: 'KTS. Hoàng Anh', role: 'Designer', text: 'Trước đây mình khá “ngợp” vì có quá nhiều tool AI nhưng không biết áp dụng thế nào. Sau khóa Render AI của NBOX, mình đã hiểu rõ nên dùng AI ở bước nào, tối ưu ra sao và rút ngắn thời gian làm việc đáng kể.' },
    { name: 'Minh Nhật', role: 'Architect', text: 'Mình làm diễn họa nhiều năm nên khá “khó tính” với tool mới. Nhưng khóa học của NBOX đã giúp mình áp dụng AI vào dự án thật và thấy hiệu quả rõ ràng, mình cũng đã thay đổi cách nhìn về AI rất nhiều.' },
    { name: 'Thanh Hằng', role: 'Interior Designer', text: 'Điểm mình thích nhất là khóa học không dạy lan man mà đi thẳng vào vấn đề thực tế, có lộ trình học rõ ràng. Học xong mình có thể tự tối ưu workflow bằng AI, tiết kiệm rất nhiều thời gian.' },
    { name: 'Quốc Bảo', role: 'Visualizer', text: 'Trước đây mỗi lần chỉnh sửa hình ảnh rất mất thời gian, đặc biệt là ánh sáng và vật liệu. Sau khóa Render AI, mình xử lý nhanh hơn rất nhiều mà chất lượng vẫn đảm bảo.' },
    { name: 'Diệu Linh', role: 'Real Estate Agent', text: 'Khóa Video AI giúp mình tạo được các video dự án nhanh hơn trước rất nhiều. Quan trọng là video trực quan hơn nên khách hàng cũng dễ tiếp cận hơn khi mình gửi thông tin.' },
    { name: 'Mạnh Hùng', role: '3D Artist', text: 'Điều mình đánh giá cao ở NBOX Academy là tính thực tế. Không phải học xong để đó, mà có thể áp dụng ngay vào công việc hiện tại.' },
    { name: 'Lê Nam', role: 'Architect', text: 'Trước đây mình gần như chưa biết gì về AI, nhưng khóa học hướng dẫn khá rõ ràng và dễ hiểu. Sau khóa học mình đã có thể dùng AI cho công việc hiện tại.' },
    { name: 'Mai Phương', role: 'Student', text: 'Việc có Ứng dụng AI riêng đi kèm khóa học là điểm mình thấy rất khác biệt. Không cần phải tự mò quá nhiều tool bên ngoài, học xong là có thể dùng ngay.' },
    { name: 'Thế Vinh', role: 'Project Manager', text: 'Khóa học không chỉ giúp mình biết thêm về AI, mà thay đổi cách mình làm việc hằng ngày. Đây là điều mình thấy đáng giá nhất.' },
    { name: 'Ngọc Lan', role: 'Freelancer', text: 'Sau khi học Render AI, mình tiếp tục đăng ký Video AI vì thấy cách dạy rất thực tế và dễ áp dụng. Đây là một trong những khóa học hiếm mà mình thấy “đáng tiền”.' },
  ] : [
    { name: 'Arch. Hoang Anh', role: 'Designer', text: 'I used to feel "overwhelmed" by many AI tools but didn\'t know how to apply them. After the NBOX AI Render course, I clearly understood where to use AI, how to optimize it, and significantly shorten my working time.' },
    { name: 'Minh Nhat', role: 'Architect', text: 'I\'ve been doing visualization for many years, so I\'m quite "picky" with new tools. But the NBOX course helped me apply AI to real projects and see clear results. My view of AI has changed a lot.' },
    { name: 'Thanh Hang', role: 'Interior Designer', text: 'What I liked most is that the course gets straight to the point with a clear learning path. After finishing, I can optimize my workflow with AI and save a lot of time.' },
    { name: 'Quoc Bao', role: 'Visualizer', text: 'Previously, editing images took a lot of time, especially lighting and materials. After the AI Render course, I process them much faster while maintaining quality.' },
    { name: 'Dieu Linh', role: 'Real Estate Agent', text: 'The AI Video course helped me create project videos much faster than before. Most importantly, visually intuitive videos make it easier for clients to get information.' },
    { name: 'Manh Hung', role: '3D Artist', text: 'What I appreciate about NBOX Academy is its practicality. You don\'t just learn and leave it there; you can apply it immediately to your current work.' },
    { name: 'Le Nam', role: 'Architect', text: 'I knew almost nothing about AI before, but the course is very clear and easy to understand. After finishing, I was able to apply AI to my current job.' },
    { name: 'Mai Phuong', role: 'Student', text: 'Having a private AI App with the course is a major differentiator. No need to look for external tools; you can use it immediately after learning.' },
    { name: 'The Vinh', role: 'Project Manager', text: 'The course didn\'t just teach me about AI; it changed how I work daily. This is what I value most.' },
    { name: 'Ngoc Lan', role: 'Freelancer', text: 'After Rent AI, I signed up for AI Video because the teaching is very practical and easy to apply. This is one of the rare courses I find "worth the money".' },
  ];

  const faqs = language === 'vi' ? [
    { 
      q: 'Khóa học là online hay offline?', 
      a: 'Học viên sẽ được học qua video bài giảng online. Giúp bạn linh hoạt về thời gian và địa điểm.' 
    },
    { 
      q: 'Khóa học có được cập nhật khi AI thay đổi không?', 
      a: 'Nội dung khóa học được cập nhật liên tục theo sự phát triển của AI. Bạn chỉ cần đăng ký một lần và có thể truy cập, học tập lâu dài với các nội dung mới.' 
    },
    { 
      q: 'Tôi có được hỗ trợ trong quá trình học không?', 
      a: 'Khi trở thành học viên, bạn sẽ được add vào group Zalo và có admin luôn sẵn sàng giải đáp và hỗ trợ 24/7.' 
    },
    { 
      q: 'NBOX AI có gói dùng thử miễn phí không?', 
      a: 'Hàng tuần, Facebook Trần Minh Nhật đều sẽ tung ra những slot trải nghiệm cho mọi người dùng thử.' 
    },
    { 
      q: 'Thời hạn sử dụng ứng dụng và khóa học là bao lâu?',
      a: 'Cả khóa học và ứng dụng đều có giá trị vĩnh viễn, bạn chỉ cần mua 1 lần và sử dụng trọn đời.'
    },
    { 
      q: 'Có chi phí phát sinh trong quá trình sử dụng không?', 
      a: 'NBOX AI không thu phí duy trì ứng dụng. Chỉ khi tạo ảnh, bạn sẽ cần trả phí API. Nói một cách dễ hiểu là NBOX tặng bạn “chiếc xe”, bạn cần tự đổ “xăng” khi sử dụng.'
    },
    { 
      q: 'Ứng dụng có xuất được ảnh 4K không?',
      a: 'Ứng dụng xuất được ảnh 4K nhé, đảm bảo chất lượng sắc nét phục vụ cho dự án.'
    },
  ] : [
    { 
      q: 'Is the course online or offline?', 
      a: 'Students will learn through online video lectures, giving you flexibility in time and location.' 
    },
    { 
      q: 'Is the course updated as AI changes?', 
      a: 'The course content is continuously updated according to AI developments. You only need to register once and can access and study for a long time with new content.' 
    },
    { 
      q: 'Will I be supported during the course?', 
      a: 'Once you become a student, you will be added to a Zalo group with admins always ready to answer and support 24/7.' 
    },
    { 
      q: 'Does NBOX AI have a free trial?', 
      a: 'Every week, Tran Minh Nhat\'s Facebook page releases trial slots for everyone to test.' 
    },
    { 
      q: 'How long can I use the app and the course?', 
      a: 'Both the course and the app have lifelong value; you only need to buy once and use it forever.' 
    },
    { 
      q: 'Are there any hidden costs during use?', 
      a: 'NBOX AI does not charge app maintenance fees. You only pay API fees when creating images. Simply put, NBOX gives you "the car", and you provide the "gas".' 
    },
    { 
      q: 'Can the app export 4K images?', 
      a: 'The app can export 4K images, ensuring sharp quality for projects.' 
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <main className="editorial-grid overflow-hidden pt-8 space-y-8 md:space-y-12 md:pt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-8 text-center pt-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="space-y-4"
        >
          <h1 className="text-3xl md:text-6xl font-headline font-black uppercase tracking-tighter text-on-surface">
            {language === 'vi' ? (
              <>CÁC KHÓA HỌC <span className="italic">HIỆN CÓ</span></>
            ) : (
              <>AVAILABLE <span className="italic">COURSES</span></>
            )}
          </h1>
          <div className="flex items-center justify-center gap-3 md:gap-5">
            <TrialArrow />
            <a
              href={trialLink}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center rounded-2xl bg-primary px-8 py-3 md:px-10 md:py-4 font-headline font-black uppercase tracking-widest text-sm md:text-base text-white shadow-[0_0_40px_rgba(203,123,62,0.45)] transition-transform hover:scale-[1.03]"
            >              {language === 'vi' ? 'HỌC THỬ MIỄN PHÍ' : 'FREE TRIAL'}
            </a>
            <TrialArrow flip />
          </div>
        </motion.div>
      </div>

      {/* Courses */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-y-0">
          {courses.map((course, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-card relative rounded-2xl md:rounded-[1.5rem] overflow-hidden border border-on-surface/10 hover:border-primary/30 transition-all flex flex-col lg:grid lg:grid-rows-subgrid lg:row-span-6 lg:gap-0"
            >
              <div className="aspect-video relative overflow-hidden">
                <BlurImage src={course.image} alt={course.title} eager />
                <span className="absolute left-3 top-3 flex size-9 items-center justify-center rounded-full bg-surface/90 font-headline font-black text-on-surface shadow">
                  {i + 1}
                </span>
                {course.isNew && (
                  <span className="absolute right-3 top-3 rounded-full bg-red-600 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white shadow-lg">
                    New!
                  </span>
                )}
              </div>
              <h3 className="px-6 md:px-7 pt-6 md:pt-7 flex items-center justify-center text-center text-balance text-xl md:text-2xl font-headline font-black uppercase text-on-surface tracking-tight">{course.title}</h3>
                  <p className="px-6 md:px-7 pt-4 text-xs md:text-sm leading-relaxed text-on-surface-variant">{course.description}</p>
                  <div className="px-6 md:px-7 pt-4 flex items-start gap-2 text-xs md:text-sm">
                    <Gift className="mt-0.5 size-4 shrink-0 text-primary" />
                    <div>
                      <span className="font-black uppercase tracking-wider text-on-surface">{course.perkLabel}:</span>{' '}
                      <span className="text-on-surface-variant">{course.perk}</span>
                    </div>
                  </div>

                  <div className="px-6 md:px-7 pt-5 space-y-3">
                    <p className="text-center text-sm font-black tracking-widest text-on-surface/40 line-through">
                      {language === 'vi' ? renderVnd(course.price.old) : course.price.old}
                    </p>
                    <div className="rounded-2xl border border-primary/20 bg-primary/10 p-4 text-center">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface/70">
                        {language === 'vi' ? 'Đăng ký trong 2026' : 'Register in 2026'}
                      </p>
                      <p className="mt-1 text-2xl md:text-3xl font-black tracking-wider text-on-surface">
                        {language === 'vi' ? renderVnd(course.price.now) : course.price.now}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-primary-container/30 bg-primary-container/10 p-4 text-center">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface/70">
                        {language === 'vi' ? 'Giá học viên cũ' : 'Alumni price'}
                      </p>
                      <p className="mt-1 text-2xl md:text-3xl font-black tracking-wider text-on-surface">
                        {language === 'vi' ? renderVnd(course.price.alumni) : course.price.alumni}
                      </p>
                    </div>
                  </div>

                <div className="px-6 md:px-7 pt-6 pb-6 md:pb-7 flex flex-col justify-end gap-3 flex-grow">
                  {course.internal ? (
                    <Link
                      to={course.detailLink}
                      className="block w-full py-3 md:py-4 rounded-lg border border-primary/30 text-primary font-headline font-black uppercase tracking-[0.1em] text-xs md:text-sm text-center hover:bg-primary/5 transition-colors"
                    >
                      {t('course.render.details')}
                    </Link>
                  ) : (
                    <a
                      href={course.detailLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full py-3 md:py-4 rounded-lg border border-primary/30 text-primary font-headline font-black uppercase tracking-[0.1em] text-xs md:text-sm text-center hover:bg-primary/5 transition-colors"
                    >
                      {t('course.render.details')}
                    </a>
                  )}
                  {course.hasGift ? (
                    <Link
                      to="/qua-tang-uu-dai"
                      className="flex w-full items-center justify-center gap-2 py-3 md:py-4 rounded-lg border border-dashed border-primary-container/50 bg-primary-container/10 text-primary-container font-headline font-black uppercase tracking-[0.1em] text-xs md:text-sm text-center hover:bg-primary-container/20 transition-colors"
                    >
                      <Gift className="size-4" />
                      {language === 'vi' ? 'QUÀ TẶNG ƯU ĐÃI' : 'GIFTS & OFFERS'}
                    </Link>
                  ) : (
                    hasAnyGift && <div aria-hidden="true" className="hidden lg:block py-3 md:py-4 text-xs md:text-sm border border-transparent">&nbsp;</div>
                  )}
                  <ExtButton
                    href={course.registerLink}
                    className="block w-full py-3 md:py-4 rounded-lg bg-primary text-on-primary-fixed font-headline font-black uppercase tracking-[0.1em] text-xs md:text-sm text-center shadow-[0_0_20px_rgba(255,122,47,0.2)] hover:scale-[1.02] transition-transform"
                  >
                    {language === 'vi' ? 'ĐĂNG KÝ' : 'REGISTER'}
                  </ExtButton>
                </div>
            </motion.div>
          ))}
        </div>

        {/* Combos */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <div className="glass-card rounded-2xl border border-on-surface/10 p-6 md:p-8 flex flex-col items-center justify-center gap-4 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary">COMBO</p>
            <h3 className="text-2xl font-headline font-black uppercase tracking-tight text-on-surface">
              {language === 'vi' ? 'Combo 2 khoá học' : '2-course combo'}
            </h3>
            <span className="inline-block rounded-full bg-primary/15 px-4 py-1 text-sm font-black uppercase tracking-widest text-primary">
              {language === 'vi' ? 'Giảm thêm 10%' : 'Extra 10% off'}
            </span>
            <ExtButton
              href={combo2Link}
              className="mt-2 inline-flex items-center justify-center rounded-xl border border-primary/30 px-8 py-3 font-headline font-extrabold uppercase tracking-widest text-sm text-primary hover:bg-primary/5 transition-colors"
            >
              {language === 'vi' ? 'LIÊN HỆ ĐĂNG KÝ' : 'CONTACT TO REGISTER'}
            </ExtButton>
          </div>

          <div className="glass-card relative rounded-2xl border border-primary/30 p-6 md:p-8 lg:col-span-2 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <span className="absolute right-4 top-4 rounded-full bg-red-600 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white shadow-lg">
              Hot!
            </span>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary">COMBO</p>
              <h3 className="mt-2 text-2xl font-headline font-black uppercase tracking-tight text-on-surface">
                {language === 'vi' ? 'Combo 3 khoá học' : '3-course combo'}
              </h3>
              <p className="mt-2 text-lg font-black tracking-widest text-on-surface/40 line-through">
                {language === 'vi' ? renderVnd('8.000.000đ') : '8,000,000 VND'}
              </p>
              <p className="mt-1 text-xs text-on-surface-variant">
                RENDER AI + ARCHVIZ AI VIDEO + AI AGENTS FOR ARCHITECT
              </p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="rounded-2xl border border-primary/20 bg-primary/10 px-8 py-4 text-center">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface/70">
                  {language === 'vi' ? 'Giá đăng ký sớm' : 'Early-bird price'}
                </p>
                <p className="mt-1 text-3xl md:text-4xl font-black tracking-wider text-on-surface">
                  {language === 'vi' ? renderVnd('6.999.000đ') : '6,999,000 VND'}
                </p>
              </div>
              <ExtButton
                href={combo3Link}
                className="inline-flex items-center justify-center rounded-xl bg-primary px-10 py-4 text-center font-headline font-extrabold uppercase tracking-widest text-on-primary shadow-[0_0_40px_rgba(203,123,62,0.28)] transition-transform hover:scale-[1.01]"
              >
                {language === 'vi' ? 'ĐĂNG KÝ COMBO' : 'REGISTER COMBO'}
              </ExtButton>
            </div>
          </div>
        </div>

        {/* Course notes */}
        <ul className="mt-10 glass-card rounded-2xl border border-on-surface/10 p-6 md:p-8 space-y-2 text-sm text-on-surface-variant list-disc pl-10 md:pl-12">
          {(language === 'vi' ? [
            'Có xuất hóa đơn VAT.',
            'Học qua video trên website, chủ động thời gian.',
            'Support qua nhóm chung hoặc nhắn tin riêng.',
            'Khóa học được cập nhật liên tục theo xu hướng AI mới nhất.',
            'Gắn tag “Học viên” → Luôn được áp dụng các mức giảm giá sâu nhất khi mua các sản phẩm NBOX AI.',
            'Các App tặng kèm (tùy khóa học) - Học viên có quyền truy cập trọn đời (Miễn phần phí thuê app). Chi phí mua Gateway tạo ảnh/Credit tạo video chưa bao gồm.',
          ] : [
            'VAT invoices available.',
            'Learn via videos on the website, at your own pace.',
            'Support via the shared group or private messages.',
            'Courses are continuously updated with the latest AI trends.',
            'Tagged as “Student” → always get the deepest discounts on NBOX AI products.',
            'Bonus apps (depending on the course) - lifetime access for students (no app rental fee). Image-generation Gateway / video credits are not included.',
          ]).map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </section>

      {/* Testimonials Slider */}
      <section className="bg-surface-container py-20 md:py-32 px-6 md:px-8 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
             <h2 className="text-3xl md:text-6xl font-headline font-black uppercase tracking-tighter max-w-4xl mx-auto text-on-surface">
                {t('academy.testimonials.title')}
             </h2>
          </div>
          
          <div className="relative h-[300px] md:h-[250px] max-w-4xl mx-auto">
             <AnimatePresence mode='wait'>
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 md:px-12"
                >
                   <MaterialIcon name="format_quote" className="mb-4 md:mb-6 size-16 text-primary opacity-20 md:size-24" strokeWidth={1.25} />
                   <p className="text-lg md:text-2xl lg:text-3xl font-medium text-on-surface italic mb-6 md:mb-8 leading-relaxed">
                      "{testimonials[activeTestimonial].text}"
                   </p>
                   <div>
                      <h4 className="text-primary font-headline font-black uppercase tracking-widest text-base md:text-lg">{testimonials[activeTestimonial].name}</h4>
                      <p className="text-on-surface-variant text-[10px] uppercase font-bold tracking-widest mt-1">{testimonials[activeTestimonial].role}</p>
                   </div>
                </motion.div>
             </AnimatePresence>
          </div>
          
          <div className="flex justify-center gap-2 md:gap-3 mt-8 md:mt-12">
             {testimonials.map((_, i) => (
               <button 
                key={i} 
                onClick={() => setActiveTestimonial(i)}
                className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full transition-all ${i === activeTestimonial ? 'bg-primary w-6 md:w-8' : 'bg-on-surface/20'}`}
               />
             ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-8 bg-surface-container-low border-t border-on-surface/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-headline font-black uppercase tracking-tighter text-on-surface mb-4">
              {t('academy.faq.title')}
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div 
                key={index}
                initial={false}
                className={`glass-card overflow-hidden border ${activeFaq === index ? 'border-primary/50' : 'border-on-surface/10'} rounded-2xl transition-colors`}
              >
                <button 
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full p-6 text-left flex justify-between items-center group"
                >
                  <span className={`text-lg font-headline font-bold uppercase transition-colors ${activeFaq === index ? 'text-primary' : 'text-on-surface/80 group-hover:text-on-surface'}`}>
                    {faq.q}
                  </span>
                  <MaterialIcon
                    name="expand_more"
                    className={`size-6 shrink-0 transition-transform duration-300 ${activeFaq === index ? 'rotate-180 text-primary' : 'text-on-surface/30'}`}
                    strokeWidth={2}
                  />
                </button>
                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-on-surface-variant leading-relaxed text-base md:text-lg">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
