// LP の文言のうち、表や一覧として繰り返し使うデータ。
// 文言の正本はこのリポジトリ（2026-10-08 に LP を正とした）。元は blog-vault の
// 10_Content/Pages/間取り図AI内覧動画.md（WordPress 固定ページ 2055）と 31_Project/間取り図動画/60_Sales/出品文案.md。
// 価格の書き方は景品表示法の決まり（blog-vault 31_Project/間取り図動画/01_マネタイズ設計.md §1.7）に従う。
// 「今だけ」「期間限定」「先着」「お得」「○% オフ」「通常 ○円」は書かない。
// 値上げ・改定の予告と「オープニング価格」も書かない（2026-10-08、ココナラが期限を書かない値上げ予告を景品表示法違反として出品を取り下げたため）。

import form from '../../public/api/form.json';

export const SITE = {
  url: 'https://madori.macmariya.com/',
  title: '室内写真から作るAI内覧動画｜不動産会社・工務店さま向け',
  description:
    'お手持ちの室内写真と間取り図から、部屋の中を歩いて見て回るAI内覧動画を制作します。不動産会社・工務店向け。料金は写真の枚数で決まり、6枚まで8,000円、初稿は3営業日。石川県から全国に対応します。',
  contactUrl: '/contact/',
  mail: 'info@macmariya.com',
  coconalaUrl: 'https://coconala.com/services/4440820',
  businessUrl: 'https://www.macmariya.com/business',
  policyUrl: 'https://www.macmariya.com/policy',
  operator: 'マクマリ',
};

// 料金の計算の正本は public/api/form.json の pricing（PHP の概算と共用）
export const FORM = form;
export const PRICING = form.pricing;
/** 写真の枚数から料金（税込）を出す。上限を超える・未定は null（要見積） */
export function estimate(photos: number | null): number | null {
  if (photos === null || photos < 1 || photos > PRICING.max_photos) return null;
  return PRICING.base_price + Math.max(0, photos - PRICING.base_photos) * PRICING.per_extra_photo;
}
const yen = (n: number | null) => (n === null ? '' : `${n.toLocaleString('ja-JP')}円`);

export type Video = {
  id: string;
  title: string;
  label: string;
  meta: string;
  poster: string;
};

// 制作例は move 版（部屋ごとに歩く。2026-10-19 ユーザー決定で still と walk の制作例は外した）。
// MAIN_VIDEO は実在の住宅（戸建ての 1 階）、SIZE_VIDEOS は架空 1K・1LDK・2LDK。どれも音入り（2026-10-20 に音入りを標準にした）。
// YouTube は 4 本とも限定公開（2026-10-20 にユーザーがアップロード）。ポスター画像は scripts/make_media.sh
export const MAIN_VIDEO: Video = {
  id: 'SMeuQ7Phhx4',
  title: '室内写真と間取り図からAIで作る内覧動画（戸建て1階・サンプル）',
  label: '戸建ての1階・写真15枚',
  meta: '約139秒・LDK18帖＋和室・洋室2室＋水回り',
  poster: '/media/yt-move-house.jpg',
};

export type Slide = { src: string; cap: string };
export type SizeExample = Video & { slides: Slide[] };

// 架空物件の制作例は、お送りいただく図面と写真（スライド）と完成した動画を並べて見せる（2026-10-20 ユーザー決定）。
// スライドの画像は scripts/make_flow_media.py。部屋名は blog-vault の 10_Input/{slug}/写真対応表.md の「写っている部屋」
const slides = (key: string, rooms: string[]): Slide[] => [
  { src: `/media/flow-${key}-plan.jpg`, cap: '間取り図' },
  ...rooms.map((r, i) => ({ src: `/media/flow-${key}-${String(i + 1).padStart(2, '0')}.jpg`, cap: `写真${i + 1}　${r}` })),
];

