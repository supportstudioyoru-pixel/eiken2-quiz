// イディオム。形式: 英語表現|熟|日本語
const RAW_IDIOM = `
give up|熟|あきらめる
look for|熟|探す
look after|熟|世話をする
look forward to|熟|~を楽しみに待つ
look into|熟|調べる
look up|熟|(辞書などで)調べる
look out|熟|気をつける
look like|熟|~に似ている
look down on|熟|~を見下す
look up to|熟|~を尊敬する
take care of|熟|~の世話をする
take part in|熟|~に参加する
take off|熟|脱ぐ / 離陸する
take place|熟|行われる
take advantage of|熟|~を利用する
take over|熟|引き継ぐ
take up|熟|(趣味などを)始める / (場所・時間を)取る
take after|熟|~に似ている
take turns|熟|交代でする
take out|熟|取り出す
take a break|熟|休憩する
take a look|熟|見る
take a chance|熟|賭けてみる
take notes|熟|メモを取る
take a bath|熟|入浴する
take a photo|熟|写真を撮る
turn on|熟|(電気などを)つける
turn off|熟|(電気などを)消す
turn down|熟|断る / 音量を下げる
turn up|熟|現れる / 音量を上げる
turn into|熟|~に変わる
turn out|熟|~と判明する
put off|熟|延期する
put on|熟|着る
put out|熟|(火・明かりを)消す
put up with|熟|~を我慢する
put away|熟|片付ける
put together|熟|組み立てる
get along with|熟|~と仲良くやる
get over|熟|~から立ち直る
get on|熟|(乗り物に)乗る
get off|熟|(乗り物から)降りる
get up|熟|起きる
get out of|熟|~から出る
get back|熟|戻る
get through|熟|やり遂げる
get together|熟|集まる
get rid of|熟|~を取り除く
get used to|熟|~に慣れる
get in touch with|熟|~と連絡を取る
go on|熟|続ける
go out|熟|外出する
go over|熟|見直す
go through|熟|経験する
go ahead|熟|先に進む
go off|熟|鳴る / 爆発する
go with|熟|~と合う
go without|熟|~なしで済ます
come across|熟|~に偶然出会う
come up with|熟|~を思いつく
come back|熟|戻る
come from|熟|~出身である
come true|熟|実現する
come out|熟|出版される / 現れる
come over|熟|立ち寄る
make up one's mind|熟|決心する
make sure|熟|確かめる
make a decision|熟|決定する
make progress|熟|進歩する
make an effort|熟|努力する
make friends with|熟|~と友達になる
make use of|熟|~を利用する
make up for|熟|~を埋め合わせる
make a difference|熟|違いを生む
make sense|熟|意味が通る
make it|熟|間に合う / 成功する
make fun of|熟|~をからかう
make a mistake|熟|間違える
make money|熟|お金を稼ぐ
make a reservation|熟|予約する
break down|熟|故障する
break out|熟|(戦争・火事が)起こる
break up|熟|別れる / 解散する
break into|熟|侵入する
break the ice|熟|打ち解ける
break a promise|熟|約束を破る
bring up|熟|育てる / (話題を)持ち出す
bring back|熟|持ち帰る / 思い出させる
bring about|熟|引き起こす
bring out|熟|引き出す
call off|熟|中止する
call on|熟|訪問する / (人に)求める
call up|熟|電話をかける
carry out|熟|実行する
carry on|熟|続ける
catch up with|熟|~に追いつく
catch a cold|熟|風邪をひく
catch one's breath|熟|一息つく
check in|熟|チェックインする
check out|熟|チェックアウトする / 調べる
cheer up|熟|元気づける
clean up|熟|片付ける
cut down on|熟|~を減らす
cut off|熟|切り離す
cut in|熟|割り込む
deal with|熟|~を扱う
depend on|熟|~に頼る
do one's best|熟|最善を尽くす
do away with|熟|~を廃止する
do the dishes|熟|皿洗いをする
do the laundry|熟|洗濯をする
drop by|熟|立ち寄る
drop out of|熟|~を中退する
end up|熟|結局~になる
fall asleep|熟|眠りに落ちる
fall in love with|熟|~に恋をする
fall behind|熟|遅れる
fill in|熟|記入する
fill out|熟|記入する
fill up|熟|いっぱいにする
find out|熟|見つけ出す
figure out|熟|理解する
focus on|熟|~に集中する
give in|熟|屈する
give out|熟|配る
give away|熟|ただで与える
give back|熟|返す
give a speech|熟|演説をする
hand in|熟|提出する
hand out|熟|配る
hang up|熟|電話を切る
hang on|熟|待つ
have fun|熟|楽しむ
have a good time|熟|楽しく過ごす
have in mind|熟|考えている
hold on|熟|待つ
hold up|熟|遅らせる / 持ちこたえる
hurry up|熟|急ぐ
keep in touch with|熟|~と連絡を取り続ける
keep an eye on|熟|~から目を離さない
keep up with|熟|~に遅れずについていく
keep away from|熟|~に近づかない
keep on ~ing|熟|~し続ける
keep a diary|熟|日記をつける
keep a promise|熟|約束を守る
knock down|熟|倒す / 取り壊す
lay off|熟|解雇する
lead to|熟|~につながる
leave out|熟|省く
let down|熟|がっかりさせる
line up|熟|並ぶ
live on|熟|~で暮らす
lose weight|熟|体重が減る
gain weight|熟|体重が増える
lose one's way|熟|道に迷う
lose track of|熟|~を見失う
lose touch with|熟|~と連絡が途絶える
change one's mind|熟|考えを変える
major in|熟|~を専攻する
miss out on|熟|~を逃す
move in|熟|引っ越してくる
move out|熟|引っ越して出る
pass away|熟|亡くなる
pass out|熟|気絶する / 配る
pay attention to|熟|~に注意を払う
pay for|熟|~の代金を払う
pay a visit to|熟|~を訪問する
pick up|熟|拾う / 迎えに行く
point out|熟|指摘する
pull over|熟|(車を)道ばたに寄せる
play a role|熟|役割を果たす
run away|熟|逃げる
run out of|熟|~を使い果たす
run into|熟|~にばったり会う
see off|熟|見送る
sell out|熟|売り切れる
set off|熟|出発する
set up|熟|設立する
settle down|熟|落ち着く
show off|熟|見せびらかす
show up|熟|現れる
shut down|熟|閉鎖する
sign up for|熟|~に登録する
slow down|熟|速度を落とす
speak up|熟|大きな声で話す
stand by|熟|~を支持する
stand for|熟|~を意味する
stand out|熟|目立つ
stay up|熟|夜更かしする
step down|熟|辞任する
stick to|熟|~に固執する
stop by|熟|立ち寄る
sum up|熟|要約する
save time|熟|時間を節約する
waste time|熟|時間を無駄にする
talk over|熟|話し合う
tell the truth|熟|本当のことを言う
think of|熟|~を思いつく
think over|熟|熟考する
throw away|熟|捨てる
throw up|熟|吐く
try on|熟|試着する
try out|熟|試す
use up|熟|使い果たす
wake up|熟|目が覚める
warm up|熟|準備運動をする
watch out|熟|気をつける
wear out|熟|すり減らす
work out|熟|うまくいく / 運動する
write down|熟|書き留める
wrap up|熟|終える
a lot of|熟|たくさんの
as soon as possible|熟|できるだけ早く
at least|熟|少なくとも
at last|熟|ついに
at first|熟|最初は
at once|熟|すぐに
at the same time|熟|同時に
at all costs|熟|何としても
by the way|熟|ところで
by mistake|熟|誤って
by accident|熟|偶然に
by oneself|熟|独りで
by heart|熟|暗記して
by far|熟|はるかに
by means of|熟|~によって
by the time|熟|~までに
for example|熟|たとえば
for sure|熟|確かに
for the first time|熟|初めて
for a while|熟|しばらくの間
for free|熟|無料で
for a change|熟|気分転換に
for the sake of|熟|~のために
in addition to|熟|~に加えて
in fact|熟|実際は
in front of|熟|~の前に
in time|熟|間に合って
in the end|熟|結局
in the future|熟|将来
in general|熟|一般的に
in order to|熟|~するために
in charge of|熟|~を担当して
in danger|熟|危険な状態で
in public|熟|人前で
in spite of|熟|~にもかかわらず
instead of|熟|~の代わりに
in terms of|熟|~の点で
in case of|熟|~の場合には
in particular|熟|特に
in advance|熟|前もって
in a hurry|熟|急いで
in a row|熟|連続して
in common|熟|共通して
in need of|熟|~を必要として
in favor of|熟|~に賛成して
in trouble|熟|困って
in person|熟|直接
in turn|熟|順番に / 今度は
in the middle of|熟|~の最中に
in the long run|熟|長い目で見れば
on time|熟|時間通りに
on purpose|熟|わざと
on the other hand|熟|他方
on one's way to|熟|~へ行く途中
on sale|熟|売り出し中の
on average|熟|平均して
on behalf of|熟|~を代表して / ~の代わりに
out of order|熟|故障して
out of date|熟|時代遅れの
out of stock|熟|在庫切れで
out of the question|熟|論外で
out of breath|熟|息を切らして
out of work|熟|失業して
under construction|熟|工事中で
under control|熟|制御されて
under the weather|熟|体調が悪い
according to|熟|~によれば
because of|熟|~のために
thanks to|熟|~のおかげで
due to|熟|~が原因で
as a result|熟|結果として
as well as|熟|~だけでなく
as long as|熟|~する限り(条件) / ~しさえすれば
as far as|熟|~する限り(範囲)
as if|熟|まるで~のように
as usual|熟|いつものように
as for|熟|~に関しては
as a matter of fact|熟|実のところ
be able to|熟|~できる
be about to|熟|まさに~しようとする
be afraid of|熟|~を恐れる
be aware of|熟|~に気づいている
be capable of|熟|~の能力がある
be famous for|熟|~で有名である
be good at|熟|~が得意である
be interested in|熟|~に興味がある
be known for|熟|~で知られている
be made of|熟|~でできている(材料)
be made from|熟|~から作られる(原料)
be proud of|熟|~を誇りに思う
be responsible for|熟|~に責任がある
be sure to|熟|必ず~する
be supposed to|熟|~することになっている
be willing to|熟|喜んで~する
be used to|熟|~に慣れている
be tired of|熟|~に飽きている
be similar to|熟|~に似ている
be different from|熟|~と異なる
be full of|熟|~でいっぱいである
be filled with|熟|~で満たされている
be covered with|熟|~で覆われている
be located in|熟|~にある
be crowded with|熟|~で混雑している
be worried about|熟|~を心配している
be satisfied with|熟|~に満足している
be surprised at|熟|~に驚く
be likely to|熟|~しそうである
be bound to|熟|きっと~する
be keen on|熟|~に熱心である
be fond of|熟|~が好きである
be married to|熟|~と結婚している
be ready for|熟|~の準備ができている
be absent from|熟|~を欠席する
be short of|熟|~が不足している
be accustomed to|熟|~に慣れている
be engaged in|熟|~に従事している
be involved in|熟|~に関わっている
be concerned about|熟|~を心配している
have to|熟|~しなければならない
had better|熟|~した方がよい
would rather|熟|むしろ~したい
used to|熟|かつては~したものだ
no longer|熟|もはや~ない
not only A but also B|熟|AだけでなくBも
neither A nor B|熟|AもBも~ない
either A or B|熟|AかBのどちらか
both A and B|熟|AとBの両方
so that|熟|~するように
all of a sudden|熟|突然
once in a while|熟|時々
every other day|熟|1日おきに
after all|熟|結局
first of all|熟|まず第一に
no matter how|熟|どんなに~でも
not at all|熟|全く~ない
so far|熟|これまでのところ
sooner or later|熟|遅かれ早かれ
step by step|熟|一歩ずつ
one by one|熟|1つずつ
side by side|熟|並んで
face to face|熟|面と向かって
little by little|熟|少しずつ
again and again|熟|何度も
more or less|熟|多かれ少なかれ
over and over|熟|何度も
here and there|熟|あちこちに
now and then|熟|時々
back and forth|熟|行ったり来たり
up to date|熟|最新の
all the time|熟|いつも
a couple of|熟|2、3の
a variety of|熟|さまざまな
a number of|熟|多くの
a piece of|熟|1つの
a kind of|熟|一種の
each other|熟|お互い
such as|熟|~のような
except for|熟|~を除いて
regardless of|熟|~に関わらず
at the beginning of|熟|~の初めに
at the end of|熟|~の終わりに
right away|熟|すぐに
from now on|熟|今後は
to tell the truth|熟|実を言うと
to some extent|熟|ある程度
up to you|熟|あなた次第
hit the books|熟|猛勉強する
hit the road|熟|出発する
call it a day|熟|切り上げる
cut corners|熟|手を抜く
piece of cake|熟|朝飯前
once in a blue moon|熟|ごくまれに
spill the beans|熟|秘密をばらす
kill two birds with one stone|熟|一石二鳥
beat around the bush|熟|遠回しに言う
the last straw|熟|我慢の限界
a blessing in disguise|熟|不幸中の幸い
better late than never|熟|遅くてもしないよりまし
cost an arm and a leg|熟|非常に高くつく
keep one's fingers crossed|熟|幸運を祈る
`;
