#!/usr/bin/env python3
"""生成 / 增量更新 docs/palace.json（3D 记忆宫殿的房间、路线与位点）。

用法:
  python3 scripts/build_palace.py                    # 新播客追加到对应房间的下一个空位点
  python3 scripts/build_palace.py --hooks hooks.json # 合并记忆钩子：{filename: "钩子"} 或 {filename: {"hook": "钩子", "room": "food"}}
  python3 scripts/build_palace.py --check            # 只校验，不写文件

  # 新类别：开新房间，并把杂物间里命中关键词的条目搬进去
  python3 scripts/build_palace.py --new-room acg --name "动漫·ACG 放映厅" --theme cinema --keywords 动漫,漫画,海贼王
  python3 scripts/build_palace.py --rehome-misc      # 改过房间关键词后，把杂物间里能归类的条目搬走
  python3 scripts/build_palace.py --move "xxx-总结.svg=food"  # 手动纠正单条的房间

宫殿规则：房间关键词以 palace.json 中 rooms[].keywords 为准（timeline.html 也读这一份）。
已有位点（slot / no / hook / links / must_remember / grid）保持不动；只有杂物间是暂存区，
条目可以搬出去；--move 是显式的人工纠正。
"""
import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
PALACE = DOCS / "palace.json"

# 仅在 palace.json 缺少对应房间时用于初始化；之后以 palace.json 为准
BOOTSTRAP_ROOMS = [
    {"id": "hall", "category": None, "name": "入口大厅 · 专栏", "theme": "hall", "keywords": []},
    {"id": "tech-ai", "category": "科技·AI", "name": "科技·AI 实验室", "theme": "lab", "keywords": ["AI", "人工智能", "大模型", "科技", "芯片", "TPU", "RAG", "蒸馏", "算法", "编程", "软件", "互联网", "云计算", "模型", "OpenAI", "DeepSeek", "智能体", "机器人", "传感器"]},
    {"id": "auto", "category": "汽车·出行", "name": "汽车·出行 车库", "theme": "garage", "keywords": ["汽车", "新能源", "智能驾驶", "电动车", "电池", "OTA", "车贷", "车展", "Model Y", "比亚迪", "小鹏", "特斯拉", "智驾"]},
    {"id": "business", "category": "商业·消费", "name": "商业·消费 交易所", "theme": "market", "keywords": ["商业", "消费", "品牌", "零售", "营销", "创业", "资本", "投资", "经济", "溢价", "义乌", "增长", "商业模式", "公关", "搞钱", "深圳"]},
    {"id": "photo", "category": "摄影·影像", "name": "摄影·影像 暗房", "theme": "darkroom", "keywords": ["摄影", "相机", "影像", "徕卡", "胶片", "镜头", "拍照", "Leica"]},
    {"id": "travel", "category": "旅行·户外", "name": "旅行·户外 地图室", "theme": "atlas", "keywords": ["旅行", "户外", "徒步", "登山", "旅游", "日本生活", "日本文化", "日本", "出行", "环球", "尼泊尔", "冈仁波齐"]},
    {"id": "culture", "category": "生活·文化", "name": "生活·文化 书房", "theme": "library", "keywords": ["生活", "文化", "文学", "历史", "音乐", "古典音乐", "读书", "电影", "艺术", "审美", "张爱玲", "哲学"]},
    {"id": "growth", "category": "成长·职场", "name": "成长·职场 会议室", "theme": "office", "keywords": ["自我成长", "职场", "心理", "心理学", "成长", "管理", "组织", "沟通", "教育", "学习", "简历", "求职", "毕业", "社会化"]},
    {"id": "health", "category": "健康·运动", "name": "健康·运动 健身房", "theme": "gym", "keywords": ["健康", "运动", "减肥", "营养", "孕期", "医学", "科学", "足球", "世界杯", "体育", "健身", "基因治疗"]},
    {"id": "food", "category": "美食·咖啡", "name": "美食·咖啡 厨房", "theme": "kitchen", "keywords": ["咖啡", "美食", "餐饮", "茶", "食品", "意大利菜", "饮食", "餐桌"]},
    {"id": "society", "category": "社会·法律", "name": "社会·法律 法庭", "theme": "court", "keywords": ["法律", "维权", "婚姻", "家事", "伦理", "罪案", "社会", "医疗", "安全"]},
    {"id": "home", "category": "家居·设计", "name": "家居·设计 样板间", "theme": "studio", "keywords": ["家居", "设计", "IKEA", "宜家", "装修", "空间"]},
    {"id": "misc", "category": "其他", "name": "杂物间", "theme": "attic", "keywords": []},
]
MISC = "misc"
HALL = "hall"

