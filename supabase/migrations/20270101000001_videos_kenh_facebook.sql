-- 20270101000001_videos_kenh_facebook.sql
-- Kênh phát Facebook cho kho video: livestream / video công khai của trang thông tin địa phương.
-- Phát bằng iframe plugins/video.php — đang live thì đúng thời gian thực, hết live thì khung đó
-- tự trở thành bản ghi. Bổ sung 'facebook' vào ràng buộc kenh_phat.

BEGIN;

ALTER TABLE public.videos DROP CONSTRAINT IF EXISTS videos_kenh_phat_check;

ALTER TABLE public.videos
  ADD CONSTRAINT videos_kenh_phat_check
  CHECK (kenh_phat IN ('youtube', 'bunny', 'truc-tiep', 'facebook'));

COMMENT ON COLUMN public.videos.kenh_phat IS
  'Nguồn phát: youtube | bunny | truc-tiep (tệp .mp4/.m3u8) | facebook (iframe livestream công khai)';

COMMIT;