export const SIZE_VIDEOS: SizeExample[] = [
  {
    id: 'HYDOhBbbn-A', title: '1K・写真6枚の制作例（架空物件）', label: '1K・写真6枚', meta: '約48秒', poster: '/media/yt-move-1k.jpg',
    slides: slides('1k', ['玄関', 'キッチン', '洋室', '浴室', '洗面室', 'トイレ']),
  },
  {
    id: '3kdyW_dPL_0', title: '1LDK・写真8枚の制作例（架空物件）', label: '1LDK・写真8枚', meta: '約75秒', poster: '/media/yt-move-1ldk.jpg',
    slides: slides('1ldk', ['玄関', 'LDK（キッチン側）', 'LDK（窓側）', 'キッチン', '洋室', '浴室', '洗面室', 'トイレ']),
  },
  {
    id: 'zCOAgLBrFic', title: '2LDK・写真10枚の制作例（架空物件）', label: '2LDK・写真10枚', meta: '約73秒', poster: '/media/yt-move-2ldk.jpg',
    slides: slides('2ldk', ['玄関', 'ホール', 'LDK（キッチン側）', 'LDK（窓側）', 'キッチン', '洋室1', '洋室2', '浴室', '洗面室', 'トイレ']),
  },
];

// 縦型（9:16）の版。横の完成版を /make-madori-shorts の帯レイアウトで並べ直したもの（blog-vault の 31_Project/間取り図動画/24_縦動画）。
// 2026-10-26 にユーザーが YouTube ショートへアップロード。LP には埋め込まず、YouTube のショートへのリンクだけ置く。ポスターは scripts/make_media.sh
export type Short = { id: string; label: string; meta: string; poster: string };
export const SHORTS: Short[] = [
  { id: 'KBxDPMaRrwA', label: '戸建ての1階', meta: '約139秒', poster: '/media/short-move-house.jpg' },
  { id: 'YuHASlmSrcQ', label: '1K', meta: '約48秒・架空物件', poster: '/media/short-move-1k.jpg' },
  { id: 'orV4jAyW5Ms', label: '1LDK', meta: '約75秒・架空物件', poster: '/media/short-move-1ldk.jpg' },
  { id: 'JIn5ynhDjcQ', label: '2LDK', meta: '約73秒・架空物件', poster: '/media/short-move-2ldk.jpg' },
];

export const PRICES = [
  { photos: `${PRICING.base_photos}枚まで`, price: yen(estimate(PRICING.base_photos)), layout: '1R・1K' },
  { photos: '8枚', price: yen(estimate(8)), layout: '1LDK' },
  { photos: '10枚', price: yen(estimate(10)), layout: '2LDK' },
  { photos: '15枚', price: yen(estimate(15)), layout: '3LDK' },
  { photos: `${PRICING.base_photos + 1}枚目から`, price: `1枚ごとに +${PRICING.per_extra_photo.toLocaleString('ja-JP')}円`, layout: `上限${PRICING.max_photos}枚。それ以上はご相談ください` },
];

export const OPTIONS = [
  // 追加の修正は 2 回まで（2026-10-23 ユーザー決定。Ryzen は 1 台で、1 回に撮り直し 3 区間まで受けるため）
  { name: '追加の修正（1回ごと・2回まで。撮り直しは3区間まで）', price: '2,000円' },
  { name: '音の変更（1回ごと。曲調の指定か、候補3つからの選び直し）', price: '2,000円' },
  { name: '写真に写り込んだ物・私物の消去', price: '枚数と内容を伺ってお見積りします' },
];

export const DELIVERABLES = [
  { k: '形式', v: 'mp4（16:9）' },
  { k: '解像度', v: 'フルHD（1920×1080）・24fps' },
  { k: '長さ', v: '部屋の数で決まります（写真7枚の1DKで約55秒、写真15枚の戸建て1階で約139秒）' },
  { k: '音声', v: 'BGM・環境音・効果音入り（AIで作ったオリジナル音源）。音なしの版も一緒にお渡しします。ナレーションは付けません' },
  { k: '縦型', v: 'ご希望の方には、縦型（9:16・1080×1920）の版も無料でお付けします（YouTubeショート・Instagramリール向け）' },
  { k: '表示', v: '画面右上に「AI生成映像」を常時表示し、最後に「実物と細部が異なります」の注記を入れます' },
];