WALLS = ["N", "E", "S", "W"]
ROWS = 3
COLS = 6  # 每面墙门洞两侧各 3 格
CAPACITY = len(WALLS) * ROWS * COLS
GRID_COLS = 4  # 蛇形路线：每行 4 间房，行末折返
SUGGEST_MIN = 3  # 杂物间里同一标签出现这么多次，就提示开新房间


def all_slots():
    # 先填齐视线高度的第 2 层，再填下层、上层；同层按墙面顺时针
    return [f"{w}-{r}-{c}" for r in (2, 1, 3) for w in WALLS for c in range(1, COLS + 1)]


SLOT_RANK = {s: i for i, s in enumerate(all_slots())}


def roman(n):
    return {2: "II", 3: "III", 4: "IV", 5: "V", 6: "VI", 7: "VII", 8: "VIII", 9: "IX"}.get(n, str(n))


def item_blob(item):
    return " ".join([" ".join(item.get("tags") or []), item.get("title") or "", item.get("summary") or "", item.get("author") or ""]).lower()


def slug_of(filename):
    for suffix in ("-播客总结.svg", "-总结.svg", ".svg"):
        if filename.endswith(suffix):
            return filename[: -len(suffix)]
    return filename


def placeholder_hook(title):
    return f"【待补】{title[:18]}"


def load_json(path, default):
    if not path.exists():
        return default
    with path.open(encoding="utf-8") as f:
        return json.load(f)


def hook_entry(hooks, filename):
    v = hooks.get(filename)
    if isinstance(v, dict):
        return v.get("hook"), v.get("room")
    return v, None


