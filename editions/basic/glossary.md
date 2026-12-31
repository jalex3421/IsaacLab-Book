## 用語集

<div class="gloss-topic">ロボットが歩き方を覚えるまで</div>

<div class="definition"><b>タスク</b> <span>Task</span><p>ロボットに取り組ませる課題。「転ばずに５秒間、前へ歩く」なら、何を測り、どう採点し、いつ終えるかを決めます。</p></div>

<div class="definition"><b>エージェント</b> <span>Agent</span><p>次の行動を選ぶ側。脚に指令を出し、環境から結果を受け取ります。</p></div>

<div class="definition"><b>環境</b> <span>Environment</span><p>行動を受け取って、次の観測や報酬を返す仕組み。指令で動く脚も、足先が触れる床も、ここでは環境に含めます。</p></div>

<div class="definition"><b>観測</b> <span>Observation</span><p>行動を決めるために受け取る情報。カメラの前に壁があれば、その向こうのリンゴは画像に写りません。</p></div>

<div class="definition"><b>方策</b> <span>Policy</span><p>観測をもとに行動を選ぶルール。体が右に傾いたとき、右前脚をどこへ出すかを決めます。</p></div>

<div class="definition"><b>行動</b> <span>Action</span><p>方策が選んだ指令。目標角度を40度にしても、次に測った角度はまだ34度かもしれません。</p></div>

<div class="definition"><b>報酬</b> <span>Reward</span><p>１ステップの結果に対して環境が返す点数。前進に加点し、転倒に減点するのが一例です。</p></div>

<div class="definition"><b>リターン</b> <span>Return</span><p>ある時点から先の報酬を積み上げた値。今の一歩で得た点と、そのあと転んで失った点を合わせて考えられます。</p></div>

<div class="gloss-topic new">シミュレーションで練習を進める</div>

<div class="definition"><b>ステップ</b> <span>Step</span><p>行動を一つ渡して環境を進める１回分。物理計算を５ msずつ４回行う例では、１ステップで20 ms進みます。</p></div>

<div class="definition"><b>エピソード</b> <span>Episode</span><p>練習を始めてから、転倒や時間切れなどで終えるまでのひとまとまり。次の練習は初期状態から始めます。</p></div>

<div class="definition"><b>並列環境</b> <span>Parallel environments</span><p>複数の練習場所で同時に試せる仕組み。３番のロボットが転んでも、ほかのロボットは練習を続けられます。</p></div>

<div class="definition"><b>実時間倍率</b> <span>RTF</span><p>仮想空間で進んだ時間を、手元の時計で測った時間で割った値。２秒の間に仮想空間で10秒進めば５倍です。</p></div>

<div class="definition"><b>Isaac Sim</b><p>ロボットや床を仮想空間に置き、足が床を押したときの動きや、カメラに映る景色を再現するシミュレータです。</p></div>

<div class="definition"><b>Isaac Lab</b><p>ロボット学習の課題を作り、練習を繰り返すための仕組み。観測や報酬、やり直す条件などを決められます。</p></div>

<div class="definition"><b>ヘッドレス</b> <span>Headless</span><p>人が確認するための画面を出さずに実行すること。ロボットがカメラで段差を見るなら、画像を作る処理は必要です。</p></div>

<div class="definition"><b>Sim2Real</b> <span>Sim-to-Real</span><p>仮想空間で学んだ動きを実機に移す取り組み。右前脚の関節がどれか、角度が増える向きは同じかを確かめます。</p></div>
