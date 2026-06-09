from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parent / "gifs"
OUT.mkdir(parents=True, exist_ok=True)

EXERCISES = {
    "bench-press.gif": ("杠铃卧推", "press"),
    "push-up.gif": ("俯卧撑", "pushup"),
    "fly.gif": ("哑铃飞鸟", "fly"),
    "shoulder-press.gif": ("哑铃推举", "press"),
    "lateral-raise.gif": ("侧平举", "raise"),
    "face-pull.gif": ("面拉", "pull"),
    "curl.gif": ("哑铃弯举", "curl"),
    "hammer-curl.gif": ("锤式弯举", "curl"),
    "chin-up.gif": ("反手引体", "pullup"),
    "crunch.gif": ("卷腹", "crunch"),
    "plank.gif": ("平板支撑", "plank"),
    "leg-raise.gif": ("悬垂举腿", "legraise"),
    "squat.gif": ("深蹲", "squat"),
    "leg-press.gif": ("腿举", "legpress"),
    "split-squat.gif": ("分腿蹲", "split"),
    "pull-up.gif": ("引体向上", "pullup"),
    "lat-pulldown.gif": ("高位下拉", "pull"),
    "row.gif": ("哑铃划船", "row"),
    "triceps-pushdown.gif": ("绳索下压", "pushdown"),
    "close-grip-press.gif": ("窄距卧推", "press"),
    "dip.gif": ("臂屈伸", "dip"),
    "hip-thrust.gif": ("臀推", "hip"),
    "rdl.gif": ("罗马尼亚硬拉", "hinge"),
    "kettlebell-swing.gif": ("壶铃摆动", "swing"),
    "leg-curl.gif": ("腿弯举", "curlleg"),
    "nordic-curl.gif": ("北欧腿弯举", "nordic"),
}

try:
    FONT = ImageFont.truetype("msyh.ttc", 17)
    SMALL = ImageFont.truetype("msyh.ttc", 12)
except OSError:
    FONT = ImageFont.load_default()
    SMALL = ImageFont.load_default()


def line(draw, pts, fill="#18212b", width=7):
    draw.line(pts, fill=fill, width=width, joint="curve")


