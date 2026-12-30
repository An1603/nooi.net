'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';

const CHAM = [
  { ma: 'AI & Cuộc sống', ten: 'AI & Cuộc sống', mo: 'Một việc lặp lại — giao đúng cho máy, lấy lại mười lăm phút.' },
  { ma: 'Khỏe từng hơi thở', ten: 'Khỏe từng hơi thở', mo: 'Khí, huyết, lưu thông. Một việc cho thân, làm trong sáu mươi giây.' },
  { ma: 'Vì thế hệ kế thừa', ten: 'Vì thế hệ kế thừa', mo: 'Khen đúng chỗ, nhìn đúng tiềm năng. Người thật dạy, máy chỉ chấm.' },
  { ma: 'Kinh tế là nhịp đập', ten: 'Kinh tế là nhịp đập', mo: 'Ba cách làm ra tiền: cơ bắp, trí não, mượn sức. Một việc mỗi ngày.' },
  { ma: 'Trọn đời – thấu đạo', ten: 'Trọn đời – thấu đạo', mo: 'Một câu hỏi đủ tốt, để yên mà nghe. Không bán hạnh phúc.' },
  { ma: 'Chưa rõ', ten: 'Chưa rõ — cứ gửi', mo: 'Cứ nhận trước, rồi chọn sau.' },
];