export const FLOW = [
  { title: '資料をお送りください', body: '室内写真と間取り図の画像をお送りください。作れるかどうかと、写真の枚数での金額をお知らせします。' },
  { title: '順路と文言のご確認', body: '歩く順路・部屋の順番・部屋名・冒頭と最後のカードの文言を、確認用の映像（間取り図から起こした簡易版）でご確認いただきます。' },
  { title: '初稿のお届け', body: '資料を受け取ってから3営業日以内に、音入りの初稿をお届けします。映像とあわせて音もご確認ください。' },
  { title: '修正1回で納品', body: '修正1回（1営業日）で納品です。' },
];

export const FAQ = [
  {
    q: '寸法の入っていない間取り図でも作れますか',
    a: '専有面積が書かれていれば、作れることがあります（販売図面から作った例があります）。面積と、扉などの標準的な大きさから縮尺を起こします。寸法も面積も読み取れない図面では、お受けできません。',
  },
  {
    q: 'ポータルサイトに載せている写真でも作れますか',
    a: '作れます。掲載用に小さくした写真から作れることを確かめています。撮影した元の写真があれば、細部がよりくっきりするので、そちらをお送りください。',
  },
  {
    q: '写真が無い部屋はどうなりますか',
    a: '写真が無い部屋は動画に入れられません。入れたい部屋があれば、その部屋の写真を追加でお送りください。写真の無い部屋を通らないと順路がつながらない場合は、お受けできないことがあります。',
  },
  {
    q: '音なしにできますか',
    a: '音入りと音なしの2本をお渡しします。音を外す・音量を変えるだけなら、無料の修正で承ります。曲調を変えるなど別の音に作り直す場合は、オプション「音の変更」になります。',
  },
  {
    q: '縦型の動画（ショート・リール用）も作れますか',
    a: 'ご希望の方には、同じ内容を縦型（9:16、1080×1920）に並べ直した版を無料でお付けします。上に物件名、中に横の映像、下に間取り図を置く形です。ご注文時か、納品から30日以内にお知らせください。3分を超える長さの動画は、YouTubeではショートとして扱われません。',
  },
  {
    q: '石川県外からも依頼できますか',
    a: 'できます。資料のやり取りと確認はメールとオンラインで行います。石川県近郊の事業者さまは、ご訪問してのお打ち合わせも承ります。',
  },
];

// 工務店向けページ（/koumuten/）: 図面と仕上表から作る、着工前の完成イメージ動画（2026-12-14 追加）。
// blog-vault の 31_Project/間取り図動画/25_工務店向けと写真なし生成の検討.md と 26_架空平屋着工前サンプル制作.md。
// 料金は載せず「お見積り」（2026-12-14 ユーザー決定）。納期・修正回数・仕様違いの版の扱いも未決定なので、数字を書かない。
// 書かないこと: 「品番どおりに再現」「実物と同じ質感」（実在の品番からの再現は試した範囲が狭く、サンプルも金物の色が仕上表と違う）。
// メーカーのカタログ画像は使わない（利用条件が改変や第三者への送信を認めていないものがあるため。25 §2）。
export const KOUMAE = {
  path: '/koumuten/',
  contactUrl: '/contact/?plan=koumae',   // 見積フォームが工務店・着工前の初期値に切り替わる（contact/index.astro）
};

// 制作例（架空の平屋）。YouTube の ID はユーザーがアップロードしてから入れる。空のあいだはポスターだけを出す（公開しない）
export const KOUMAE_VIDEO: Video = {
  id: '',
  title: '図面と仕上表から作った着工前の完成イメージ動画（平屋2LDK・架空物件）',
  label: '平屋2LDK・延床72.87㎡',
  meta: '約61秒・BGMと室内の音つき・架空物件',
  poster: '/media/koumae-yt.jpg',
};

// 制作例で使った仕上表（blog-vault 10_Input/20261214_架空平屋着工前/仕上表.md）から、見た目を決めた主な行を抜き出す
export const KOUMAE_FINISH = [
  { k: '床', v: '明るいナチュラルなオーク色のフローリング。木目は細かく、つやは控えめ' },
  { k: '壁・天井', v: '白いビニールクロス。天井高 2.4 m' },
  { k: '室内建具', v: '白い木目の開き戸と引戸、白い枠、シルバーのレバーハンドル' },
  { k: '下足入れ', v: '白い扉3枚の腰高の箱、オーク色の天板' },
  { k: 'キッチン', v: '壁付けI型。グレージュのフラットな扉、ステンレスの天板、黒いガラスのIH' },
  { k: '窓', v: 'シルバーのサッシ。LDKの南に2枚引違いの掃き出し窓2か所' },
];

