## 付録　参考資料・関連リンク

<div class="references">
<p>本書の対象は Isaac Lab v3.0.0-EA と Isaac Sim 6.1 です。古い資料の <code>omni.isaac.lab</code> と本書の <code>isaaclab</code> は区別し、「latest」の資料も対象版を確認してください。</p>
<div class="ref-heading"><b>動作環境とインストール</b><span>第3章　3.1・3.2</span></div>
<div class="ref-entry"><b>対応バージョン</b>　Isaac Lab と Isaac Sim の組み合わせを確認する。<a href="https://github.com/isaac-sim/IsaacLab/tree/v3.0.0-EA#isaac-sim-version-dependency">https://github.com/isaac-sim/IsaacLab/tree/v3.0.0-EA#isaac-sim-version-dependency</a></div>
<div class="ref-entry"><b>Isaac Sim のシステム要件</b>　GPU、OS、ドライバーの要件を調べる。<a href="https://docs.isaacsim.omniverse.nvidia.com/latest/installation/requirements.html">https://docs.isaacsim.omniverse.nvidia.com/latest/installation/requirements.html</a></div>
<div class="ref-entry"><b>Isaac Sim の導入</b>　ワークステーションやコンテナーでの手順を選ぶ。<a href="https://docs.isaacsim.omniverse.nvidia.com/latest/installation/index.html">https://docs.isaacsim.omniverse.nvidia.com/latest/installation/index.html</a></div>
<div class="ref-entry"><b>Isaac Lab の導入</b>　uv を使ったセットアップの手順をたどる。<a href="https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/docs/source/setup/installation/index.rst">https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/<wbr>docs/source/setup/installation/index.rst</a></div>
<div class="ref-entry"><b>依存関係の定義</b>　必要なパッケージを pyproject.toml で確認する。<a href="https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/pyproject.toml">https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/<wbr>pyproject.toml</a></div>
<div class="ref-heading"><b>最初のシミュレーション</b><span>第2章　2.8　／　第3章　3.4</span></div>
<p>各項目の最初のリンクは解説、次は Python コードです。起動時に一度だけ行う処理と、ループの中で繰り返す処理を見比べてみましょう。</p>
<div class="ref-entry"><b>空のシーンを作る</b>　シミュレータを起動し、仮想空間の時間を進める。<a href="https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/docs/source/tutorials/00_sim/create_empty.rst">https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/<wbr>docs/source/tutorials/00_sim/create_empty.rst</a><a href="https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/scripts/tutorials/00_sim/create_empty.py">https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/<wbr>scripts/tutorials/00_sim/create_empty.py</a></div>
<div class="ref-entry"><b>関節を動かす</b>　指令を送り、関節の状態を読み取る。<a href="https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/docs/source/tutorials/01_assets/run_articulation.rst">https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/<wbr>docs/source/tutorials/01_assets/run_articulation.rst</a><a href="https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/scripts/tutorials/01_assets/run_articulation.py">https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/<wbr>scripts/tutorials/01_assets/run_articulation.py</a></div>
</div>

<div class="references new">
<div class="ref-heading"><b>ロボットとセンサーの設定</b><span>第2章　2.3・2.7　／　第3章　3.3</span></div>
<div class="ref-entry"><b>モデルの取り込み</b>　URDF や MJCF で記述したロボットを USD に変換する。<a href="https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/docs/source/how-to/import_new_asset.rst">https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/<wbr>docs/source/how-to/import_new_asset.rst</a></div>
<div class="ref-entry"><b>関節の設定</b>　初期姿勢や関節を動かすアクチュエータの設定を調べる。<a href="https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/docs/source/how-to/write_articulation_cfg.rst">https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/<wbr>docs/source/how-to/write_articulation_cfg.rst</a></div>
<div class="ref-entry"><b>センサー</b>　カメラや接触センサーから何を読み取れるかを調べる。<a href="https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/docs/source/concepts/sensors/index.rst">https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/<wbr>docs/source/concepts/sensors/index.rst</a></div>
<div class="ref-heading"><b>学習環境の設計と実機への移行</b><span>第1章　1.4　／　第3章　3.2・3.5</span></div>
<div class="ref-entry"><b>バックエンドとプリセット</b>　物理計算や描画の組み合わせを選ぶ。<a href="https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/docs/source/concepts/backends_and_presets.rst">https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/<wbr>docs/source/concepts/backends_and_presets.rst</a></div>
<div class="ref-entry"><b>タスクの設計</b>　Manager-based と Direct で処理の置き場所を比べる。<a href="https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/docs/source/concepts/task_workflows.rst">https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/<wbr>docs/source/concepts/task_workflows.rst</a></div>
<div class="ref-entry"><b>方策の実機への移行</b>　観測の順序や方策の出力と実機の指令の対応を調べる。<a href="https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/docs/source/policy_deployment/index.rst">https://github.com/isaac-sim/IsaacLab/blob/v3.0.0-EA/<wbr>docs/source/policy_deployment/index.rst</a></div>
<div class="ref-heading"><b>参考文献　PPO の原論文</b><span>第2章　2.6</span></div>
<div class="ref-entry"><b>Schulman, J. et al. (2017).</b>　<em>Proximal Policy Optimization Algorithms.</em> arXiv:1707.06347.<a href="https://arxiv.org/abs/1707.06347">https://arxiv.org/abs/1707.06347</a></div>
<p>第2章の選手とコーチが学ぶ１巡を疑似コードで示します。</p>
<pre>data, last_values = collect(actor, critic, steps=24)
adv, targets = estimate(data, last_values)
update_actor(data, data.old_log_probs, adv)
update_critic(data, targets)</pre>

<div class="ref-heading"><b>質問と事例を探す</b><span></span></div>
<div class="ref-entry"><b>Isaac Lab Discussions</b><a href="https://github.com/isaac-sim/IsaacLab/discussions">https://github.com/isaac-sim/IsaacLab/discussions</a></div>
<div class="ref-entry"><b>NVIDIA Developer Forums　Isaac Sim</b><a href="https://forums.developer.nvidia.com/c/omniverse/simulation/69">https://forums.developer.nvidia.com/c/omniverse/simulation/69</a></div>
</div>
