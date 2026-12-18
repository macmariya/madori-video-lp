#!/usr/bin/env bash
# 工務店向けページ（/koumuten/。着工前の完成イメージ動画）の素材を作る。出力は public/media/koumae-*（コミットする）。
# 素材の正本は blog-vault の 31_Project/間取り図動画/ の架空の平屋 v3（20261216_架空平屋着工前v3。D 案 6 版を V4 で直した図面、2026-12-17 に V4 OK の v6）。
#   2026-12-14 の最初の版は 20261214_架空平屋着工前 から作っていた。その試作は 2026-12-17 に破棄したので、2026-12-18 に v3 へ差し替えた。
# 図面・仕上表・室内の画像とも AI で作った架空物件の物だけを使う（実在のメーカー名・品番・カタログ画像は使っていない）。
# public/media/ は 30 日のキャッシュを付けているので、公開した後に作り直すときは同じ名前で上書きせず、名前を変える（README「デプロイ」）。
#   2026-12-18 の差し替えは、/koumuten/ と koumae-* がまだ本番に無い（404）ので同じ名前で上書きした。
set -euo pipefail
cd "$(dirname "$0")/.."
SRC="${MADORI_SRC:-$HOME/dev/blog-vault/31_Project/間取り図動画}"
OUT=public/media
mkdir -p "$OUT" scripts/.cache
SL=20261216_架空平屋着工前v3
H3="$SRC/40_Video/$SL/local_h3"            # テロップを入れる前の、色合わせを済ませた生成クリップ（1280x736）。v6 の通しの色合わせの版
LDK="$H3/P720_bxHL01_r4_v6src_tone.mp4"   # ホールから LDK へ入る区間。5 秒から後は LDK を見渡す（左に腰窓と掃き出し窓、奥に対面キッチン）
VAR="$SRC/40_Video/$SL/variant"           # 仕様違いの比較。A 案は写真 03 そのもの、B 案は Codex で床とキッチンの立ち上がりの色だけ替えた 03_B.png

# 冒頭: LDK を見渡す所。往復（順再生＋逆再生）でつなぎ目の無いループにする
ffmpeg -v error -y -ss 5.5 -t 4.5 -i "$LDK" \
  -filter_complex "[0:v]crop=1280:720:0:8,fps=24,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1:a=0,format=yuv420p[v]" \
  -map "[v]" -an -c:v libx264 -preset slow -crf 31 -profile:v high -movflags +faststart "$OUT/koumae-hero.mp4"   # 窓の外の植栽で重くなるので、hero-move（crf 26）より強く圧縮
ffmpeg -v error -y -ss 5.5 -i "$LDK" -frames:v 1 -vf "crop=1280:720:0:8" -q:v 3 "$OUT/koumae-hero.jpg"

# YouTube の制作例のポスター（クリックで iframe を読み込む）。完成版は LDK の間ずっとテロップが出ているので、テロップを入れる前のクリップから取る
ffmpeg -v error -y -ss 8.5 -i "$LDK" -frames:v 1 -vf "crop=1280:720:0:8,scale=960:540:flags=lanczos" -q:v 4 "$OUT/koumae-yt.jpg"

# 縦型の版のポスター（トップの short-* と同じ 360x640）。縦版は 18 秒（LDK のテロップが出ている全景）。
# 2026-12-18 に v3 のローカル素材をゴミ箱へ移したので、縦版は NAS の Movies/間取り図動画/20261216_架空平屋着工前v3_素材.tar から取り出して使った
SHORT_SRC="$SRC/50_Deliverables/$SL/${SL}_v6_縦.mp4"
if [ -f "$SHORT_SRC" ]; then ffmpeg -v error -y -ss 18 -i "$SHORT_SRC" -frames:v 1 -vf scale=360:640:flags=lanczos -q:v 4 "$OUT/short-koumae.jpg"; else echo "縦版が無いので short-koumae.jpg は作り直さない（素材 tar から戻す）: $SHORT_SRC" >&2; fi

# お送りいただく資料の例: 平面図（V4 で直した後の図。make_plans.py で描き直して同じ画素なのを 2026-12-18 に確かめた）
ffmpeg -v error -y -i "$SRC/10_Input/$SL/plan.png" -vf "scale=1200:-2:flags=lanczos" -q:v 3 "$OUT/koumae-plan.jpg"   # sips は EXIF を書くので ffmpeg で

# 仕様違いの比較: A 案（写真 03）と B 案（03_B.png）を同じ 840x560 にそろえる（B 案の寸法が A 案と違うときは、高さを合わせて中央を切る）
ffmpeg -v error -y -i "$SRC/10_Input/$SL/photos/03_ldk.png" -vf "scale=840:560:force_original_aspect_ratio=increase:flags=lanczos,crop=840:560" -q:v 3 "$OUT/koumae-a.jpg"
ffmpeg -v error -y -i "$VAR/03_B.png" -vf "scale=840:560:force_original_aspect_ratio=increase:flags=lanczos,crop=840:560" -q:v 3 "$OUT/koumae-b.jpg"

# OGP の背景（冒頭と同じ LDK の 1 コマ）。make_ogp_koumae.py が読む。コミットしない
ffmpeg -v error -y -ss 5.5 -i "$LDK" -frames:v 1 scripts/.cache/ogp-koumae-bg.png

# 公開リポジトリに置くので、EXIF が無いことを確かめる（ffmpeg は EXIF を書かない。sips は書くので使わない。2026-12-14 確認）
if command -v exiftool >/dev/null; then exiftool -q -q -if '$EXIF:all' -p '$FileName に EXIF あり' "$OUT"/koumae-*.jpg || true; fi
ls -la "$OUT"/koumae-*
