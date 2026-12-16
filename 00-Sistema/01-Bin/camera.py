"""CAMERA: acha a câmera 3D de um quadro da referência em segundos, a partir de 4+ pontos conhecidos (sem tentativa e erro).
Uso: python 00-Sistema/01-Bin/camera.py pontos.json
pontos.json: {"largura":1080,"altura":1920,"fov":[38,44],"quadros":{"86.17":{"chute":[8,5,11,-0.7,-0.1],"pontos":[[x_px,y_px, X,Y,Z], ...]}}}
Saída por quadro: posição, guinada, inclinação, fov (prontos para M.mira do Cartum3D) e o erro em px de cada ponto."""
import json, sys
import numpy as np
from scipy.optimize import least_squares
def proj(v, P, w, h):
    x, y, z, g, i, f = v; F = np.array([np.sin(g)*np.cos(i), np.sin(i), -np.cos(g)*np.cos(i)]); R = np.array([np.cos(g), 0, np.sin(g)]); U = np.cross(R, F); d = P - [x, y, z]; q = np.maximum(d @ F, .1); k = h / 2 / np.tan(np.radians(f) / 2)
    return np.stack([w / 2 + d @ R / q * k, h / 2 - d @ U / q * k], 1)
if __name__ == "__main__":
    if len(sys.argv) < 2: sys.exit(__doc__)
    J = json.load(open(sys.argv[1], encoding="utf-8")); w, h, (a, b) = J.get("largura", 1080), J.get("altura", 1920), J.get("fov", [25, 60])
    for nome, q in J["quadros"].items():
        M = np.array(q["pontos"], float); u, P = M[:, :2], M[:, 2:]; v0 = np.array([*q["chute"], (a + b) / 2], float)
        s = least_squares(lambda v: (proj(v, P, w, h) - u).ravel(), v0, loss="soft_l1", f_scale=6, bounds=([-np.inf]*5 + [a], [np.inf]*5 + [b]), x_scale=[1, 1, 1, .1, .1, 5]); e = np.hypot(*(proj(s.x, P, w, h) - u).T)
        print(f"{nome}: cam: [[{', '.join(f'{x:.3f}' for x in s.x[:3])}], {s.x[3]:.3f}, {s.x[4]:.3f}, {s.x[5]:.1f}]  erro px {np.round(e).astype(int).tolist()}")
