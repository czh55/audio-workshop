#!/usr/bin/env python3
"""生成 / 增量更新 docs/palace.json（3D 记忆宫殿的房间、路线与位点）。

用法:
  python3 scripts/build_palace.py                    # 新播客追加到对应房间的下一个空位点
  python3 scripts/build_palace.py --hooks hooks.json # 合并记忆钩子：{filename: "钩子"} 或 {filename: {"hook": "钩子", "room": "food"}}
  python3 scripts/build_palace.py --check            # 只校验，不写文件

已有位点（slot / hook / links / must_remember / grid）一律保持不动，保证空间记忆稳定。
"""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
PALACE = DOCS / "palace.json"

# 与 docs/timeline.html 中 TOPIC_CATEGORIES 保持一致；顺序决定主归属
TOPIC_CATEGORIES = [
    ("科技·AI", ["AI", "人工智能", "大模型", "科技", "芯片", "TPU", "RAG", "蒸馏", "算法", "编程", "软件", "互联网", "云计算", "模型", "OpenAI", "DeepSeek", "智能体", "机器人", "传感器"]),
    ("汽车·出行", ["汽车", "新能源", "智能驾驶", "电动车", "电池", "OTA", "车贷", "车展", "Model Y", "比亚迪", "小鹏", "特斯拉", "智驾"]),
    ("商业·消费", ["商业", "消费", "品牌", "零售", "营销", "创业", "资本", "投资", "经济", "溢价", "义乌", "增长", "商业模式", "公关", "搞钱", "深圳"]),
    ("摄影·影像", ["摄影", "相机", "影像", "徕卡", "胶片", "镜头", "拍照", "Leica"]),
    ("旅行·户外", ["旅行", "户外", "徒步", "登山", "旅游", "日本生活", "日本文化", "日本", "出行", "环球", "尼泊尔", "冈仁波齐"]),
    ("生活·文化", ["生活", "文化", "文学", "历史", "音乐", "古典音乐", "读书", "电影", "艺术", "审美", "张爱玲", "哲学"]),
    ("成长·职场", ["自我成长", "职场", "心理", "心理学", "成长", "管理", "组织", "沟通", "教育", "学习", "简历", "求职", "毕业", "社会化"]),
    ("健康·运动", ["健康", "运动", "减肥", "营养", "孕期", "医学", "科学", "足球", "世界杯", "体育", "健身", "基因治疗"]),
    ("美食·咖啡", ["咖啡", "美食", "餐饮", "茶", "食品", "意大利菜", "饮食", "餐桌"]),
    ("社会·法律", ["法律", "维权", "婚姻", "家事", "伦理", "罪案", "社会", "医疗", "安全"]),
    ("家居·设计", ["家居", "设计", "IKEA", "宜家", "装修", "空间"]),
]

# 房间定义：id / 归属分类 / 名称 / 主题（决定前端色调与标志物件）
ROOM_DEFS = [
    {"id": "hall", "category": None, "name": "入口大厅 · 专栏", "theme": "hall"},
    {"id": "tech-ai", "category": "科技·AI", "name": "科技·AI 实验室", "theme": "lab"},
    {"id": "auto", "category": "汽车·出行", "name": "汽车·出行 车库", "theme": "garage"},
    {"id": "business", "category": "商业·消费", "name": "商业·消费 交易所", "theme": "market"},
    {"id": "photo", "category": "摄影·影像", "name": "摄影·影像 暗房", "theme": "darkroom"},
    {"id": "travel", "category": "旅行·户外", "name": "旅行·户外 地图室", "theme": "atlas"},
    {"id": "culture", "category": "生活·文化", "name": "生活·文化 书房", "theme": "library"},
    {"id": "growth", "category": "成长·职场", "name": "成长·职场 会议室", "theme": "office"},
    {"id": "health", "category": "健康·运动", "name": "健康·运动 健身房", "theme": "gym"},
    {"id": "food", "category": "美食·咖啡", "name": "美食·咖啡 厨房", "theme": "kitchen"},
    {"id": "society", "category": "社会·法律", "name": "社会·法律 法庭", "theme": "court"},
    {"id": "home", "category": "家居·设计", "name": "家居·设计 样板间", "theme": "studio"},
    {"id": "misc", "category": "其他", "name": "杂物间", "theme": "attic"},
]

WALLS = ["N", "E", "S", "W"]
ROWS = 3
COLS = 6  # 每面墙门洞两侧各 3 格
CAPACITY = len(WALLS) * ROWS * COLS
GRID_COLS = 4  # 蛇形路线：每行 4 间房，行末折返


def all_slots():
    # 先填齐视线高度的第 2 层，再填下层、上层；同层按墙面顺时针
    return [f"{w}-{r}-{c}" for r in (2, 1, 3) for w in WALLS for c in range(1, COLS + 1)]


def infer_room_category(item):
    blob = " ".join([" ".join(item.get("tags") or []), item.get("title") or "", item.get("summary") or "", item.get("author") or ""]).lower()
    for cat, kws in TOPIC_CATEGORIES:
        if any(kw.lower() in blob for kw in kws):
            return cat
    return "其他"


def snake_grid(index):
    row, col = divmod(index, GRID_COLS)
    if row % 2 == 1:
        col = GRID_COLS - 1 - col
    return [col, row]


def slug_of(filename):
    for suffix in ("-播客总结.svg", "-总结.svg", ".svg"):
        if filename.endswith(suffix):
            return filename[: -len(suffix)]
    return filename


def placeholder_hook(title):
    return f"【待补】{title[:18]}"


