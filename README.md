# madori-video-lp

「室内写真から作るAI内覧動画」のランディングページ。https://madori.macmariya.com/

- Astro（静的出力）＋素の CSS。サーバーに Node は要らない
- 配信: バリューサーバー（WordPress の www.macmariya.com と同じサーバー）のサブドメイン。DNS は Cloudflare の `*.macmariya.com`（プロキシ ON・SSL は Full）で、追加の DNS 設定は要らない
- 見積もり・相談は専用フォーム `/contact/`。送信は `public/api/inquiry.php`（PHP）がドキュメントルート外の SQLite に保存し、自分への通知とお客さまへの控え（受付番号つき）をメールで送る。写真の添付は受け付けない（2026-10-08 ユーザー決定）。DB の設計は `docs/schema.md`

## 受注管理アプリとの同期

受注と制作の進捗は、自宅の NAS で動く別のアプリ（非公開）で管理している。そのアプリが `public/api/sync.php` で問い合わせを取り込み、問い合わせの状態（返信・見積・受注・見送り）を書き戻す。仕組みは `docs/schema.md` の「受注管理アプリとの同期」。

サーバーの `config.php` に合言葉 `sync_token`（`openssl rand -hex 32`。アプリ側の `SERVER_SYNC_TOKEN` と同じ値）を入れる。`scripts/setup_private.sh` は新しく作るときだけ入れるので、既にある `config.php` にはサーバー上で 1 行足す（2026-10-08 に足した）。空なら `sync.php` は 404 を返す。

## 公開リポジトリについて

ポートフォリオとして公開している。コードは参照用で、文章・画像・動画（`public/media/`・`public/ogp-*.jpg`）の再利用はできない。制作例の映像は AI で生成したもので、架空物件の図面と室内写真も AI 生成である。

サーバーのホスト名・ユーザー名・パスは、今のファイルには載せていない。実際の値はローカルの `.env.deploy`（gitignore）と `~/.ssh/config.d/valueserver.conf` にある。ただし過去のコミットの `.env.deploy.example` に、例として書いた SSH のユーザー名が残っている。SSH は鍵と接続元 IP の登録が無いとつながらず、履歴を書き換えてもクローンやフォークからは消せないので、履歴はそのままにする（2026-10-15）。

## 文言の正本

2026-10-08 から、サービス紹介の文言の正本はこのリポジトリ（`src/data/site.ts` と `src/pages/index.astro`）。
元は blog-vault の `10_Content/Pages/間取り図AI内覧動画.md`（WordPress 固定ページ 2055、LP へ 301 する予定）と `31_Project/間取り図動画/60_Sales/出品文案.md`。料金や条件を変えるときは、ココナラの出品文（出品文案.md）も合わせて直す。

守ること:
- 価格は景品表示法の決まりどおりに書く（「今だけ」「期間限定」「先着」「お得」「○% オフ」「通常 ○円」は書かない。値上げ・改定の予告と「オープニング価格」も書かない。2026-10-08 にココナラで取り下げを受けたため）
- 架空物件の制作例には、同じ場所に「架空の物件で、図面と室内写真もAIで生成」と書く
- 「AI生成映像」の表示と、AI 生成映像の注意・利用条件・写真の扱いの節は消さない
- 音（BGM・環境音・効果音）は Stable Audio 3 で作っているので、写真の扱いの節の「Powered by Stability AI」は消さない（Stability AI Community License 第 IV 条 (a)。blog-vault `31_Project/間取り図動画/60_Sales/権利確認.md` §8）
- 環境音は室内の音だけと書いている。屋外の音（鳥・車など）は、物件の周りの環境を実際より良く見せるおそれがあるので標準にしない（`01_マネタイズ設計.md` §1.9）

### トップの役割（2026-12-18 に組み直し）

トップ（`/`）は、2 つのサービスの入口と、AI内覧動画の本文を兼ねる。ヒーローで「建っている物件（AI内覧動画）」と「まだ建っていない家（着工前の完成イメージ動画、`/koumuten/`）」を選ばせ、その下は内覧動画の節が続く。
- サイト全体の名前は `SITE.brand`（「住宅のAI動画」）。ヘッダー・ページタイトルの末尾に出る
- URL と節の `id`（`#how` `#examples` `#price` `#flow` `#faq` `#contact` など）は変えない。提案メールの utm 付きリンクがトップを指しているため。内覧動画の本文を別のパスへ移さない
- 内覧動画を先、着工前を後に並べる（メールから来た不動産会社が最初の画面で「内覧動画・写真6枚まで8,000円」を読めるように）。料金・納期の数字はヒーローのカードの中に置き、両サービスに掛かって読める位置に置かない
- 構造化データ（`Base.astro`）は Service を 2 つ。着工前はお見積りなので Offer を付けない
- OGP は `ogp-top.jpg`（「住宅のAI動画」。`scripts/make_ogp.py`）。2026-12-18 に内覧動画の `ogp-move.jpg` から作り直して改名した（SNS のキャッシュがあるので、作り直すときは名前を変える）。工務店ページは `ogp-koumae.jpg`