def person(draw, cx, cy, phase, kind):
    skin = "#18212b"
    red = "#d7354a"
    green = "#1f8a70"
    orange = "#f0a12b"
    p = phase
    draw.ellipse((cx - 12, cy - 78, cx + 12, cy - 54), fill=skin)

    if kind in {"press", "fly"}:
        draw.rectangle((34, 118, 166, 128), fill="#cfd8df")
        shoulder = (cx, cy - 48)
        hip = (cx, cy - 12)
        bar_y = 70 + p * 24
        line(draw, [shoulder, hip], skin)
        line(draw, [(cx - 48, bar_y), (cx + 48, bar_y)], red, 5)
        arm_w = 45 + p * 18 if kind == "fly" else 36
        line(draw, [shoulder, (cx - arm_w, bar_y)], skin)
        line(draw, [shoulder, (cx + arm_w, bar_y)], skin)
        line(draw, [hip, (cx - 32, cy + 22)], skin)
        line(draw, [hip, (cx + 32, cy + 22)], skin)
    elif kind in {"pushup", "plank"}:
        y = cy + (8 * p if kind == "pushup" else 0)
        draw.ellipse((cx - 70, y - 28, cx - 48, y - 6), fill=skin)
        line(draw, [(cx - 48, y - 16), (cx + 58, y + 4)], skin)
        line(draw, [(cx - 20, y - 12), (cx - 8, y + 35)], red)
        line(draw, [(cx + 42, y + 2), (cx + 76, y + 32)], green)
        draw.line((20, cy + 48, 180, cy + 48), fill="#cfd8df", width=5)
    elif kind in {"raise", "pull", "pullup", "pushdown"}:
        shoulder = (cx, cy - 42)
        hip = (cx, cy + 16)
        arm_y = cy - 34 + (p * 34 if kind in {"pull", "pushdown"} else -p * 42)
        if kind == "pullup":
            arm_y = cy - 100
            draw.line((50, 34, 150, 34), fill=red, width=6)
            cy2 = cy - p * 36
            draw.ellipse((cx - 12, cy2 - 78, cx + 12, cy2 - 54), fill=skin)
            shoulder = (cx, cy2 - 42)
            hip = (cx, cy2 + 16)
        line(draw, [shoulder, hip], skin)
        line(draw, [shoulder, (cx - 42, arm_y)], skin)
        line(draw, [shoulder, (cx + 42, arm_y)], skin)
        line(draw, [hip, (cx - 28, cy + 70)], skin)
        line(draw, [hip, (cx + 28, cy + 70)], skin)
        if kind in {"pull", "pushdown"}:
            draw.line((30, 48, 170, 48), fill="#cfd8df", width=4)
    elif kind in {"curl"}:
        shoulder = (cx, cy - 44)
        hip = (cx, cy + 20)
        hand_y = cy - 6 - p * 44
        line(draw, [shoulder, hip], skin)
        line(draw, [shoulder, (cx - 35, hand_y)], red)
        line(draw, [shoulder, (cx + 35, hand_y)], red)
        line(draw, [hip, (cx - 30, cy + 76)], skin)
        line(draw, [hip, (cx + 30, cy + 76)], skin)
        draw.ellipse((cx - 45, hand_y - 5, cx - 32, hand_y + 8), fill="#344150")
        draw.ellipse((cx + 32, hand_y - 5, cx + 45, hand_y + 8), fill="#344150")
    elif kind in {"crunch", "legraise"}:
        draw.rectangle((28, 138, 172, 146), fill="#cfd8df")
        torso_y = cy - 10 - (p * 28 if kind == "crunch" else 0)
        line(draw, [(cx - 45, torso_y), (cx + 20, cy + 18)], skin)
        draw.ellipse((cx - 62, torso_y - 16, cx - 40, torso_y + 6), fill=skin)
        leg_y = cy + 36 - (p * 56 if kind == "legraise" else 0)
        line(draw, [(cx + 20, cy + 18), (cx + 72, leg_y)], green)
        line(draw, [(cx + 20, cy + 18), (cx + 62, leg_y + 18)], green)
    elif kind in {"squat", "legpress", "split"}:
        drop = p * 38
        shoulder = (cx, cy - 58 + drop)
        hip = (cx, cy + drop)
        line(draw, [shoulder, hip], skin)
        line(draw, [shoulder, (cx - 36, cy - 16 + drop)], skin)
        line(draw, [shoulder, (cx + 36, cy - 16 + drop)], skin)
        if kind == "split":
            line(draw, [hip, (cx - 54, cy + 52), (cx - 82, cy + 94)], orange)
            line(draw, [hip, (cx + 46, cy + 42 + drop), (cx + 76, cy + 94)], orange)
        else:
            line(draw, [hip, (cx - 36, cy + 46 + drop), (cx - 54, cy + 92)], orange)
            line(draw, [hip, (cx + 36, cy + 46 + drop), (cx + 54, cy + 92)], orange)
    elif kind in {"row", "hinge", "hip", "swing"}:
        angle = p * 18
        shoulder = (cx - 8, cy - 44 + angle)
        hip = (cx + 10, cy + 10)
        line(draw, [shoulder, hip], skin)
        line(draw, [shoulder, (cx - 54, cy + 12 + p * 12)], red)
        line(draw, [shoulder, (cx + 42, cy + 8 + p * 26)], red)
        line(draw, [hip, (cx - 22, cy + 86)], orange)
        line(draw, [hip, (cx + 52, cy + 84)], orange)
        draw.ellipse((cx + 34, cy + 18 + p * 26, cx + 58, cy + 42 + p * 26), fill="#344150")
    elif kind in {"dip"}:
        draw.line((58, 72, 58, 174), fill="#cfd8df", width=5)
        draw.line((142, 72, 142, 174), fill="#cfd8df", width=5)
        shoulder = (cx, cy - 44 + p * 30)
        hip = (cx, cy + 14 + p * 30)
        line(draw, [shoulder, hip], skin)
        line(draw, [shoulder, (cx - 42, cy - 4)], red)
        line(draw, [shoulder, (cx + 42, cy - 4)], red)
        line(draw, [hip, (cx - 30, cy + 76)], skin)
        line(draw, [hip, (cx + 30, cy + 76)], skin)
    elif kind in {"curlleg", "nordic"}:
        draw.line((26, 150, 174, 150), fill="#cfd8df", width=5)
        hip = (cx - 30, cy + 8)
        shoulder = (cx - 66, cy - 34)
        line(draw, [shoulder, hip], skin)
        knee = (cx + 12, cy + 48)
        foot_y = cy + 88 - p * 52
        line(draw, [hip, knee, (cx + 66, foot_y)], orange)
        line(draw, [hip, (cx + 6, cy + 54), (cx + 54, foot_y + 6)], orange)
    else:
        line(draw, [(cx, cy - 42), (cx, cy + 16)], skin)


def make_gif(filename, title, kind):
    frames = []
    phases = [0, 0.25, 0.55, 0.85, 1, 0.85, 0.55, 0.25]
    for i, phase in enumerate(phases):
        image = Image.new("RGB", (200, 150), "#f7fafb")
        draw = ImageDraw.Draw(image)
        draw.rounded_rectangle((6, 6, 194, 144), radius=10, outline="#d9e0e7", width=2, fill="#ffffff")
        draw.text((12, 10), title, font=FONT, fill="#15171c")
        draw.text((12, 128), "GIF 动作演示", font=SMALL, fill="#64707d")
        person(draw, 100, 76, phase, kind)
        frames.append(image)
    frames[0].save(
        OUT / filename,
        save_all=True,
        append_images=frames[1:],
        duration=120,
        loop=0,
        optimize=True,
    )


for gif_name, (title, kind) in EXERCISES.items():
    make_gif(gif_name, title, kind)

print(f"generated {len(EXERCISES)} gifs in {OUT}")
