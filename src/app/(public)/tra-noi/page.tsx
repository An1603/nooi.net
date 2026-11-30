'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';

const CHANG = [
  { t: '0–5', name: 'MỞ', desc: 'Không ai phải giới thiệu bằng chức danh. Chỉ tên và một câu: hôm nay bạn mang theo điều gì.' },
  { t: '5–15', name: 'CHẠM', desc: 'Một câu hỏi cho cả bàn. Mỗi người nói một lần, không ai ngắt, không ai sửa.' },
  { t: '15–40', name: 'LỌC', desc: 'Chặng dài nhất và khó nhất: nhìn thẳng vào điều mình đang né. Im lặng cũng được tính là trả lời.' },
  { t: '40–60', name: 'HỢP', desc: 'Nghe người khác, và nghe mình trong câu của họ. Đây là chỗ ít nói nhất nhưng đọng lại nhiều nhất.' },
  { t: '60–85', name: 'LY', desc: 'Trà thứ hai, nhẹ hơn. Ai muốn về thì về, ai muốn ở thì ở. Không ai bị giữ lại.' },
  { t: '85–90', name: 'HẸN', desc: 'Năm phút cuối: không hứa gì, chỉ hẹn lần sau nếu bạn thấy cần.' },
];

const BAC = [
  { ten: 'Mở', gia: '0đ', desc: 'Đọc, nghe, xem. Không cần để lại gì.' },
  { ten: 'Thử', gia: '99.000đ / tháng', desc: 'Một buổi trà trực tuyến mỗi tháng và kho bài thực hành 60 giây.' },
  { ten: 'Nhập cuộc', gia: '4.900.000 – 24.000.000đ', desc: 'Lộ trình 8–24 tuần có người đồng hành, có nhật ký, có nhóm.' },
  { ten: 'Đồng hành', gia: '0đ + giờ phụng sự', desc: 'Người đã đi qua, quay lại dẫn bàn. Không trả tiền, trả bằng thời gian.' },
  { ten: 'Lan tỏa', gia: '5.600.000 / 9.800.000đ', desc: 'Mở một bàn trà ở nơi mình sống. Hoàn 100% khi bàn trà đầu tiên diễn ra đúng cách.' },
  { ten: 'Đồng hưởng', gia: 'Theo chương trình riêng', desc: 'Cùng thiết kế và cùng làm một chương trình mới với NOOI.' },
];

const FAQ = [
  {
    q: 'Buổi trà này có phải khóa học không?',
    a: 'Không. Đây là một buổi gặp. Không có bài giảng, không có tài liệu phát tay, không có chứng chỉ. Nếu bạn cần một khóa học có lộ trình, xem bậc "Nhập cuộc" ở phía trên.',
  },
  {
    q: 'Vì sao chỉ 12 chỗ?',
    a: 'Vì quá 12 người thì người nói sau cùng không còn được nghe. Con số này là giới hạn chất lượng, không phải chiêu tạo khan hiếm.',
  },
  {
    q: 'Có mất phí không?',
    a: 'Buổi trà đầu tiên miễn phí. Những buổi sau thu 99.000đ để trả tiền trà, tiền điện và để người đăng ký thật sự có mặt.',
  },
  {
    q: 'Tôi không quen nói trước đám đông, có ổn không?',
    a: 'Ổn. Bạn được quyền nói "tôi xin phép nghe". Không ai bị gọi tên đột xuất, không ai phải kể chuyện mình không muốn kể.',
  },
  {
    q: 'Đây có phải chỗ chữa bệnh, trị liệu tâm lý không?',
    a: 'Không. Trà Nối là hoạt động giáo dục – lối sống. Nếu bạn đang trong khủng hoảng cấp (mất người thân, ly hôn, ý nghĩ tự hại), chúng tôi sẽ giới thiệu chuyên gia đúng người chứ không mời bạn vào bàn trà.',
  },
  {
    q: 'Có liên quan đến tôn giáo không?',
    a: 'Không. Không kinh, không nghi lễ, không tín điều. Chỉ có trà, câu hỏi và người ngồi cùng.',
  },
  {
    q: 'Địa chỉ ở đâu?',
    a: 'Tại Măng Đen. Địa chỉ cụ thể được gửi riêng khi bạn giữ chỗ — để buổi trà là buổi trà, không phải chỗ ai cũng ghé qua.',
  },
  {
    q: 'Nếu tôi đăng ký rồi không đến?',
    a: 'Chỗ được nhường cho người đang chờ. Chúng tôi ghi tên bạn vào danh sách chờ lần sau, không nhắc nhiều.',
  },
];