class Palace:
    def __init__(self, data):
        self.data = data
        data["version"] = 1
        self.rooms = data.setdefault("rooms", [])
        data.setdefault("links", [])
        self.route = data.setdefault("route", [])
        self.log = []
        for defn in BOOTSTRAP_ROOMS:
            room = self.room(defn["id"])
            if room is None:
                self.add_room(dict(defn), after=None)
            elif "keywords" not in room:
                room["keywords"] = list(defn["keywords"])

    # ---------- 房间 ----------

    def room(self, rid):
        return next((r for r in self.rooms if r["id"] == rid), None)

    def family(self, rid):
        return [r for r in self.rooms if r["id"] == rid or r.get("parent") == rid]

    def classify_rooms(self):
        """参与关键词归类的主房间，按路线顺序（顺序即优先级）。"""
        return [self.room(rid) for rid in self.route
                if self.room(rid) and not self.room(rid).get("parent")
                and rid not in (HALL, MISC) and self.room(rid).get("keywords")]

    def infer_room(self, item, only=None):
        blob = item_blob(item)
        for room in self.classify_rooms():
            if only and room["id"] != only:
                continue
            if any(kw.lower() in blob for kw in room["keywords"]):
                return room["id"]
        return None

    def taken(self):
        return {tuple(r["grid"]) for r in self.rooms if r.get("grid")}

    def free_neighbor(self, grid, prefer=None):
        taken = self.taken()
        if prefer and tuple(prefer) not in taken and abs(prefer[0] - grid[0]) + abs(prefer[1] - grid[1]) == 1:
            return list(prefer)
        for dx, dz in ((1, 0), (0, 1), (-1, 0), (0, -1)):
            g = (grid[0] + dx, grid[1] + dz)
            if g not in taken:
                return list(g)
        return None

    def chain(self):
        """主路线：去掉贴在母房间旁边的隔间（它们由母房间直接开门连通）。"""
        out = []
        for rid in self.route:
            r = self.room(rid)
            p = self.room(r.get("parent")) if r and r.get("parent") else None
            if p and p.get("grid") and r.get("grid") and abs(p["grid"][0] - r["grid"][0]) + abs(p["grid"][1] - r["grid"][1]) == 1:
                continue
            out.append(rid)
        return out

    def add_room(self, room, after):
        """after=None：接到主路线末尾，网格紧挨上一间；after=母房间 id：作为隔间贴在母房间旁边。"""
        room.setdefault("must_remember", [])
        room.setdefault("loci", [])
        room.setdefault("keywords", [])
        grid = None
        if after:
            parent = self.room(after)
            grid = self.free_neighbor(parent["grid"]) if parent.get("grid") else None
            fam = [r["id"] for r in self.family(after)]
            pos = max(self.route.index(f) for f in fam if f in self.route) + 1
        if grid is None:
            chain = self.chain()
            last = self.room(chain[-1]) if chain else None
            snake = snake_grid(len(chain))
            grid = self.free_neighbor(last["grid"], prefer=snake) if last else [0, 0]
            if grid is None:
                grid = self.nearest_free(last["grid"])
                self.log.append(f"  ! {room['name']} 找不到与上一间相邻的空位，放在 {grid}，只能用路线条传送")
            pos = len(self.route)
        room["grid"] = grid
        self.rooms.append(room)
        self.route.insert(pos, room["id"])
        self.log.append(f"  + 新房间 {room['name']}（{room['id']}）grid={grid}")
        return room

    def nearest_free(self, grid):
        taken = self.taken()
        for d in range(2, 20):
            for dx in range(-d, d + 1):
                for dz in range(-d, d + 1):
                    g = (grid[0] + dx, grid[1] + dz)
                    if abs(dx) + abs(dz) == d and g not in taken:
                        return list(g)
        raise RuntimeError("宫殿网格已满")

    # ---------- 位点 ----------

    def placed(self):
        return {l["filename"]: r for r in self.rooms for l in r["loci"]}

    def next_no(self):
        return max((l.get("no", 0) for r in self.rooms for l in r["loci"]), default=0) + 1

    def place(self, base_id, locus):
        for room in self.family(base_id):
            slot = free_slot(room)
            if slot:
                room["loci"].append({"slot": slot, **locus})
                return room
        base = self.room(base_id)
        n = len(self.family(base_id)) + 1
        room = self.add_room({
            "id": f"{base_id}-{n}", "category": base.get("category"), "name": f"{base['name']} {roman(n)}",
            "theme": base["theme"], "parent": base_id,
        }, after=base_id)
        room["loci"].append({"slot": free_slot(room), **locus})
        return room

    def move(self, filename, target_id, reason):
        src = self.placed().get(filename)
        if src is None:
            sys.exit(f"位点不存在：{filename}")
        if self.room(target_id) is None:
            sys.exit(f"未知房间 id：{target_id}")
        if src["id"] == target_id or src.get("parent") == target_id:
            return
        locus = next(l for l in src["loci"] if l["filename"] == filename)
        src["loci"].remove(locus)
        locus.pop("slot")
        dst = self.place(target_id, locus)
        self.log.append(f"  → {filename}：{src['name']} → {dst['name']}（{reason}）")

    def rehome_misc(self, only=None, items=None):
        for room in self.family(MISC):
            for l in list(room["loci"]):
                item = items.get(l["filename"])
                if l.get("kind") != "podcast" or not item:
                    continue
                target = self.infer_room(item, only=only)
                if target:
                    self.move(l["filename"], target, "杂物间搬家")

    # ---------- 收尾 ----------

    def assign_grids(self):
        for rid in self.route:
            r = self.room(rid)
            if not r.get("grid"):
                chain = self.chain()
                idx = chain.index(rid) if rid in chain else len(chain)
                r["grid"] = snake_grid(idx)

    def assign_numbers(self):
        """位点编号永久不变：已有编号保留，新位点按路线顺序接在最大编号之后。"""
        n = self.next_no()
        for rid in self.route:
            r = self.room(rid)
            for l in sorted(r["loci"], key=lambda l: SLOT_RANK[l["slot"]]):
                if "no" not in l:
                    l["no"] = n
                    n += 1

    def sort(self):
        self.route[:] = [rid for rid in self.route if self.room(rid)]
        self.rooms.sort(key=lambda r: self.route.index(r["id"]))


def free_slot(room):
    used = {l["slot"] for l in room["loci"]}
    return next((s for s in all_slots() if s not in used), None)


def snake_grid(index):
    row, col = divmod(index, GRID_COLS)
    if row % 2 == 1:
        col = GRID_COLS - 1 - col
    return [col, row]


