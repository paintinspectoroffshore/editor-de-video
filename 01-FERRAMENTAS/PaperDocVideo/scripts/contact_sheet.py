"""Contact sheet of a render: 12 frames in a 6x2 grid, for storyboards and review.

    python3 scripts/contact_sheet.py video.mp4 sheet.jpg [count=12]
"""
import subprocess, sys, tempfile, os
v, out = sys.argv[1], sys.argv[2]; n = int(sys.argv[3]) if len(sys.argv) > 3 else 12
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', v], capture_output=True, text=True).stdout)
tmp = tempfile.mkdtemp()
for i in range(n):
    t = dur * (i + 0.5) / n
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{t:.2f}', '-i', v, '-frames:v', '1', '-vf', 'scale=270:-1', os.path.join(tmp, f'{i:02d}.jpg')], check=True)
cols = min(6, n); rows = (n + cols - 1) // cols
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', os.path.join(tmp, '%02d.jpg'), '-vf', f'tile={cols}x{rows}:padding=8:color=white', '-frames:v', '1', out], check=True)
print(out)
