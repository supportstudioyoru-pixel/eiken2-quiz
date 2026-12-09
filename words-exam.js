// 過去問PDF(2025年度第1回・第2回、2026年度第1回・第2回の一次試験)に登場する語のうち、
// 既存のリストにない英検2級レベルの語・句を追加。形式: 英語|品詞(動/名/形/副/熟)|日本語
const RAW_EXAM = `
accommodation|名|宿泊施設
accountant|名|会計士
administration|名|管理 / 行政
advertisement|名|広告
agency|名|代理店 / 機関
announcement|名|発表
anxiety|名|不安
authority|名|権威 / 当局
belongings|名|持ち物
burden|名|重荷
category|名|部類
characteristic|名|特徴
chemical|名|化学薬品
civilization|名|文明
client|名|顧客
command|名|命令
complaint|名|不満
concentration|名|集中
concept|名|概念
consumer|名|消費者
cooperation|名|協力
counselor|名|相談員
creativity|名|創造性
critic|名|批評家
defense|名|防衛
delivery|名|配達
democracy|名|民主主義
desire|名|願望
detective|名|刑事
development|名|発達 / 開発
device|名|装置
director|名|監督 / 取締役
disappointment|名|失望
discrimination|名|差別
drawback|名|欠点
engineer|名|技術者
entertainment|名|娯楽
exception|名|例外
excitement|名|興奮
facility|名|施設
flexibility|名|柔軟性
genius|名|天才
grocery|名|食料品
guidance|名|指導
habitat|名|生息地
historian|名|歴史家
illness|名|病気
importance|名|重要性
inheritance|名|相続
inquiry|名|問い合わせ
instructor|名|指導員 / 講師
insurance|名|保険
intention|名|意図
inventor|名|発明家
investigation|名|調査
judgment|名|判断
laughter|名|笑い
lawyer|名|弁護士
leadership|名|指導力
literacy|名|読み書きの能力
mechanism|名|仕組み
ministry|名|省
minority|名|少数派
motivation|名|動機づけ
murder|名|殺人
navigation|名|航行
novelist|名|小説家
occupation|名|職業
orientation|名|オリエンテーション
participant|名|参加者
passion|名|情熱
philosophy|名|哲学
pleasure|名|喜び
politician|名|政治家
popularity|名|人気
producer|名|生産者 / (映画などの)プロデューサー
professor|名|教授
proportion|名|割合 / 釣り合い
quantity|名|(数えられる)数量
referee|名|審判
renovation|名|改装
researcher|名|研究者
rumor|名|うわさ
secretary|名|秘書
semester|名|学期
sensation|名|感覚
souvenir|名|土産
surgeon|名|外科医
surgery|名|外科手術 / 外科
tendency|名|傾向
tourism|名|観光業
tragedy|名|悲劇
translation|名|翻訳
treasure|名|宝物
treatment|名|治療 / 扱い
witness|名|目撃者
workforce|名|労働力
adopt|動|採用する
advise|動|助言する
affect|動|影響を及ぼす
arrest|動|逮捕する
attack|動|攻撃する
behave|動|振る舞う
borrow|動|借りる
chop|動|刻む
compose|動|構成する
conceal|動|隠す
congratulate|動|祝う
crawl|動|はう
deceive|動|だます
decline|動|衰える / 断る / 減少する
demonstrate|動|実演する / 証明する
depart|動|出発する
ensure|動|確実にする
execute|動|実行する
generate|動|生み出す
grip|動|握りしめる
instruct|動|指示する
interfere|動|干渉する
invest|動|投資する
misunderstand|動|誤解する
occupy|動|占める
overlap|動|重なる
overuse|動|使いすぎる
perceive|動|知覚する
postpone|動|延期する
prohibit|動|(法・規則で)禁止する
purchase|動|購入する
regard|動|~とみなす
register|動|登録する
relate|動|関連づける
renovate|動|改装する
repeat|動|繰り返す
reschedule|動|予定を変更する
rob|動|奪う
seek|動|探し求める
slip|動|滑る
starve|動|飢える
tidy|動|片付ける
annoying|形|迷惑な
athletic|形|運動の
complicated|形|複雑な
consistent|形|一貫した
creative|形|創造的な
cultural|形|文化の
distinct|形|明確に異なる
diverse|形|多様な
dramatic|形|劇的な
educational|形|教育的な
elegant|形|優雅な
elementary|形|初歩の
environmental|形|環境の
everyday|形|日常の
fascinated|形|魅了された
frustrated|形|いらだった
handmade|形|手作りの
healthy|形|健康な
historical|形|歴史の
inconvenient|形|不便な
indoor|形|屋内の
intellectual|形|知的な / 知性の高い
internal|形|内部の
jealous|形|ねたんでいる
mistaken|形|誤った
mobile|形|移動式の
outdoor|形|屋外の
overwhelming|形|圧倒的な
particular|形|特定の
plastic|形|プラスチック製の
professional|形|プロの
reasonable|形|妥当な
religious|形|宗教の
rude|形|無礼な
secondhand|形|中古の
silent|形|静かな
sleepy|形|眠い
solar|形|太陽の
strange|形|奇妙な
stylish|形|おしゃれな
successful|形|成功した
unable|形|~できない
unconcerned|形|無関心な
uncomfortable|形|不快な
unfamiliar|形|不慣れな
unnecessary|形|不必要な
wooden|形|木製の
beforehand|副|前もって
cheerfully|副|元気よく
comfortably|副|快適に
continuously|副|絶え間なく
farther|副|もっと遠くに
further|副|さらに遠くに / それ以上
gently|副|優しく
increasingly|副|ますます
indirectly|副|間接的に
instantly|副|即座に
luckily|副|運よく
nearby|副|近くに
quietly|副|静かに
rather|副|むしろ / かなり
repeatedly|副|繰り返して
seldom|副|めったに~ない
someday|副|いつか
terribly|副|ひどく
throughout|副|~の至る所で / ~の間ずっと
unfairly|副|不公平に
within|副|~以内に
ask about|熟|~について尋ねる
be named after|熟|~にちなんで名づけられる
burst into|熟|急に~し出す
catch up|熟|追いつく
come forward|熟|名乗り出る
complain about|熟|~について不満を言う
cover up|熟|隠す
eat out|熟|外食する
fall out of|熟|~から落ちる
far away from|熟|~から遠く離れて
forget about|熟|~のことを忘れる
get back to|熟|~に折り返し連絡する
go after|熟|~を追いかける
go along with|熟|~に賛成する
go back to|熟|~に戻る
grow up|熟|成長する
hand over|熟|手渡す
learn about|熟|~について知る
light up|熟|明るくする
move into|熟|~に引っ越す
pass through|熟|通り抜ける
pick up on|熟|~に気づく
save up|熟|貯金する
soon after|熟|~の直後に
spread out|熟|広がる
take away|熟|持ち去る
talk about|熟|~について話す
think about|熟|~について考える
tidy up|熟|片付ける
`;