## 工務店向けページ（/koumuten/。2026-12-14 追加）

図面・仕上表・施工事例の写真から作る、着工前の完成イメージ動画のページ（2026-12-18 に「図面と仕上表から」の説明から書き直した。制作例 v3 は室内の写真を、既存の住宅（ユーザー宅）の写真を見た目の手本にして作ったため）。室内写真から作る内覧動画（トップページ）とは別の商品として書く。文言の正本は `src/pages/koumuten/index.astro` と `src/data/site.ts` の `KOUMAE` の節。経緯は blog-vault の `31_Project/間取り図動画/25_工務店向けと写真なし生成の検討.md`・`26_架空平屋着工前サンプル制作.md`。制作例は 2026-12-18 に、v1（26）から架空の平屋 v3（`30_平屋着工前サンプルv3.md`。D 案 6 版を V4 で直した図面、115 秒）へ差し替えた。仕様違いの比較の B 案は v3 の写真 03 から Codex で作った（`20_3D/20261216_架空平屋着工前v3/gen_variant.sh`）。

- 料金は載せず「図面を拝見してお見積り」にする（2026-12-14 ユーザー決定）。納期・修正回数・仕様違いの動画の扱いも決まっていないので、数字を書かない
- 「品番どおりに再現」「実物と同じ質感」は書かない（実在の品番からの再現は試した範囲が狭く、制作例も金物の色が仕上表と違う）。メーカーのカタログ画像は使わない、と書く
- 制作例は架空の平屋で、図面・仕上表・室内の画像も AI 生成と同じ場所に書く。仕様違いの比較は静止画と書く
- 制作例の見た目の手本は「当方で撮影した既存の住宅の室内写真」とだけ書く。誰の家か・所在は書かず、「施工事例」とも呼ばない。「言葉だけから作った」「室内の写真は要りません」とは書かない（要らないのは、その家の室内写真と建て替え前の家の写真だけ）
- 施工事例の写真は「見た目の手本にします」と行為として書き、「実物に近づく」とは約束しない（試したのはユーザー宅の写真だけ）。仕上表と写真が食い違うと写真の側に寄ることを注意書きに書く
- 制作例の動画は YouTube に埋め込む。**`KOUMAE_VIDEO.id` が空のあいだはポスターだけが出るので、ID を入れるまで公開しない**
- 見積フォームへのリンクは `/contact/?plan=koumae`。フォームの画面側だけで、依頼者の種類を「工務店・ハウスメーカー」、写真の枚数を「まだ分からない」（料金の目安は出ない）にし、ご質問欄の 1 行目に相談の種類を入れ、`source_page` を `/contact/?plan=koumae` にする（縦型の欄は既定の「無料」のまま。2026-12-15 まで外していた）。PHP は `source_page` のこの印を見て、控えの「料金の目安」と説明文だけを図面と仕上表からの見積りの文面に替える。DB の列と同期の項目は変えていない
- 縦型（スマホ向け）の版は、工務店向けでも希望すれば無料で付ける。初めて相談する工務店には、1 部屋（LDK など。部屋は工務店が選ぶ）のサンプル動画を無料で作る（1 社 1 回）（2026-12-15 ユーザー決定）。景品表示法に沿って「今だけ」「期間限定」「お得」「通常○円」は使わない
- 「動画で伝えられること・伝えられないこと」の節（`#scope`）: 暖かさ・気密・断熱・光熱費は映像で伝えられないと書き、暖かさを色や演出で印象づけない。工務店の測定値は、数値と出典を受け取ったとおりに文字のカードで入れる、とだけ書く（性能値の例は載せない）
- 部屋ごとの完成イメージの画像は外部の画像生成サービス（OpenAI）で作る。渡すのは 3D の下描きと仕上げの言葉と、手本にする施工事例の写真で、図面そのものと施主の名前・住所は渡さない（2026-12-18 に写真を足した）。施工事例の写真は、外部のサービスに渡すことも含めて施主の了承を得たものに限る（利用条件を確かめた経緯は blog-vault の `28_平屋着工前サンプルv2（水回り込み）.md`）
- 素材は `bash scripts/make_koumae_media.sh` と `scripts/make_ogp_koumae.py`（`public/media/koumae-*`・`public/ogp-koumae.jpg`）。sips は JPEG に EXIF を書くので使わない