export const KOUMAE_FLOW = [
  { title: 'ご相談・お見積り', body: 'フォームかメールで、建物の規模と、動画に入れたい部屋をお知らせください。図面と仕上表を拝見して、作れるかどうかと料金・納期をお伝えします。' },
  { title: '部屋の立体と歩く順路', body: '平面図から壁・扉・窓・キッチンなどの立体を起こし、部屋ごとに約10秒の歩く順路を決めます。' },
  { title: '完成イメージの画像', body: '仕上表の色や柄の言葉をもとに、部屋ごとの完成イメージの画像を作ります。' },
  { title: '動画の生成と仕上げ', body: '立体と画像を手がかりに、部屋の中を歩く映像をAIで生成し、色と明るさをそろえて、部屋名のテロップ、間取りのカード、BGMを入れます。' },
  { title: '初稿のご確認と納品', body: '初稿をご確認いただき、直しを反映して納品します。修正の回数は、お見積りのときにお伝えします。' },
];

export const KOUMAE_FAQ = [
  {
    q: '室内の写真が無くても作れますか',
    a: 'このページの完成イメージ動画は、図面と仕上表から作るので、室内の写真は要りません。すでに建っている物件の内覧動画（室内写真から作るサービス）とは別のサービスで、そちらは写真の無い部屋をお受けしていません。',
  },
  {
    q: '採用する商品の品番だけでも作れますか',
    a: '品番の一覧でもご相談ください。メーカーの公開情報から色や柄を言葉に置き換えて使います。ただし、商品の写真やカタログ画像は使わないため、実物と同じ見た目になるとは限りません。',
  },
  {
    q: '施工事例やサンプルの写真を参考にできますか',
    a: '工務店さまが撮影した、使う権利をお持ちの写真であれば、見た目の手がかりにできることがあります。どのように使うかは、写真を拝見してからご相談します。',
  },
  {
    q: '床材や建具の色違いを比べたい',
    a: '同じ間取り・同じ構図のまま、床やキッチンの色だけを替えた比較の画像をお作りできます（制作例の最後に入れているものです）。色違いの動画を作るかどうかを含めて、内容を伺ってお見積りします。',
  },
  {
    q: '断熱や暖かさは動画で伝わりますか',
    a: '伝わりません。映像で見せられるのは、部屋のつながりや広さ、色の組み合わせまでです。暖かさを色や演出で印象づけることもしません。性能をお伝えになりたいときは、工務店さまの測定値を、数値と出典（測定日・物件）をいただいたとおりに文字のカードで入れられます。',
  },
  {
    q: 'チラシに載せている参考プランでも作れますか',
    a: '寸法の入った平面図と、床・建具・キッチンなどの仕上げの方向性（色や柄の説明か品番）があれば作れます。まだ建てていないモデルプランの紹介にもお使いいただけます。',
  },
  {
    q: '今の家（建て替え前の家）の写真は要りますか',
    a: '要りません。図面と仕上表から作ります。',
  },
  {
    q: '頼む前に、出来を確かめられますか',
    a: '初めてご相談いただく工務店さまには、お手元の図面と仕上表から、1部屋（LDKなど。部屋はお選びいただけます）のサンプル動画を無料でお作りします。1社につき1回です。',
  },
  {
    q: '間取りが変わったら作り直しになりますか',
    a: '部屋の立体から作り直すことになるため、改めてお見積りします。仕上げの色や柄だけの変更とは扱いが異なります。',
  },
  {
    q: '施主さまへの提案や、自社サイトの紹介に使えますか',
    a: 'ご依頼者さまの提案・説明と、自社サイトやSNSでの紹介にお使いいただけます。図面は、使う権利をお持ちのもの（自社のプラン、施主さまの了承済みのものなど）に限ります。画面右上のAI生成の表示は消さずにお使いください。',
  },
];
