#!/usr/bin/env bash
# 工務店向けページ（/koumuten/。着工前の完成イメージ動画）の素材を作る。出力は public/media/koumae-*（コミットする）。
# 素材の正本は blog-vault の 31_Project/間取り図動画/ の架空の平屋（20261214_架空平屋着工前）。
# 図面・仕上表・室内の画像とも AI で作った架空物件の物だけを使う（実在のメーカー名・品番・カタログ画像は使っていない）。
# public/media/ は 30 日のキャッシュを付けているので、作り直すときは同じ名前で上書きせず、名前を変える（README「デプロイ」）。
set -euo pipefail
cd "$(dirname "$0")/.."
SRC="${MADORI_SRC:-$HOME/dev/blog-vault/31_Project/間取り図動画}"
OUT=public/media
mkdir -p "$OUT" scripts/.cache
SL=20261214_架空平屋着工前
H3="$SRC/40_Video/$SL/local_h3"            # テロップを入れる前の、色合わせと床の補正を済ませた生成クリップ（1280x736）
DONE="$SRC/50_Deliverables/$SL/${SL}_v5.mp4"  # 音入りの完成版（V4 承認の v4 と映像が画素まで同じ）
CARD="$SRC/40_Video/$SL/variant/card_variant_AB.png"  # 仕様違いの比較カード（1920x1080）

# 冒頭: LDK（bwL01）。掃き出し窓 2 つの前を歩く。往復（順再生＋逆再生）でつなぎ目の無いループにする
ffmpeg -v error -y -ss 0.2 -t 4.5 -i "$H3/P720_bwL01_tonefl.mp4" \
  -filter_complex "[0:v]crop=1280:720:0:8,fps=24,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1:a=0,format=yuv420p[v]" \
  -map "[v]" -an -c:v libx264 -preset slow -crf 31 -profile:v high -movflags +faststart "$OUT/koumae-hero.mp4"   # 庭の植栽で重くなるので、既存の hero-move（crf 26・1.5MB）より強く圧縮
ffmpeg -v error -y -ss 0.2 -i "$H3/P720_bwL01_tonefl.mp4" -frames:v 1 -vf "crop=1280:720:0:8" -q:v 3 "$OUT/koumae-hero.jpg"

# YouTube の制作例のポスター（クリックで iframe を読み込む）。LDK の掃き出し窓 2 つ。テロップの出ていない所
ffmpeg -v error -y -ss 26 -i "$DONE" -frames:v 1 -vf scale=960:540:flags=lanczos -q:v 4 "$OUT/koumae-yt.jpg"

# お送りいただく資料の例: 平面図
ffmpeg -v error -y -i "$SRC/10_Input/$SL/plan.png" -vf "scale=1200:-2:flags=lanczos" -q:v 3 "$OUT/koumae-plan.jpg"   # sips は EXIF を書くので ffmpeg で

# 仕様違いの比較: V4 で承認した比較カードから、A 案・B 案の写真をそのまま切り出す（840x560）
ffmpeg -v error -y -i "$CARD" -vf "crop=840:560:90:200" -q:v 3 "$OUT/koumae-a.jpg"
ffmpeg -v error -y -i "$CARD" -vf "crop=840:560:990:200" -q:v 3 "$OUT/koumae-b.jpg"

# OGP の背景（冒頭と同じ LDK の 1 コマ）。make_ogp_koumae.py が読む。コミットしない
ffmpeg -v error -y -ss 0.2 -i "$H3/P720_bwL01_tonefl.mp4" -frames:v 1 scripts/.cache/ogp-koumae-bg.png

# 公開リポジトリに置くので、EXIF が無いことを確かめる（ffmpeg は EXIF を書かない。sips は書くので使わない。2026-12-14 確認）
if command -v exiftool >/dev/null; then exiftool -q -q -if '$EXIF:all' -p '$FileName に EXIF あり' "$OUT"/koumae-*.jpg || true; fi
ls -la "$OUT"/koumae-*
