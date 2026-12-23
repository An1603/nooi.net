-- 20261223000001_videos_moi_len_dau.sql
-- LUẬT MỚI (Ngài An chốt 23/12/2026): video THÊM MỚI tự động đứng ĐẦU danh sách; muốn xếp lại
-- mới vào trang quản trị kéo dòng.
--
-- Vì sao làm bằng trigger ở cơ sở dữ liệu chứ không sửa từng chỗ thêm video:
--   * có nhiều đường thêm video (admin.nooi.net, khu thành viên /app/videos, công cụ
--     dang-video.py, và những lần chèn SQL tay) — đặt luật ở MỘT chỗ là mọi đường đều đúng;
--   * thứ tự hiển thị ở mọi nơi (lưới công khai, luồng xem, bảng quản trị) đều là
--     `thu_tu` giảm dần rồi `created_at` giảm dần ⇒ gán `thu_tu` = (số lớn nhất trong cùng
--     danh mục) + 10 là bài mới nằm trên cùng;
--   * after đó người quản trị vẫn đổi thứ tự như cũ (kéo dòng / ↑↓ ghi lại thu_tu cả danh mục).
--
-- Chỉ áp khi người thêm KHÔNG tự đặt số (`thu_tu` = 0, mặc định của cột) — ai đặt số cụ thể
-- thì giữ nguyên số đó. Không tính bài đang ở thùng rác (`danh_muc` = '__thung-rac|…').
-- Danh mục chưa có bài nào (max = 0) thì giữ 0 — thứ tự khi đó do `created_at` quyết định,
-- bài vừa thêm vẫn đứng đầu vì là bài mới nhất.

create or replace function public.videos_dat_len_dau()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  cao_nhat integer;
begin
  if coalesce(new.thu_tu, 0) = 0
     and coalesce(new.danh_muc, '') not like '__thung-rac|%' then
    select coalesce(max(v.thu_tu), 0)
      into cao_nhat
      from public.videos v
     where v.danh_muc is not distinct from new.danh_muc
       and coalesce(v.danh_muc, '') not like '__thung-rac|%';

    if cao_nhat > 0 then
      new.thu_tu := cao_nhat + 10;
    end if;
  end if;
  return new;
end;
$$;

comment on function public.videos_dat_len_dau() is
  'Video chèn mới (thu_tu = 0) tự nhận thu_tu = max(thu_tu cùng danh mục) + 10 để đứng đầu danh sách.';

drop trigger if exists trg_videos_dat_len_dau on public.videos;
create trigger trg_videos_dat_len_dau
  before insert on public.videos
  for each row execute function public.videos_dat_len_dau();