export default function TraNoiPage() {
  const [form, setForm] = useState({ ten: '', lienHe: '', dieu: '' });
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  async function gui(e: FormEvent) {
    e.preventDefault();
    if (!form.ten.trim() || !form.lienHe.trim()) {
      setState('error');
      setMsg('Cần tên và số Zalo để giữ chỗ.');
      return;
    }
    setState('sending');
    try {
      const r = await fetch('/api/tra-noi/dang-ky', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d?.error || 'Không gửi được');
      setState('done');
      setMsg(d?.message || 'Đã ghi nhận. Chúng tôi sẽ nhắn Zalo trước buổi một ngày.');
    } catch (err) {
      setState('error');
      setMsg(err instanceof Error ? err.message : 'Không gửi được, thử lại giúp em.');
    }
  }

  return (
    <main className="tn">
      <style jsx>{`
        .tn {
          background: #140a24;
          color: #f5f0f8;
          min-height: 100vh;
          overflow-x: hidden;
        }
        .wrap { max-width: 860px; margin: 0 auto; padding: 0 20px; }
        /* ── HERO ── */
        .hero {
          position: relative;
          min-height: 88vh;
          display: flex;
          align-items: flex-end;
          padding: 120px 0 64px;
        }
        .hero-bg {
          position: absolute; inset: 0;
          background-image: url('/images/tra-noi/hero.jpg');
          background-size: cover;
          background-position: center 40%;
          filter: saturate(0.9) brightness(0.78);
        }
        .hero-veil {
          position: absolute; inset: 0;
          background:
            radial-gradient(120% 80% at 20% 20%, rgba(200,148,62,0.16), transparent 60%),
            linear-gradient(180deg, rgba(20,10,36,0.62) 0%, rgba(20,10,36,0.42) 45%, #140a24 100%);
        }
        .hero-inner { position: relative; z-index: 2; width: 100%; }
        .eyebrow {
          font-size: 12px; letter-spacing: 0.22em; text-transform: uppercase;
          color: #C8943E; margin-bottom: 18px;
        }
        h1 {
          font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          font-size: clamp(34px, 6.6vw, 58px);
          line-height: 1.14;
          font-weight: 700;
          margin: 0 0 20px;
          letter-spacing: -0.01em;
        }
        h1 em { color: #E0A94E; font-style: normal; font-weight: 600; }
        .lead {
          font-size: clamp(16px, 2.2vw, 19px);
          line-height: 1.65;
          color: #d9d2e4;
          max-width: 560px;
          margin: 0 0 32px;
        }
        .cta-row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
        .btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 15px 26px; border-radius: 999px;
          font-size: 15px; font-weight: 600; text-decoration: none;
          background: #C8943E; color: #1a0a2e; border: none; cursor: pointer;
          transition: transform .18s ease, box-shadow .18s ease;
        }
        .btn:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(200,148,62,0.28); }
        .btn-ghost {
          background: transparent; color: #f5f0f8;
          border: 1px solid rgba(255,255,255,0.22);
        }
        .facts {
          display: flex; flex-wrap: wrap; gap: 26px;
          margin-top: 40px; padding-top: 24px;
          border-top: 1px solid rgba(255,255,255,0.1);
        }
        .fact b { display: block; font-size: 20px; color: #fff; font-weight: 600; }
        .fact span { font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: #9d92b0; }
        /* ── SECTION ── */
        section { padding: 72px 0; border-top: 1px solid rgba(255,255,255,0.06); scroll-margin-top: 96px; }
        .kicker { font-size: 12px; letter-spacing: .2em; text-transform: uppercase; color: #C8943E; margin-bottom: 14px; }
        h2 {
          font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          font-size: clamp(24px, 4.4vw, 36px);
          line-height: 1.28; font-weight: 700; letter-spacing: -0.015em; margin: 0 0 18px;
        }
        .p { color: #cfc7dd; line-height: 1.75; font-size: 16px; max-width: 640px; }
        .p + .p { margin-top: 14px; }
        /* ── KHÔNG BÁN ── */
        .three { display: grid; gap: 14px; margin-top: 30px; }
        @media (min-width: 700px) { .three { grid-template-columns: repeat(3, 1fr); } }
        .card {
          background: linear-gradient(160deg, rgba(255,255,255,0.055), rgba(255,255,255,0.02));
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px; padding: 22px;
        }
        .card .no { font-size: 11px; letter-spacing: .18em; color: #C8943E; }
        .card h3 { font-size: 18px; margin: 10px 0 8px; font-weight: 600; }
        .card p { margin: 0; font-size: 14px; line-height: 1.7; color: #bdb4cd; }
        /* ── TIMELINE ── */
        .tl { margin-top: 28px; border-left: 1px solid rgba(200,148,62,0.35); padding-left: 22px; }
        .tl-item { position: relative; padding-bottom: 22px; }
        .tl-item::before {
          content: ''; position: absolute; left: -27px; top: 7px;
          width: 9px; height: 9px; border-radius: 50%;
          background: #C8943E; box-shadow: 0 0 0 4px rgba(200,148,62,0.16);
        }
        .tl-t { font-size: 11px; letter-spacing: .14em; color: #8d84a3; }
        .tl-n { font-size: 16px; font-weight: 700; letter-spacing: .1em; color: #fff; margin: 3px 0 5px; }
        .tl-d { font-size: 14.5px; line-height: 1.7; color: #bdb4cd; }
        /* ── HAI CỘT ── */
        .two { display: grid; gap: 14px; margin-top: 28px; }
        @media (min-width: 700px) { .two { grid-template-columns: 1fr 1fr; } }
        .yes h3, .no2 h3 { font-size: 14px; letter-spacing: .14em; text-transform: uppercase; margin: 0 0 14px; }
        .yes h3 { color: #4aad6a; }
        .no2 h3 { color: #b98a8a; }
        .list { list-style: none; padding: 0; margin: 0; }
        .list li { font-size: 15px; line-height: 1.7; color: #cfc7dd; padding: 9px 0 9px 24px; position: relative; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .list li::before { position: absolute; left: 0; top: 9px; font-size: 13px; }
        .yes .list li::before { content: '✓'; color: #4aad6a; }
        .no2 .list li::before { content: '—'; color: #8a7f99; }
        /* ── BẢNG BẬC ── */
        .bac { margin-top: 26px; }
        .bac-row {
          display: grid; grid-template-columns: 1fr; gap: 2px;
          padding: 16px 0; border-bottom: 1px solid rgba(255,255,255,0.07);
        }
        @media (min-width: 700px) { .bac-row { grid-template-columns: 150px 190px 1fr; align-items: baseline; gap: 16px; } }
        .bac-ten { font-weight: 700; font-size: 16px; color: #fff; }
        .bac-gia { font-size: 13.5px; color: #C8943E; }
        .bac-desc { font-size: 14px; color: #bdb4cd; line-height: 1.6; }
        /* ── FAQ ── */
        details {
          border-bottom: 1px solid rgba(255,255,255,0.08);
          padding: 16px 0;
        }
        summary {
          cursor: pointer; font-size: 16px; font-weight: 600; color: #f0eaf6;
          list-style: none; display: flex; justify-content: space-between; gap: 16px;
        }
        summary::-webkit-details-marker { display: none; }
        summary::after { content: '+'; color: #C8943E; font-size: 20px; line-height: 1; }
        details[open] summary::after { content: '–'; }
        details p { margin: 12px 0 0; font-size: 14.5px; line-height: 1.75; color: #bdb4cd; }
        /* ── FORM ── */
        .form-card {
          background: linear-gradient(170deg, rgba(200,148,62,0.12), rgba(255,255,255,0.03));
          border: 1px solid rgba(200,148,62,0.28);
          border-radius: 20px; padding: 28px; margin-top: 26px;
        }
        .field { margin-bottom: 14px; }
        .field label { display: block; font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: #a99fba; margin-bottom: 7px; }
        .field input, .field textarea {
          width: 100%; padding: 13px 14px; border-radius: 11px;
          background: rgba(0,0,0,0.25); border: 1px solid rgba(255,255,255,0.14);
          color: #f5f0f8; font-size: 15px; font-family: inherit;
        }
        .field input:focus, .field textarea:focus { outline: none; border-color: #C8943E; }
        .field textarea { min-height: 84px; resize: vertical; }
        .note { font-size: 13px; color: #9d92b0; line-height: 1.7; margin-top: 14px; }
        .ok { color: #7ddca0; font-size: 14.5px; margin-top: 14px; }
        .err { color: #ff9a9a; font-size: 14.5px; margin-top: 14px; }
        footer {
          padding: 48px 0 80px; border-top: 1px solid rgba(255,255,255,0.06);
          font-size: 13px; color: #8a7f99; line-height: 1.8;
        }
        footer a { color: #b6a9c9; }
      `}</style>

      {/* ───────── 1. MỞ ───────── */}
      <div className="hero">
        <div className="hero-bg" />
        <div className="hero-veil" />
        <div className="wrap hero-inner">
          <div className="eyebrow">NOOI Chuyển Hoá · Măng Đen</div>
          <h1>
            Chín mươi phút.
            <br />
            Mười hai chỗ.
            <br />
            <em>Một câu hỏi đủ tốt.</em>
          </h1>
          <p className="lead">
            Buổi trà tối thứ Sáu. Không bán gì, không thuyết trình, không chữa lành ai.
            Chỉ có trà, một câu hỏi, và những người cùng ngồi xuống.
          </p>
          <div className="cta-row">
            <a className="btn" href="#dang-ky">
              Giữ một chỗ
            </a>
            <a className="btn btn-ghost" href="#mot-buoi">
              Một buổi gồm gì
            </a>
          </div>
          <div className="facts">
            <div className="fact">
              <b>90 phút</b>
              <span>Thời lượng</span>
            </div>
            <div className="fact">
              <b>12 chỗ</b>
              <span>Mỗi buổi</span>
            </div>
            <div className="fact">
              <b>Thứ Sáu</b>
              <span>19:30</span>
            </div>
            <div className="fact">
              <b>0đ</b>
              <span>Buổi đầu tiên</span>
            </div>
          </div>
        </div>
      </div>

      {/* ───────── 2. VÌ SAO ───────── */}
      <section>
        <div className="wrap">
          <div className="kicker">Vì sao có buổi trà này</div>
          <h2>Chúng ta biết rất nhiều, và hiểu mình rất ít.</h2>
          <p className="p">
            Một ngày bạn nghe hàng trăm mẩu nội dung về cách sống. Sáng là một câu danh ngôn,
            trưa là ba mẹo quản lý thời gian, tối là một video về chữa lành. Biết thì nhiều lên,
            nhưng câu hỏi thật của mình thì vẫn nằm đó, chưa ai hỏi.
          </p>
          <p className="p">
            Trà Nối sinh ra từ một việc rất nhỏ: ngồi xuống, rót trà, và hỏi một câu đủ tốt.
            Không có gì để mua trong chín mươi phút đó. Cái mang về là một câu hỏi bạn tự trả lời được.
          </p>
        </div>
      </section>

      {/* ───────── 3. BA ĐIỀU KHÔNG BÁN ───────── */}
      <section>
        <div className="wrap">
          <div className="kicker">Ranh giới</div>
          <h2>Ba điều chúng tôi không bán</h2>
          <div className="three">
            <div className="card">
              <div className="no">MỘT</div>
              <h3>Không bán chữa lành</h3>
              <p>Cái gì đã mất thì phải tự mình đi qua. Chúng tôi ngồi cùng, không đi thay.</p>
            </div>
            <div className="card">
              <div className="no">HAI</div>
              <h3>Không bán hạnh phúc</h3>
              <p>Hạnh phúc không phải thứ người khác trao cho bạn, kể cả khi họ rất giỏi.</p>
            </div>
            <div className="card">
              <div className="no">BA</div>
              <h3>Không bán tương lai</h3>
              <p>Không ai biết ngày mai. Chúng tôi chỉ nói về việc hôm nay bạn làm được gì.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── 4. MỘT BUỔI GỒM GÌ ───────── */}
      <section id="mot-buoi">
        <div className="wrap">
          <div className="kicker">Cấu trúc</div>
          <h2>Một buổi trà gồm sáu chặng</h2>
          <p className="p">
            Giống nhau mỗi tuần, để bạn không phải đoán mình đang ở đâu. Không có phần nào
            để bán hàng, không có phần nào để quảng cáo chương trình.
          </p>
          <div className="tl">
            {CHANG.map((c) => (
              <div className="tl-item" key={c.name}>
                <div className="tl-t">PHÚT {c.t}</div>
                <div className="tl-n">{c.name}</div>
                <div className="tl-d">{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 5. DÀNH CHO AI ───────── */}
      <section>
        <div className="wrap">
          <div className="kicker">Ai nên đến</div>
          <h2>Dành cho ai, và không dành cho ai</h2>
          <div className="two">
            <div className="yes">
              <h3>Nên đến nếu</h3>
              <ul className="list">
                <li>Bạn đang có một điều trăn trở và đã thử ít nhất một cách mà chưa được.</li>
                <li>Bạn chịu được im lặng, và không cần ai nói mình đúng.</li>
                <li>Bạn có thể dành trọn chín mươi phút, không cầm điện thoại.</li>
                <li>Bạn muốn nghe người khác thật, kể cả khi họ nói điều mình không muốn nghe.</li>
              </ul>
            </div>
            <div className="no2">
              <h3>Chưa nên đến nếu</h3>
              <ul className="list">
                <li>Bạn đang trong khủng hoảng cấp — cần chuyên gia, không phải bàn trà.</li>
                <li>Bạn đang tìm một buổi để bán hàng, mời đầu tư, hoặc xin tài trợ.</li>
                <li>Bạn muốn một buổi thật vui, ồn, có ảnh đẹp để đăng.</li>
                <li>Bạn cần một lời hứa chắc chắn trước khi bắt đầu.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── 6. BA ĐIỀU CHƯA LÀM ĐƯỢC ───────── */}
      <section>
        <div className="wrap">
          <div className="kicker">Nói trước</div>
          <h2>Ba điều chúng tôi chưa làm được</h2>
          <div className="three">
            <div className="card">
              <div className="no">MỘT</div>
              <h3>Thiếu người dẫn</h3>
              <p>Hiện có một người dẫn và một người đang tập dẫn. Chưa đủ người cho nhiều buổi cùng lúc.</p>
            </div>
            <div className="card">
              <div className="no">HAI</div>
              <h3>Chỗ ngồi còn đơn sơ</h3>
              <p>Không gian mộc, có buổi phải ngồi ngoài trời. Không phải một studio.</p>
            </div>
            <div className="card">
              <div className="no">BA</div>
              <h3>Chưa có dữ liệu dài</h3>
              <p>Chưa ai đi đủ hai mươi bốn tuần. Vì vậy chúng tôi chưa cam kết bằng con số nào.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── 7. AI DẪN ───────── */}
      <section>
        <div className="wrap">
          <div className="kicker">Người dẫn</div>
          <h2>Người dẫn là người đã đi trước, không phải người dạy</h2>
          <p className="p">
            Người dẫn không đứng trên bục và không có giáo án. Họ ngồi cùng bàn, hỏi câu hỏi,
            và giữ cho cuộc nói chuyện không trôi đi. Tiêu chuẩn duy nhất để ngồi vào vị trí đó:
            đã thực hành đủ lâu, đã dẫn đủ buổi, và đã phụng sự đủ giờ.
          </p>
          <p className="p">
            Người dẫn đầu tiên vẫn đang trong thời gian tập. Đó là lý do các buổi hiện nay
            do Nguyễn An trực tiếp giữ.
          </p>
        </div>
      </section>

      {/* ───────── 8. SÁU BẬC ───────── */}
      <section>
        <div className="wrap">
          <div className="kicker">Nếu bạn muốn đi tiếp</div>
          <h2>Sáu bậc, giá công khai</h2>
          <p className="p">
            Không có giá riêng cho người quen, không giảm giá theo cảm xúc, không bán gói
            trong buổi trà. Bạn chọn bậc nào là việc của bạn, sau khi đã nghe đủ.
          </p>
          <div className="bac">
            {BAC.map((b) => (
              <div className="bac-row" key={b.ten}>
                <div className="bac-ten">{b.ten}</div>
                <div className="bac-gia">{b.gia}</div>
                <div className="bac-desc">{b.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 9. FAQ ───────── */}
      <section>
        <div className="wrap">
          <div className="kicker">Hỏi trước khi đến</div>
          <h2>Tám câu người ta hay hỏi</h2>
          <div style={{ marginTop: 22 }}>
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 10. ĐĂNG KÝ ───────── */}
      <section id="dang-ky">
        <div className="wrap">
          <div className="kicker">Giữ chỗ</div>
          <h2>Mười hai chỗ, thứ Sáu 19:30</h2>
          <p className="p">
            Điền ba dòng dưới đây. Chúng tôi nhắn Zalo trước buổi một ngày, kèm địa chỉ
            và một câu hỏi để bạn chuẩn bị.
          </p>
          <div className="form-card">
            {state === 'done' ? (
              <>
                <div className="ok">✓ {msg}</div>
                <p className="note">
                  Nếu cần đổi lịch, chỉ cần nhắn lại trong Zalo. Không cần giải thích.
                </p>
              </>
            ) : (
              <form onSubmit={gui}>
                <div className="field">
                  <label>Tên bạn gọi</label>
                  <input
                    value={form.ten}
                    onChange={(e) => setForm({ ...form, ten: e.target.value })}
                    placeholder="Ví dụ: Chị Hạnh"
                    maxLength={60}
                  />
                </div>
                <div className="field">
                  <label>Số Zalo</label>
                  <input
                    value={form.lienHe}
                    onChange={(e) => setForm({ ...form, lienHe: e.target.value })}
                    placeholder="09xx xxx xxx"
                    inputMode="tel"
                    maxLength={20}
                  />
                </div>
                <div className="field">
                  <label>Điều đang khiến bạn trăn trở nhất (không bắt buộc)</label>
                  <textarea
                    value={form.dieu}
                    onChange={(e) => setForm({ ...form, dieu: e.target.value })}
                    placeholder="Một câu thôi cũng được."
                    maxLength={500}
                  />
                </div>
                <button className="btn" type="submit" disabled={state === 'sending'}>
                  {state === 'sending' ? 'Đang gửi…' : 'Giữ một chỗ'}
                </button>
                {state === 'error' && <div className="err">{msg}</div>}
                <p className="note">
                  Chúng tôi chỉ dùng số này để nhắn về buổi trà. Không thêm vào nhóm chung,
                  không gọi mời mua gì.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <p>
            Trà Nối là hoạt động giáo dục – lối sống của NOOI. Không phải dịch vụ y tế,
            không phải trị liệu tâm lý, không thay thế chuyên gia khi bạn đang trong khủng hoảng.
          </p>
          <p>
            NOOI · Măng Đen, Kon Tum ·{' '}
            <Link href="/">về trang chủ</Link>
          </p>
        </div>
      </footer>
    </main>
  );
}
