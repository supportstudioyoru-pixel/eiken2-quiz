// 追加単語。形式: 英単語|品詞(動/名/形/副)|日本語
const RAW_MORE = `
abandon|動|見捨てる
absorb|動|吸収する
accompany|動|同行する
accuse|動|告発する / 非難する
acquire|動|手に入れる
adjust|動|調整する
advertise|動|宣伝する
aim|動|狙う
allow|動|許可する
analyze|動|分析する
appeal|動|訴える
apply|動|申し込む / 当てはまる
appoint|動|任命する
approve|動|承認する
assist|動|手伝う
assume|動|仮定する
attach|動|取り付ける / 添付する
attempt|動|試みる
attend|動|出席する
bend|動|曲げる
bother|動|悩ませる
breathe|動|呼吸する
bury|動|埋める
capture|動|捕らえる
carry|動|運ぶ
claim|動|主張する
clarify|動|明らかにする
combine|動|結合させる
commit|動|犯す / 約束する
comprehend|動|理解する
conduct|動|行う
confirm|動|確認する
connect|動|つなぐ
construct|動|建設する
consume|動|消費する
convert|動|変換する
cope|動|うまく対処する
correct|動|訂正する
count|動|数える
cover|動|覆う
crash|動|衝突する
deal|動|取り扱う
declare|動|宣言する
defeat|動|打ち負かす
defend|動|守る
delay|動|遅らせる
deny|動|否定する
deserve|動|~に値する
detect|動|見つける
determine|動|決心する / 決定する
devote|動|捧げる
dig|動|掘る
disappear|動|消える
disappoint|動|がっかりさせる
dismiss|動|解雇する / 退ける
display|動|展示する
distribute|動|配布する
disturb|動|邪魔する
doubt|動|疑う
draw|動|引く / 描く
dive|動|潜る
emphasize|動|強調する
enable|動|可能にする
enter|動|入る
evaluate|動|評価する
evolve|動|進化する
exist|動|存在する
expand|動|拡大する
expose|動|さらす
extend|動|伸ばす / 延長する
fasten|動|留める
fix|動|修理する / 固定する
flow|動|流れる
fold|動|折りたたむ
forbid|動|(個人が)禁じる
found|動|創立する
gain|動|得る
govern|動|統治する
greet|動|挨拶する
harm|動|害する
hesitate|動|ためらう
hunt|動|狩る
identify|動|特定する
illustrate|動|図解する
imitate|動|まねる
impress|動|感動させる
indicate|動|示す
insist|動|強く主張する / 言い張る
inspire|動|奮い立たせる
install|動|設置する
intend|動|~するつもりである
interrupt|動|さえぎる
introduce|動|紹介する
investigate|動|調査する
lack|動|欠いている
launch|動|発売する / 打ち上げる
lend|動|貸す
lift|動|持ち上げる
maintain|動|維持する
measure|動|測る
melt|動|溶ける
mix|動|混ぜる
motivate|動|やる気にさせる
neglect|動|怠る
negotiate|動|交渉する
observe|動|観察する
owe|動|借りがある
own|動|所有する
pause|動|一時停止する
pour|動|注ぐ
praise|動|称賛する
press|動|押す
pretend|動|ふりをする
proceed|動|進む
pronounce|動|発音する
propose|動|提案する
punish|動|罰する
quit|動|やめる
raise|動|上げる / 育てる
reflect|動|反映する
reject|動|拒否する
release|動|解放する
remove|動|取り除く
retire|動|引退する
roll|動|転がる
rush|動|急ぐ
scatter|動|まき散らす
shake|動|振る
shrink|動|縮む
shut|動|閉める
sink|動|沈む
solve|動|解決する
split|動|割る
spread|動|広がる
squeeze|動|絞る
stare|動|じっと見つめる
steal|動|盗む
stretch|動|引き伸ばす / 伸びをする
strike|動|打つ
struggle|動|もがく
submit|動|提出する
substitute|動|代わりに用いる
supply|動|供給する
support|動|支持する
surround|動|取り囲む
swallow|動|飲み込む
sweep|動|掃く
switch|動|切り替える
tear|動|引き裂く
threaten|動|脅す
throw|動|投げる
tie|動|結ぶ
trace|動|たどる
transfer|動|移す
transform|動|変形させる
transport|動|輸送する
trap|動|閉じ込める
twist|動|ねじる
undergo|動|経験する
unite|動|団結する
upset|動|動揺させる
urge|動|促す
vanish|動|(突然)消え去る
vary|動|変わる
wander|動|さまよう
weigh|動|重さを量る
wrap|動|包む
yield|動|産出する / 譲る
access|名|利用する権利 / アクセス
accent|名|なまり
achievement|名|達成
addition|名|追加
admission|名|入場 / 入学許可 / 承認
adult|名|大人
aid|名|援助
alarm|名|警報
amount|名|量
anniversary|名|記念日
application|名|申し込み
area|名|区域 / 面積 / 分野
arrival|名|到着
article|名|記事
assistant|名|助手
athlete|名|運動選手
attention|名|注意
attitude|名|態度
author|名|作者
avenue|名|大通り
background|名|背景
baggage|名|手荷物
balance|名|均衡
barrier|名|障壁
basis|名|基礎
battle|名|戦い
beauty|名|美
bill|名|請求書 / 法案 / (米)紙幣
biology|名|生物学
blank|名|空白
blanket|名|毛布
border|名|国境
brain|名|脳
branch|名|枝 / 支店
breath|名|息
bridge|名|橋
brochure|名|パンフレット
cabin|名|小屋 / 船室
capital|名|首都 / 資本
career|名|職歴・経歴 / (生涯の)職業
cell|名|細胞
certificate|名|証明書
charge|名|料金
charity|名|慈善
chart|名|図表
cliff|名|崖
clue|名|手がかり
coast|名|海岸
collection|名|収集
colleague|名|同僚
comfort|名|快適さ
comment|名|意見
commercial|名|(テレビ・ラジオの)コマーシャル
community|名|地域社会
contest|名|コンテスト
context|名|文脈
contract|名|契約
contrast|名|対照
control|名|支配 / 制御
copy|名|写し
courage|名|勇気
court|名|裁判所 / コート
crowd|名|群衆
currency|名|通貨
deadline|名|締め切り
debt|名|借金
decision|名|決定
definition|名|定義
demand|名|要求
department|名|部門
desert|名|砂漠
destination|名|目的地
detail|名|詳細
diet|名|食事 / 食事制限
direction|名|方向
discount|名|割引
discovery|名|発見
discussion|名|議論
disease|名|疾患 / 病気
document|名|書類
donation|名|寄付
drought|名|干ばつ
duty|名|義務
edge|名|端
editor|名|編集者
effect|名|効果
election|名|選挙
emotion|名|感情
employee|名|従業員
enemy|名|敵
engine|名|エンジン
entrance|名|入り口
error|名|誤り
estimate|名|見積もり
evidence|名|証拠
exhibition|名|展覧会
exit|名|出口
expense|名|費用
expert|名|専門家
fact|名|事実
factor|名|要因
factory|名|工場
failure|名|失敗
fare|名|運賃
fault|名|過失 / 欠点 / 責任
feature|名|特徴 / 呼び物 / 特集
fee|名|(専門職への)報酬 / 授業料
festival|名|祭り
fiction|名|小説 / 作り話
figure|名|数字 / 姿
flight|名|飛行 / (飛行機の)便
flavor|名|風味
force|名|力
forecast|名|予報
formula|名|公式
foundation|名|基礎 / 財団 / 設立
frame|名|枠
freedom|名|自由
friendship|名|友情
function|名|機能
fuel|名|燃料
furniture|名|家具
gap|名|隙間
garbage|名|ごみ
gene|名|遺伝子
goal|名|目標
grade|名|成績
guard|名|警備員
guest|名|客
guide|名|案内
harbor|名|港
headline|名|見出し
hero|名|英雄
highway|名|幹線道路
history|名|歴史
honor|名|名誉
housework|名|家事
humor|名|ユーモア
identity|名|身元 / 同一性 / アイデンティティ
image|名|画像
impact|名|衝撃
impression|名|印象
improvement|名|改善
individual|名|個人
infection|名|感染
information|名|情報
ingredient|名|(料理の)材料 / 成分
injury|名|けが
instruction|名|指示
intelligence|名|知能
interview|名|面接
item|名|品目
jewelry|名|宝石
joke|名|冗談
journalist|名|記者
justice|名|正義
label|名|ラベル
labor|名|労働
landscape|名|景色
law|名|法律
layer|名|層
leader|名|指導者 / リーダー
lecture|名|講義
level|名|水準
lifestyle|名|生活様式
limit|名|限界
literature|名|文学
loan|名|貸付
location|名|場所
luggage|名|荷物
machine|名|機械
magazine|名|雑誌
majority|名|大多数
manner|名|方法 / 作法(manners)
manufacturer|名|製造業者
margin|名|余白
mass|名|大量
material|名|材料 / 資料
meal|名|(1回の)食事
meaning|名|意味
medicine|名|薬
member|名|会員
mission|名|任務
mixture|名|混合物
mood|名|気分
motion|名|動き
mystery|名|謎
native|名|その土地の人
needle|名|針
neighbor|名|隣人
network|名|ネットワーク
nutrition|名|栄養
object|名|物
officer|名|役人 / 警官 / 将校
operation|名|手術 / 操作
option|名|選択肢
orbit|名|軌道
origin|名|起源
outcome|名|成り行き
oxygen|名|酸素
package|名|小包
pain|名|痛み
panel|名|委員会 / 板
parade|名|パレード
partner|名|相棒
passage|名|通路 / (文章の)一節 / 通過
path|名|小道
pattern|名|模様
payment|名|支払い
penalty|名|罰
performance|名|公演 / 演技・演奏 / 性能・成績
period|名|期間
permission|名|許可
personality|名|性格
phrase|名|句
physics|名|物理学
pilot|名|操縦士
planet|名|惑星
platform|名|ホーム
poet|名|詩人
policy|名|方針
politics|名|政治
population|名|人口
portion|名|一部
position|名|位置
possibility|名|可能性
poison|名|毒
pressure|名|圧力
prize|名|賞
process|名|過程
product|名|製品
profession|名|専門職 / 職業
progress|名|進歩
promotion|名|昇進 / 販売促進
property|名|財産
proposal|名|提案
prospect|名|見込み
publication|名|出版
purpose|名|目的
range|名|範囲
rate|名|率
ratio|名|比率
reaction|名|反応
region|名|地方 / 地域
relationship|名|関係
religion|名|宗教
remark|名|発言
report|名|報告
reputation|名|評判
request|名|依頼 / 要請
resident|名|住民
resort|名|行楽地
response|名|返答
retirement|名|退職
revenue|名|収益 / 歳入
reward|名|報酬
rhythm|名|リズム
route|名|道筋
routine|名|日課
rule|名|規則
salary|名|給料
sample|名|見本
satellite|名|衛星
scene|名|場面
section|名|部分
security|名|安全 / 警備
sentence|名|文 / 判決
series|名|連続
service|名|サービス / 奉仕
session|名|会期 / (活動の)集まり・時間
setting|名|設定
shelter|名|避難所
shift|名|交代
signal|名|合図
silence|名|沈黙
skill|名|技能
slope|名|斜面
solution|名|解決策
source|名|源
space|名|空間
speech|名|演説
speed|名|速度
spirit|名|精神
stage|名|舞台
standard|名|基準
state|名|状態 / 州
status|名|地位
steam|名|蒸気
stock|名|在庫 / 株
storage|名|保管
strategy|名|戦略
stress|名|ストレス
structure|名|構造
subject|名|主題 / 科目
substance|名|物質
success|名|成功
surface|名|表面
surroundings|名|周囲の状況
symbol|名|象徴
system|名|制度 / 体系
talent|名|才能
target|名|的
task|名|仕事
technique|名|技術
technology|名|科学技術
temperature|名|温度
tension|名|緊張
theory|名|理論
thought|名|考え
threat|名|脅威
tool|名|道具
tourist|名|観光客
trade|名|貿易
traffic|名|交通
training|名|訓練
transportation|名|輸送
trouble|名|困難
unit|名|単位
universe|名|宇宙
value|名|価値
variety|名|多様性
vehicle|名|乗り物
version|名|版
victim|名|犠牲者
view|名|眺め
violence|名|暴力
virus|名|ウイルス
vision|名|視力 / 展望
voice|名|声
warning|名|警告
wealth|名|富
weapon|名|武器
weight|名|重さ
welfare|名|福祉
wonder|名|驚き
workshop|名|講習会
abnormal|形|異常な
absent|形|欠席の
abstract|形|抽象的な
academic|形|学問の
accurate|形|正確な
active|形|活動的な
actual|形|実際の
additional|形|追加の
adequate|形|適切な / 必要を満たす程度の
advanced|形|進んだ
aggressive|形|攻撃的な
alive|形|生きている
ambitious|形|野心的な
amazing|形|驚くべき / すばらしい
annual|形|年1回の
apparent|形|明らかな / 見かけ上の
appropriate|形|適切な
artificial|形|人工の
automatic|形|自動の
bare|形|むき出しの
basic|形|基本的な
blind|形|盲目の
bold|形|大胆な
brave|形|勇敢な
brief|形|短い
broad|形|広い
calm|形|穏やかな
capable|形|有能な
casual|形|気軽な
certain|形|確かな
civil|形|市民の
classic|形|古典的な
clever|形|賢い
comfortable|形|快適な
commercial|形|商業の
compact|形|小型の
complex|形|複雑な / 複合の
concerned|形|心配している / 関係している
confident|形|自信のある
confused|形|混乱した
conscious|形|意識している
constant|形|絶え間ない
content|形|満足している
contrary|形|逆の / 相反する
convinced|形|確信している
critical|形|批判的な / 重大な
cruel|形|残酷な
current|形|現在の
daily|形|毎日の
decent|形|まともな
deep|形|深い
dense|形|密集した
dependent|形|依存している
desperate|形|必死の
determined|形|決意した
digital|形|デジタルの
direct|形|直接の
disabled|形|障害のある
distant|形|遠い
double|形|2倍の
dull|形|退屈な
eager|形|熱心な
economic|形|経済の
elderly|形|年配の
embarrassed|形|恥ずかしい
emotional|形|感情的な
empty|形|空の
endangered|形|絶滅の危機にある
entire|形|全体の
equal|形|等しい
ethnic|形|民族の
evident|形|明白な
excellent|形|優れた
exciting|形|わくわくする
exotic|形|異国風の
expensive|形|高価な
extra|形|余分の
extreme|形|極端な
faint|形|かすかな
fair|形|公平な
faithful|形|忠実な
false|形|偽の
famous|形|有名な
fatal|形|致命的な
financial|形|財政の
fit|形|健康な / 適した
flexible|形|柔軟な
fond|形|好きである
fragile|形|壊れやすい
frequent|形|頻繁な
fresh|形|新鮮な
friendly|形|親しみやすい
frightened|形|おびえた
fundamental|形|根本的な
gentle|形|優しい
genuine|形|本物の
grateful|形|感謝している
gradual|形|徐々の
guilty|形|有罪の
handy|形|手近で便利な
harmful|形|有害な
hidden|形|隠れた
hopeless|形|絶望的な
huge|形|巨大な
humble|形|謙虚な
ideal|形|理想的な
identical|形|同一の
illegal|形|違法な
immediate|形|即座の
incredible|形|信じられない
individual|形|個々の
innocent|形|無実の
intelligent|形|聡明な / 知能の高い
intense|形|激しい
joint|形|共同の
keen|形|熱心な
lazy|形|怠惰な
legal|形|合法の
liquid|形|液体の
lonely|形|孤独な
loose|形|ゆるい
loyal|形|忠実な
major|形|主要な
minor|形|小さい方の / 重要でない
massive|形|巨大な / 重量感のある
mature|形|成熟した
mild|形|穏やかな / 温和な
miserable|形|惨めな
moral|形|道徳的な
mutual|形|相互の
naked|形|裸の
narrow|形|狭い
native|形|生まれた土地の
natural|形|自然の
neat|形|きちんとした
neutral|形|中立の
nuclear|形|核の
numerous|形|多数の
obvious|形|明らかな
odd|形|変な / 奇数の
offensive|形|不快な / 無礼な / 攻撃的な
ongoing|形|進行中の
opposite|形|反対の
original|形|最初の / 独創的な
outstanding|形|傑出した
overall|形|全体的な / 総合の
overseas|形|海外の
painful|形|痛い
partial|形|部分的な
passive|形|受動的な
permanent|形|永久の
physical|形|身体の
pleasant|形|楽しい
pure|形|純粋な
rapid|形|急速な
rational|形|合理的な
raw|形|生の
regular|形|規則的な
relevant|形|関連のある
remote|形|遠く離れた
representative|形|代表的な
rich|形|豊かな
rural|形|田舎の
sacred|形|神聖な
selfish|形|利己的な
sensible|形|賢明な
sensitive|形|敏感な
sincere|形|誠実な
slight|形|わずかな
solid|形|固体の / 頑丈な
sore|形|ひりひり痛む
spare|形|予備の
specific|形|特定の / 具体的な
steady|形|安定した
steep|形|急な
stiff|形|固い
stupid|形|愚かな
sufficient|形|十分な
superior|形|より優れた / 上位の
surprising|形|意外な
tender|形|優しい / 柔らかい
thick|形|厚い
thin|形|薄い
tiny|形|とても小さい
tough|形|困難な
traditional|形|伝統的な
tremendous|形|莫大な
tropical|形|熱帯の
ugly|形|醜い
ultimate|形|究極の
unique|形|唯一の
urban|形|都市の
urgent|形|緊急の
vague|形|あいまいな
vast|形|広大な
visible|形|目に見える
vital|形|極めて重要な
vivid|形|鮮やかな
voluntary|形|自発的な
wise|形|賢明な
worthwhile|形|価値のある
abroad|副|海外に
accordingly|副|それに応じて
additionally|副|加えて
afterward|副|その後
altogether|副|全部で
anyway|副|とにかく
apart|副|離れて
barely|副|かろうじて
briefly|副|簡潔に
closely|副|密接に
consequently|副|その結果
constantly|副|絶えず
deeply|副|深く
deliberately|副|故意に
desperately|副|必死に
easily|副|簡単に
effectively|副|効果的に
especially|副|特に
entirely|副|完全に
equally|副|等しく
fairly|副|かなり
finally|副|ついに
firmly|副|しっかりと
fully|副|十分に
furthermore|副|さらに
generally|副|一般に
greatly|副|大いに
however|副|しかしながら
indeed|副|実際に
initially|副|最初に
largely|副|主として
lately|副|最近
likewise|副|同様に
meanwhile|副|その間に
moreover|副|その上
necessarily|副|必ず
nowadays|副|近頃
partly|副|部分的に
personally|副|個人的には
possibly|副|もしかすると
practically|副|実際上 / ほとんど
precisely|副|正確に
presumably|副|おそらく
previously|副|以前に
probably|副|たぶん
promptly|副|迅速に / すばやく
purely|副|純粋に
quite|副|かなり / まったく
readily|副|快く
relatively|副|比較的
roughly|副|おおよそ
secretly|副|秘密に
separately|副|別々に
similarly|副|同様に
simply|副|単に
solely|副|もっぱら / ただ~だけ
somewhat|副|いくぶん
specially|副|特別に
steadily|副|着実に
strongly|副|強く
subsequently|副|その後に
supposedly|副|(一般に)~と思われているが
therefore|副|それゆえ
thus|副|したがって
tightly|副|きつく
truly|副|本当に
ultimately|副|最終的に
unexpectedly|副|予期せず
utterly|副|全く
widely|副|広く
wisely|副|賢明に
`;