def hook_text(hooks, filename):
    v = hooks.get(filename)
    return v.get("hook") if isinstance(v, dict) else v


def hook_room(hooks, filename):
    """--hooks 里可写 {"hook": "...", "room": "food"}，仅对首次放置的播客生效。"""
    v = hooks.get(filename)
    if isinstance(v, dict) and v.get("room"):
        if v["room"] not in {d["id"] for d in ROOM_DEFS}:
            sys.exit(f"未知房间 id: {v['room']}（{filename}）")
        return v["room"]
    return None


def load_json(path, default):
    if not path.exists():
        return default
    with path.open(encoding="utf-8") as f:
        return json.load(f)


def new_room(defn, suffix_index=0):
    room = {
        "id": defn["id"] if suffix_index == 0 else f"{defn['id']}-{suffix_index + 1}",
        "category": defn["category"],
        "name": defn["name"] if suffix_index == 0 else f"{defn['name']} {'I' * (suffix_index + 1)}",
        "theme": defn["theme"],
        "grid": None,
        "must_remember": [],
        "loci": [],
    }
    if suffix_index:
        room["parent"] = defn["id"]
    return room


def free_slot(room):
    used = {l["slot"] for l in room["loci"]}
    for s in all_slots():
        if s not in used:
            return s
    return None


def build(palace, index, topics, hooks):
    rooms = palace.setdefault("rooms", [])
    palace.setdefault("links", [])
    palace["version"] = 1
    by_id = {r["id"]: r for r in rooms}

    for defn in ROOM_DEFS:
        if defn["id"] not in by_id:
            room = new_room(defn)
            rooms.append(room)
            by_id[room["id"]] = room

    placed = {l["filename"] for r in rooms for l in r["loci"]}
    added = []

    def place(defn_id, locus):
        candidates = [r for r in rooms if r["id"] == defn_id or r.get("parent") == defn_id]
        for room in candidates:
            slot = free_slot(room)
            if slot:
                room["loci"].append({"slot": slot, **locus})
                return room
        defn = next(d for d in ROOM_DEFS if d["id"] == defn_id)
        room = new_room(defn, len(candidates))
        rooms.append(room)
        by_id[room["id"]] = room
        room["loci"].append({"slot": free_slot(room), **locus})
        return room

    for t in topics:
        cover = t.get("cover") or ""
        if cover and cover not in placed:
            place("hall", {"filename": cover, "kind": "topic", "topic_id": t["id"], "hook": t.get("subtitle") or t["title"]})
            placed.add(cover)
            added.append(cover)

    cat_to_room = {d["category"]: d["id"] for d in ROOM_DEFS if d["category"]}
    # 最早的播客占据最靠前的位点
    for item in sorted(index, key=lambda x: (x.get("date") or "", x["filename"])):
        fn = item["filename"]
        if fn in placed:
            continue
        room_id = hook_room(hooks, fn) or cat_to_room[infer_room_category(item)]
        place(room_id, {"filename": fn, "kind": "podcast", "hook": placeholder_hook(item.get("title") or fn)})
        placed.add(fn)
        added.append(fn)

    # 路线：保留已有顺序，新房间追加到末尾；grid 一旦分配不再改变
    route = palace.get("route") or []
    for r in rooms:
        if r["id"] not in route:
            route.append(r["id"])
    route = [rid for rid in route if rid in by_id]
    palace["route"] = route
    taken = {tuple(r["grid"]) for r in rooms if r.get("grid")}
    for i, rid in enumerate(route):
        room = by_id[rid]
        if room.get("grid"):
            continue
        g = snake_grid(i)
        j = i
        while tuple(g) in taken:
            j += 1
            g = snake_grid(j)
        room["grid"] = g
        taken.add(tuple(g))

    index_fns = {x["filename"] for x in index}
    topic_covers = {t.get("cover") for t in topics}
    for r in rooms:
        for l in r["loci"]:
            text = hook_text(hooks, l["filename"])
            if text:
                l["hook"] = text
            if l.get("kind") == "podcast":
                l["audio"] = (DOCS / "audio" / f"{slug_of(l['filename'])}.mp3").exists()
                l["missing"] = l["filename"] not in index_fns
            else:
                l["missing"] = l["filename"] not in topic_covers
            if not l["missing"]:
                l.pop("missing")

    rooms.sort(key=lambda r: route.index(r["id"]))
    return added


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--hooks", help="JSON 文件：{filename: hook}")
    ap.add_argument("--check", action="store_true", help="只校验不写入")
    args = ap.parse_args()

    index = load_json(DOCS / "index.json", [])
    topics = load_json(DOCS / "topics.json", [])
    palace = load_json(PALACE, {})
    hooks = load_json(Path(args.hooks), {}) if args.hooks else {}

    added = build(palace, index, topics, hooks)

    loci = [l for r in palace["rooms"] for l in r["loci"]]
    missing = [l["filename"] for l in loci if l.get("missing")]
    pending = [l["filename"] for l in loci if l["hook"].startswith("【待补】")]
    print(f"rooms={len(palace['rooms'])} loci={len(loci)} added={len(added)} pending_hooks={len(pending)} missing={len(missing)}")
    for fn in added:
        print("  + " + fn)
    for fn in missing:
        print("  ! 已不在索引中: " + fn)

    if args.check:
        sys.exit(1 if added or missing else 0)
    with PALACE.open("w", encoding="utf-8") as f:
        json.dump(palace, f, ensure_ascii=False, indent=1)
        f.write("\n")


if __name__ == "__main__":
    main()