## アクセス解析（2026-11-10 追加）

- 本番ビルドだけ、全ページに GA4 のタグを入れる（`src/layouts/Base.astro`）。測定 ID はブログ www.macmariya.com と同じ `G-M8F6S44L6B` で、GA ではホスト名 `madori.macmariya.com` で絞って見る。プライバシーポリシー（www.macmariya.com/policy）はサブドメインとアクセス解析の Cookie を対象にしている
- 提案メールの LP のリンクには相手ごとに `?utm_source={相手}&utm_medium=email&utm_campaign=teian2611` を付ける。GA の「セッションの参照元」に相手の名前が出る
- 自分の閲覧を数えないときは、そのブラウザで一度 `https://madori.macmariya.com/?no_ga=1` を開く（localStorage に記録し、GA のタグを読み込まなくなる。`?no_ga=0` で戻す）
- このほか Cloudflare が Web Analytics のビーコン（static.cloudflareinsights.com）を自動で差し込んでいる。過去のアクセスはそちらのダッシュボードで見られる

## 開発

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # dist/ に出力
```

## 素材の作り直し

`public/media/` と `public/ogp-*.jpg` はコミット済み。作り直すときだけ実行する（blog-vault が要る。NAS は要らない）。

```bash
bash scripts/make_media.sh
~/dev/blog-vault/31_Project/間取り図動画/20_3D/.venv/bin/python scripts/make_ogp.py
~/dev/blog-vault/31_Project/間取り図動画/20_3D/.venv/bin/python scripts/make_flow_media.py   # 制作例のスライド（flow-*.jpg）
```

架空 3 本の制作例は、お送りいただく間取り図と写真のスライド（`src/components/FlowExample.astro`）と完成動画を並べる。スライドの画像は架空物件の入力（`10_Input/20261019_架空*move/` の `plan.png` と `photos/`）から `make_flow_media.py` で作る（2026-10-20）。冒頭と「写真と映像の比較」は、架空 1LDK の move 版の生成クリップ（テロップを入れる前の色合わせ済みの版。`40_Video/20261019_架空1LDKmove/local_h3/`）と入力写真から作る。制作例 4 本のポスターは完成動画の 1 コマ（自宅はこの 1 コマだけ）。2026-10-20 に move へ切り替えたとき、キャッシュを避けるため名前を `*-move.*` に変えた。作り直すときも名前を変え、`src/` の参照を直す。

## フォームのローカル検証

```bash
bash scripts/serve_local.sh      # http://127.0.0.1:8080 （メールは .local/private/mail/ に .eml で書く）
bash tests/inquiry_test.sh       # 別のターミナルで。DB を作り直して 38 項目を確かめる
bash tests/sync_test.sh          # 受注管理アプリとの同期口（20 項目）
```

PHP を直したら `public/api/` から `dist/api/` へ写すか、`serve_local.sh` を起動し直す（配信しているのは `dist/`）。

## デプロイ

バリューサーバーの SSH は、コントロールパネル（お役立ちツール → SSH接続）で接続元の IP を登録した場合だけつながる。**登録は 30 日で切れる**ので、つながらないときはまず登録し直す（登録から約 5 分で有効）。鍵は `~/.ssh/valueserver_madori`、接続名は `~/.ssh/config.d/valueserver.conf` の `Host valueserver`（`~/.ssh/config` は dotfiles の管理なので書き足さない）。共通設定がパスワード認証を切っているので、鍵を登録し直すときは `ssh-copy-id -o PasswordAuthentication=yes -i ~/.ssh/valueserver_madori.pub {ユーザー}@{SSH ホスト}`。

サーバーの PHP はドメインごとに選べる（既定は 7.4、8.5 まである）。フォームの PHP は 7.4 以上で動くように書いてあり、2026-10-08 にサーバーの 7.4.33 と 8.4.17 で DB 作成・料金・Turnstile・採番を実際に動かして確かめた。

```bash
cp .env.deploy.example .env.deploy   # 接続情報を埋める（初回だけ）
bash scripts/setup_private.sh        # 初回だけ。ドキュメントルートの外に config.php を作る
./deploy.sh --dry-run                # 差分だけ見る
./deploy.sh                          # 差分を見てから y で反映
```

`public/media/` の動画・画像はファイル名にハッシュが無く、30 日のキャッシュを付けている。同じ名前で差し替えたときは Cloudflare のキャッシュを purge するか、ファイル名を変える。

公開直後に 500 が出たら、`public/.htaccess` の `Options -Indexes` を消す（共有サーバーで Options の上書きが許されていないと 500 になる。他の行は `IfModule` で守ってある）。

`DEPLOY_PATH` の末尾がサブドメイン用のフォルダでないとき、または上げ先に WordPress のファイルがあるときは止まる（`rsync --delete` で WordPress を消さないため）。

メールの差出人は送信専用の `noreply@madori.macmariya.com`（バリューサーバーのドメインメール。DKIM はバリューサーバーで有効にし、鍵は Cloudflare の `default._domainkey.madori.macmariya.com`、SPF は `madori.macmariya.com` の TXT。2026-10-08）。`madori.macmariya.com` には A レコード（オリジンの IP・プロキシ ON）を明示してある。同じ名前に TXT を足すとワイルドカード `*.macmariya.com` が効かなくなるため（2026-10-08 に一度つながらなくなった）。`macmariya.com` 自体にはバリューサーバーのドメインメールを作らない（サーバー内で配送され、info@ への通知が Gmail に届かなくなるおそれがあるため）。お客さまへの返信先と署名は設定の `contact_email`。

公開直後の確認（`scripts/setup_private.sh` が表示した合言葉を使う）:

1. `https://madori.macmariya.com/api/check.php?token=…` で `pdo_sqlite`・`private_dir_writable` が true、`allow_url_fopen` か `curl` のどちらかが true、`db_under_docroot` が false、`client_ip_source` が `cloudflare` か `server_resolved`（`direct` や `unknown_proxy` なら、`ip_headers` を見て送信元 IP の取り方を見直す）、`origin_auth` が `ok`（下の「Cloudflare を通らない送信を断る」）。500 になるときは config.php の権限（PHP の実行ユーザーが読めるか）を疑う
2. 自分宛てにフォームから 1 件送り、通知と控えの両方が届くこと、Gmail の「メッセージのソースを表示」で SPF が PASS であることを確かめる
3. 確かめたら config.php の `check_token` を空にし、試験の行を DB から消す（消し方は `docs/schema.md` の「試験の後片付け」。`id_sequences` は消さない。消すと受付番号が出し直しになる）

