"""第２章の架空の３試行を採点する。シミュレータは使わない。"""

import argparse

RUNS = {"A": (2, 30), "B": (1, 3), "C": (0, 0)}


def scores(weight):
    return {k: 10 * d - weight * a for k, (d, a) in RUNS.items()}


def measure(n, steps, elapsed, dt=0.005, repeat=4):
    """計測済みの実時間（秒）からRTFと全環境の毎秒のサンプル数を返す。"""
    if min(n, steps, elapsed, dt, repeat) <= 0:
        raise ValueError("すべての引数に正の値を指定してください")
    return steps * dt * repeat / elapsed, n * steps / elapsed


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("weights", type=float, nargs="*", default=[0, 1, 4])
    for weight in parser.parse_args().weights:
        points = scores(weight)
        best = [k for k, v in points.items() if v == max(points.values())]
        print(f"w={weight:g}  {points}  最高点 {'・'.join(best)}")