export default function MoiNgayPage() {
  const [form, setForm] = useState({ ten: '', lienHe: '', cham: 'AI & Cuộc sống' });
  const [traNoi, setTraNoi] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  async function gui(e: FormEvent) {
    e.preventDefault();
    if (!form.ten.trim() || !form.lienHe.trim()) {
      setState('error');
      setMsg('Cần tên và số Zalo để gửi bản tin.');
      return;
    }
    setState('sending');
    try {
      const r = await fetch('/api/moi-ngay/dang-ky', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, traNoi }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d?.error || 'Không gửi được');
      setState('done');
      setMsg(d?.message || 'Đã ghi nhận. Chúng tôi sẽ nhắn Zalo trong 24 giờ.');
    } catch (err) {
      setState('error');
      setMsg(err instanceof Error ? err.message : 'Không gửi được, thử lại giúp em.');
    }
  }

  return (
    <main className="mn">
      <style jsx>{`
        .mn {
          background: #140a24;
          color: #f5f0f8;
          min-height: 100vh;
          overflow-x: hidden;
        }
        .wrap { max-width: 860px; margin: 0 auto; padding: 0 20px; }
        .hero {
          position: relative;
          padding: 120px 0 56px;
          background:
            radial-gradient(90% 70% at 15% 10%, rgba(200,148,62,0.20), transparent 60%),
            linear-gradient(180deg, #1d1033 0%, #140a24 100%);
        }
        .eyebrow {
          font-size: 12px; letter-spacing: 0.22em; text-transform: uppercase;
          color: #C8943E; margin-bottom: 18px;
        }
        h1 {
          font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          font-size: clamp(34px, 6.6vw, 56px);
          line-height: 1.14; font-weight: 700; margin: 0 0 20px; letter-spacing: -0.01em;
        }
        h1 em { color: #E0A94E; font-style: normal; font-weight: 600; }
        .lead {
          font-size: clamp(16px, 2.2vw, 19px); line-height: 1.65;
          color: #d9d2e4; max-width: 580px; margin: 0 0 30px;
        }
        .cta-row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
        .btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 15px 26px; border-radius: 999px;
          font-size: 15px; font-weight: 600; text-decoration: none;
          background: #C8943E; color: #1a0a2e; border: none; cursor: pointer;
        }
        .btn-ghost { background: transparent; color: #f5f0f8; border: 1px solid rgba(255,255,255,0.22); }
        .facts {
          display: flex; flex-wrap: wrap; gap: 26px; margin-top: 36px; padding-top: 22px;
          border-top: 1px solid rgba(255,255,255,0.1);
        }
        .fact b { display: block; font-size: 20px; color: #fff; font-weight: 600; }
        .fact span { font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: #9d92b0; }
        section { padding: 56px 0; border-top: 1px solid rgba(255,255,255,0.06); scroll-margin-top: 96px; }
        .kicker { font-size: 12px; letter-spacing: .2em; text-transform: uppercase; color: #C8943E; margin-bottom: 14px; }
        h2 {
          font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          font-size: clamp(24px, 4.4vw, 34px); line-height: 1.28; font-weight: 700; margin: 0 0 16px;
        }
        .p { color: #cfc7dd; line-height: 1.75; font-size: 16px; max-width: 640px; }
        .p + .p { margin-top: 14px; }
        .mai {
          margin-top: 24px; background: linear-gradient(170deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
          border: 1px solid rgba(255,255,255,0.1); border-radius: 18px; padding: 24px;
        }
        .mai .hd { font-size: 11px; letter-spacing: .16em; color: #C8943E; margin-bottom: 12px; }
        .mai p { margin: 0 0 10px; font-size: 15.5px; line-height: 1.7; color: #e6e0ee; }
        .mai .viec {
          margin-top: 14px; padding-top: 14px; border-top: 1px dashed rgba(255,255,255,0.14);
          font-size: 14.5px; color: #cfc7dd; line-height: 1.7;
        }
        .cham { display: grid; gap: 12px; margin-top: 24px; }
        @media (min-width: 700px) { .cham { grid-template-columns: 1fr 1fr; } }
        .cham .c {
          border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 18px;
          background: rgba(255,255,255,0.025);
        }
        .cham .c b { display: block; font-size: 15.5px; margin-bottom: 6px; }
        .cham .c span { font-size: 14px; line-height: 1.65; color: #bdb4cd; }
        .form-card {
          background: linear-gradient(170deg, rgba(200,148,62,0.12), rgba(255,255,255,0.03));
          border: 1px solid rgba(200,148,62,0.28); border-radius: 20px; padding: 26px; margin-top: 22px;
        }
        .field { margin-bottom: 14px; }
        .field label { display: block; font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: #a99fba; margin-bottom: 7px; }
        .field input, .field select {
          width: 100%; padding: 13px 14px; border-radius: 11px;
          background: rgba(0,0,0,0.25); border: 1px solid rgba(255,255,255,0.14);
          color: #f5f0f8; font-size: 15px; font-family: inherit;
        }
        .field input:focus, .field select:focus { outline: none; border-color: #C8943E; }
        .check {
          display: flex; align-items: flex-start; gap: 10px;
          font-size: 14.5px; color: #d9d2e4; line-height: 1.6;
          margin: 4px 0 18px; cursor: pointer;
        }
        .check input { margin-top: 3px; width: 16px; height: 16px; accent-color: #C8943E; }
        .note { font-size: 13px; color: #9d92b0; line-height: 1.7; margin-top: 14px; }
        .ok { color: #7ddca0; font-size: 14.5px; margin-top: 14px; line-height: 1.6; }
        .err { color: #ff9a9a; font-size: 14.5px; margin-top: 14px; }
        footer {
          padding: 44px 0 80px; border-top: 1px solid rgba(255,255,255,0.06);
          font-size: 13px; color: #8a7f99; line-height: 1.8;
        }
        footer a { color: #b6a9c9; }
      `}</style>

      <div className="hero">
        <div className="wrap">
          <div className="eyebrow">NOOI Chạm · Cửa vào</div>
          <h1>
            Mỗi sáng một điều.
            <br />
            <em>Đủ để hôm nay khác đi.</em>
          </h1>
          <p className="lead">
            Ba dòng để nhìn ra một điều. Một việc làm được trong sáu mươi giây.
            Không quảng cáo, không bán nỗi sợ, không hứa chữa lành.
          </p>
          <div className="cta-row">
            <a className="btn" href="#dang-ky">Nhận bản tin</a>
            <a className="btn btn-ghost" href="#mau">Xem một tin mẫu</a>
          </div>
          <div className="facts">
            <div className="fact"><b>3 dòng</b><span>Mỗi sáng</span></div>
            <div className="fact"><b>60 giây</b><span>Một việc làm được</span></div>
            <div className="fact"><b>0đ</b><span>Không phí</span></div>
            <div className="fact"><b>5 chạm</b><span>AI & Cuộc sống · Khỏe từng hơi thở · Vì thế hệ kế thừa · Kinh tế là nhịp đập · Trọn đời – thấu đạo</span></div>
          </div>
        </div>
      </div>

      <section id="mau">
        <div className="wrap">
          <div className="kicker">Một tin mẫu</div>
          <h2>Đây là toàn bộ bản tin</h2>
          <div className="mai">
            <div className="hd">NGÀY 01 · CHẠM: AI & CUỘC SỐNG</div>
            <p>Nguy cơ lớn nhất không phải là AI thay anh. Mà là một người bình thường, biết giao việc cho AI, làm xong việc của anh trong mười lăm phút.</p>
            <p>Thứ lấy đi của anh mỗi ngày không phải công việc khó — mà là mười việc lặp lại.</p>
            <p>Một việc lặp lại được giao đúng cho AI thì mỗi ngày anh có lại mười lăm phút.</p>
            <div className="viec">
              <b>Việc 60 giây:</b> Viết ba việc anh làm lại mỗi ngày. Chọn một việc. Giao cho AI làm bản nháp đầu tiên — nó làm nháp, anh quyết.
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="kicker">Năm chạm</div>
          <h2>Mỗi tuần đi qua năm chạm, nhẹ trước, sâu sau</h2>
          <p className="p">
            Anh chọn một chạm để bắt đầu. Các chạm khác vẫn lần lượt có mặt, mỗi chạm một việc nhỏ.
          </p>
          <div className="cham">
            {CHAM.map((c) => (
              <div className="c" key={c.ma}>
                <b>{c.ten}</b>
                <span>{c.mo}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="kicker">Ranh giới</div>
          <h2>Ba điều chúng tôi không làm</h2>
          <p className="p">
            Không hứa chữa bệnh, không bán nỗi sợ, không bán tương lai.
            Đây là hoạt động giáo dục – lối sống. Việc thực hành không thay thế bác sĩ hay chuyên gia tâm lý.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="kicker">Cửa thoát</div>
          <h2>Trà Nối trực tuyến — thứ Năm, 20:00</h2>
          <p className="p">
            Bàn trà của NOOI, họp trực tuyến 90 phút: mở · chạm · lọc · hợp · ly · hẹn.
            Miễn phí, tối đa 15 chỗ, không bán gì trong buổi. Chúng tôi gửi link buổi trước một ngày qua Zalo.
          </p>
          <p className="p">
            Buổi đầu: <b>thứ Năm 07/01/2027</b>. Muốn giữ chỗ, đánh dấu ô dưới đây khi để lại số.
          </p>
        </div>
      </section>

      <section id="dang-ky">
        <div className="wrap">
          <div className="kicker">Nhận bản tin</div>
          <h2>Để lại tên và số Zalo</h2>
          <p className="p">
            Chúng tôi nhắn Zalo trong 24 giờ để xác nhận, rồi bản tin đầu tiên bắt đầu từ 6 giờ sáng hôm sau.
            Muốn dừng, nhắn một chữ: DỪNG.
          </p>
          <div className="form-card">
            {state === 'done' ? (
              <>
                <div className="ok">✓ {msg}</div>
                <p className="note">Nếu muốn đổi chạm quan tâm, chỉ cần nhắn lại trong Zalo. Không cần giải thích.</p>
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
                  <label>Chạm muốn bắt đầu</label>
                  <select value={form.cham} onChange={(e) => setForm({ ...form, cham: e.target.value })}>
                    {CHAM.map((c) => (
                      <option key={c.ma} value={c.ma}>{c.ten}</option>
                    ))}
                  </select>
                </div>
                <label className="check">
                  <input
                    type="checkbox"
                    checked={traNoi}
                    onChange={(e) => setTraNoi(e.target.checked)}
                  />
                  <span>Giữ một chỗ Trà Nối trực tuyến (thứ Năm 20:00, 15 chỗ)</span>
                </label>
                <button className="btn" type="submit" disabled={state === 'sending'}>
                  {state === 'sending' ? 'Đang gửi…' : 'Nhận bản tin mỗi sáng'}
                </button>
                {state === 'error' && <div className="err">{msg}</div>}
                <p className="note">
                  Chúng tôi chỉ dùng số này để gửi bản tin. Không thêm vào nhóm chung, không gọi mời mua gì.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <p>
            Mỗi ngày một điều là bản tin của NOOI. Không phải dịch vụ y tế, không phải trị liệu tâm lý,
            không thay thế chuyên gia khi bạn đang trong khủng hoảng.
          </p>
          <p>
            NOOI · Măng Đen, Kon Tum ·{' '}
            <Link href="/">về trang chủ</Link> ·{' '}
            <Link href="/tra-noi">Trà Nối</Link>
          </p>
        </div>
      </footer>
    </main>
  );
}