def misc_suggestions(p, items):
    """杂物间里反复出现的标签 → 建议开的新房间。"""
    by_tag = defaultdict(list)
    for room in p.family(MISC):
        for l in room["loci"]:
            for tag in (items.get(l["filename"]) or {}).get("tags") or []:
                by_tag[tag].append(items[l["filename"]]["title"])
    return sorted(((t, ts) for t, ts in by_tag.items() if len(ts) >= SUGGEST_MIN), key=lambda x: -len(x[1]))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--hooks", help="JSON 文件：{filename: hook} 或 {filename: {hook, room}}")
    ap.add_argument("--check", action="store_true", help="只校验不写入")
    ap.add_argument("--new-room", metavar="ID", help="新开房间的 id（小写英文，如 acg）")
    ap.add_argument("--name", help="新房间名称，如「动漫·ACG 放映厅」")
    ap.add_argument("--theme", help="新房间主题（决定色调与标志物件；未知主题会自动配色）")
    ap.add_argument("--keywords", help="新房间关键词，逗号分隔")
    ap.add_argument("--category", help="新房间在时间轴页的分类名，默认取名称第一段")
    ap.add_argument("--rehome-misc", action="store_true", help="把杂物间里命中任一房间关键词的条目搬走")
    ap.add_argument("--move", action="append", default=[], metavar="FILE=ROOM", help="手动把位点搬到指定房间，可重复")
    args = ap.parse_args()

    index = load_json(DOCS / "index.json", [])
    topics = load_json(DOCS / "topics.json", [])
    hooks = load_json(Path(args.hooks), {}) if args.hooks else {}
    items = {x["filename"]: x for x in index}
    p = Palace(load_json(PALACE, {}))

    if args.new_room:
        if p.room(args.new_room):
            sys.exit(f"房间已存在：{args.new_room}")
        if not (args.name and args.keywords):
            sys.exit("--new-room 需要同时提供 --name 和 --keywords")
        p.add_room({
            "id": args.new_room, "category": args.category or args.name.split()[0], "name": args.name,
            "theme": args.theme or args.new_room,
            "keywords": [k.strip() for k in args.keywords.split(",") if k.strip()],
        }, after=None)
        p.rehome_misc(only=args.new_room, items=items)
    if args.rehome_misc:
        p.rehome_misc(items=items)
    for spec in args.move:
        fn, _, rid = spec.rpartition("=")
        p.move(fn, rid, "手动纠正")

    placed = p.placed()
    added = []
    for t in topics:
        cover = t.get("cover") or ""
        if cover and cover not in placed:
            p.place(HALL, {"filename": cover, "kind": "topic", "topic_id": t["id"], "hook": t.get("subtitle") or t["title"]})
            added.append(cover)
    # 最早的播客占据最靠前的位点
    for item in sorted(index, key=lambda x: (x.get("date") or "", x["filename"])):
        fn = item["filename"]
        if fn in placed:
            continue
        _, room_hint = hook_entry(hooks, fn)
        if room_hint and p.room(room_hint) is None:
            sys.exit(f"未知房间 id：{room_hint}（{fn}）")
        room = p.place(room_hint or p.infer_room(item) or MISC, {"filename": fn, "kind": "podcast", "hook": placeholder_hook(item.get("title") or fn)})
        added.append(fn)
        if room["id"] == MISC or room.get("parent") == MISC:
            p.log.append(f"  ? 进了杂物间：{item.get('title')}")

    p.assign_grids()
    p.assign_numbers()
    topic_covers = {t.get("cover") for t in topics}
    for r in p.rooms:
        for l in r["loci"]:
            text, _ = hook_entry(hooks, l["filename"])
            if text:
                l["hook"] = text
            if l.get("kind") == "podcast":
                l["audio"] = (DOCS / "audio" / f"{slug_of(l['filename'])}.mp3").exists()
                missing = l["filename"] not in items
            else:
                missing = l["filename"] not in topic_covers
            if missing:
                l["missing"] = True
            else:
                l.pop("missing", None)
    p.sort()

    loci = [l for r in p.rooms for l in r["loci"]]
    missing = [l["filename"] for l in loci if l.get("missing")]
    pending = [l["filename"] for l in loci if l["hook"].startswith("【待补】")]
    misc_n = sum(len(r["loci"]) for r in p.family(MISC))
    print(f"rooms={len(p.rooms)} loci={len(loci)} added={len(added)} pending_hooks={len(pending)} missing={len(missing)} misc={misc_n}")
    for fn in added:
        print("  + " + fn)
    for line in p.log:
        print(line)
    for fn in missing:
        print("  ! 已不在索引中: " + fn)
    for tag, titles in misc_suggestions(p, items):
        print(f"  * 建议新开房间：杂物间里有 {len(titles)} 条带「{tag}」标签 → " + " / ".join(t[:16] for t in titles[:4]))

    if args.check:
        sys.exit(1 if added or missing else 0)
    with PALACE.open("w", encoding="utf-8") as f:
        json.dump(p.data, f, ensure_ascii=False, indent=1)
        f.write("\n")


if __name__ == "__main__":
    main()