### Cloudflare を通らない送信を断る

バリューサーバーは、どこから来た通信でも `CF-Connecting-IP` を信じて送信元の IP（`REMOTE_ADDR`）を書き換える。オリジンの IP へ直接送ると送信元を偽れ、フォームの回数の制限をかわせる（2026-10-15 に確かめた。`check.php` の `client_ip_source` が `server_resolved` になるのはこのため）。そこで Cloudflare から送る通信にだけ合言葉のヘッダー `X-Origin-Auth` を付け、`inquiry.php` はこれが無い送信を 403 で断る。`.htaccess` で Cloudflare の IP 帯に絞る方法は、書き換え後の IP で判定されるので使えない。

順番を守る（逆にするとフォームが全部 403 になる）:

1. 合言葉を作る: `openssl rand -hex 32`
2. Cloudflare の `macmariya.com` のゾーンで Rules → Transform Rules → Request Header Transform Rules（Modify Request Header）にルールを作る。条件は Hostname が `madori.macmariya.com` と等しい、操作は Set static で、ヘッダー名 `X-Origin-Auth`、値は 1 の合言葉
3. `check.php` を開き、`origin_auth_header_present` が true になったことを確かめる（この時点の `origin_auth` は `off`）
4. サーバーの `config.php` に `'origin_secret' => '<1 の合言葉>',` を足す
5. `check.php` で `origin_auth` が `ok` になること、オリジンへ直接送ると断られることを確かめる: `curl -sk --resolve madori.macmariya.com:443:<オリジンの IP> -X POST -d website=x -o /dev/null -w '%{http_code}\n' https://madori.macmariya.com/api/inquiry.php` が 403

合言葉を変えるときは、Cloudflare のルールと `config.php` を続けて書き換える（その間の送信は 403 になる）。
