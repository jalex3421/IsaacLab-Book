## 付録 図版制作と実行確認の記録

### 図版を作るときの共通ルール

図解は「どこを見れば、何がわかるか」が伝わるように作ります。色だけで意味を分けず、線種やラベルを併用します。概念図には概念図と明記し、測定結果と区別します。

スクリーンショットは、対応するGPU環境で実際の操作を行って撮影します。操作前後は視点と画面サイズをそろえ、必要なパネルや端末の出力を残します。図中の文字は、誌面で読める大きさにします。

初回掲載時には、ファイル名、対象章、OS、Isaac Sim、Isaac Labのタグとコミット、操作、期待結果、実際の結果を記録します。画面に出た個人名や不要なパスは除きますが、確認に必要な情報は残します。

### 実行確認表

この表は、原稿を実画面付きの版に仕上げるための確認欄です。現在は未実行です。

| 確認する操作 | 成功と判断する条件 | この初稿の確認状況 |
| --- | --- | --- |
| 対象版の取得 | タグとコミットが記録される | 公式手順・公開ソースを照合 |
| 空の場面の起動 | 画面が開き、起動完了表示が出る | GPU実行は未確認 |
| `book_scene.py` | 床と照明が表示される | コード構成を照合、GPU実行は未確認 |
| 関節モデルの例 | 二つのモデルが動き、リセットされる | 対象タグのソースを照合、GPU実行は未確認 |
| 外部URDFの変換 | 参照形状がそろったUSDを生成する | モデル未指定、実変換は未確認 |
| 変換モデルの物理確認 | 衝突、関節、単位、初期状態が適切 | モデル未指定、未確認 |

第6・7章の学習実行、学習済み方策の評価、実機への転送は、この初稿の確認範囲に含めません。

<h4 class="new">図1-1　写真の出典と利用条件</h4>

４点ともWikimedia Commons掲載の写真です。各写真は縦横比を保って縮小し、JPEGで再保存しました。掲載画像にはそれぞれ原写真と同じライセンスを適用しています。

**四足歩行　Spot**

Jonte ／ CC BY-SA 4.0 ／ [原写真](https://commons.wikimedia.org/wiki/File:Spot_by_Boston_Dynamics.jpg)

Spot by Boston Dynamics.jpg

**人型　NAO**

Jiuguang Wang ／ CC BY-SA 3.0 ／ [原写真](https://commons.wikimedia.org/wiki/File:Nao_humanoid_robot.jpg)

Nao humanoid robot.jpg

**産業用アーム　KUKA**

Mixabest ／ CC BY-SA 3.0 ／ [原写真](https://commons.wikimedia.org/wiki/File:KUKA_Industrial_Robots_IR.jpg)

KUKA Industrial Robots IR.jpg

**車輪型　TurtleBot3 Burger**

Kuscu0 ／ CC BY-SA 4.0 ／ [原写真](https://commons.wikimedia.org/wiki/File:TurtleBot3_Burger.jpg)

TurtleBot3 Burger.jpg

原写真は上のリンクから開けます。紙面から探す場合は、Wikimedia Commonsで各欄のファイル名を検索してください。

**クリエイティブ・コモンズ 表示－継承**

- [https://creativecommons.org/licenses/by-sa/3.0/](https://creativecommons.org/licenses/by-sa/3.0/)
- [https://creativecommons.org/licenses/by-sa/4.0/](https://creativecommons.org/licenses/by-sa/4.0/)

<h4 class="new">第1章・第2章の写真の出典</h4>

**四足ロボットの試験と姿勢（DVIDS・Public Domain）**

[写真1-1](https://www.dvidshub.net/image/7145328/robot-dog-reports-duty)（7145328）、[写真1-2](https://www.dvidshub.net/image/7145327/robot-dog-reports-duty)（7145327）、[写真2-3](https://www.dvidshub.net/image/7145326/robot-dog-reports-duty)（7145326）

Robot Dog Reports for Duty ／ Airman 1st Class Yuki Klein, 142nd Wing, via DVIDS

[写真2-4](https://www.dvidshub.net/image/6570934/tyndall-brings-big-dogs)（6570934）

Tyndall brings in the big dogs ／ Airman Anabel Del Valle, 325th Fighter Wing, via DVIDS

[DVIDSの利用条件](https://www.dvidshub.net/about/copyright)に基づく表示

The appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement.

**犬と猫（Wikimedia Commons）**

- 写真2-1 左　[Shiba Inu.jpg](https://commons.wikimedia.org/wiki/File:Shiba_Inu.jpg) ／ Yozakura（Public Domain）
- 写真2-1 右　[Focused cat.jpg](https://commons.wikimedia.org/wiki/File:Focused_cat.jpg) ／ IMelkorDelta（CC0）
- 写真2-2 左　[Gray-Brown Tabby Cat.jpg](https://commons.wikimedia.org/wiki/File:Gray-Brown_Tabby_Cat.jpg) ／ Miscellaneous contributor（CC0）
- 写真2-2 右　[Shiba Inu dog.jpg](https://commons.wikimedia.org/wiki/File:Shiba_Inu_dog.jpg) ／ 作者不詳（CC0）

[CC0 1.0 全世界](https://creativecommons.org/publicdomain/zero/1.0/)　犬と猫の写真は、紙面に合わせて一部をトリミングしました。
