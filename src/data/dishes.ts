export type DishType = "荤菜" | "素菜" | "汤品";

export type Dish = {
  id: number;
  name: string;
  region: string;
  type: DishType;
  calories: number; // 单份估算（kcal）
};

type DishBase = Omit<Dish, "calories">;

function hash01(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967296;
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function estimateCalories(d: DishBase): number {
  const name = d.name;
  let base = d.type === "汤品" ? 160 : d.type === "素菜" ? 260 : 420;

  const heavyPlus: Array<[string, number]> = [
    ["油炸", 260],
    ["炸", 220],
    ["火锅", 240],
    ["牛油", 260],
    ["麻辣", 120],
    ["香锅", 180],
    ["干锅", 160],
    ["红烧", 160],
    ["糖醋", 170],
    ["蜜汁", 140],
    ["咖喱", 140],
    ["烤", 120],
    ["炒饭", 180],
    ["锅包肉", 220],
    ["东坡肉", 260],
    ["烤鸭", 240],
    ["烧鹅", 240],
    ["叉烧", 220],
    ["脆皮", 180],
    ["咕咾肉", 200],
    ["照烧", 180],
    ["甜", 120],
  ];
  const lightMinus: Array<[string, number]> = [
    ["清蒸", 110],
    ["白灼", 90],
    ["清炖", 80],
    ["凉拌", 90],
    ["清炒", 40],
    ["清淡", 70],
    ["沙拉", 130],
    ["低脂", 110],
    ["清爽", 60],
    ["清润", 60],
  ];

  for (const [k, v] of heavyPlus) if (name.includes(k)) base += v;
  for (const [k, v] of lightMinus) if (name.includes(k)) base -= v;

  // 蛋白质倾向（不一定更低，但给一个合理区间）
  if (name.includes("鸡胸")) base -= 80;
  if (name.includes("鱼") || name.includes("虾")) base -= 30;

  // 根据菜系/名称做轻微随机，保证同类菜不完全同值（仍可重复生成一致数值）
  base += Math.round((hash01(`${d.region}-${d.name}-${d.type}`) - 0.5) * 90);

  const [min, max] =
    d.type === "汤品" ? [60, 360] : d.type === "素菜" ? [120, 520] : [220, 980];
  const rounded = Math.round(clamp(base, min, max) / 10) * 10;
  return rounded;
}

function withCalories(arr: DishBase[]): Dish[] {
  return arr.map((d) => ({ ...d, calories: estimateCalories(d) }));
}

// 内置菜品库（≥200），覆盖多菜系；可按 name 关键字做偏好筛选
const DISHES_BASE: DishBase[] = [
  { id: 1, name: "宫保鸡丁", region: "川菜", type: "荤菜" },
  { id: 2, name: "鱼香肉丝", region: "川菜", type: "荤菜" },
  { id: 3, name: "回锅肉", region: "川菜", type: "荤菜" },
  { id: 4, name: "水煮牛肉", region: "川菜", type: "荤菜" },
  { id: 5, name: "水煮鱼", region: "川菜", type: "荤菜" },
  { id: 6, name: "麻婆豆腐", region: "川菜", type: "素菜" },
  { id: 7, name: "夫妻肺片", region: "川菜", type: "荤菜" },
  { id: 8, name: "口水鸡", region: "川菜", type: "荤菜" },
  { id: 9, name: "酸菜鱼", region: "川菜", type: "荤菜" },
  { id: 10, name: "辣子鸡", region: "川菜", type: "荤菜" },
  { id: 11, name: "干锅花菜", region: "川菜", type: "素菜" },
  { id: 12, name: "干锅肥肠", region: "川菜", type: "荤菜" },
  { id: 13, name: "蒜泥白肉", region: "川菜", type: "荤菜" },
  { id: 14, name: "粉蒸肉", region: "川菜", type: "荤菜" },
  { id: 15, name: "豆花牛肉", region: "川菜", type: "荤菜" },
  { id: 16, name: "泡椒凤爪", region: "川菜", type: "荤菜" },
  { id: 17, name: "泡椒牛蛙", region: "川菜", type: "荤菜" },
  { id: 18, name: "清炒豆苗", region: "川菜", type: "素菜" },
  { id: 19, name: "凉拌黄瓜", region: "川菜", type: "素菜" },
  { id: 20, name: "酸辣土豆丝", region: "川菜", type: "素菜" },

  { id: 21, name: "白切鸡", region: "粤菜", type: "荤菜" },
  { id: 22, name: "豉油鸡", region: "粤菜", type: "荤菜" },
  { id: 23, name: "烧鹅", region: "粤菜", type: "荤菜" },
  { id: 24, name: "叉烧", region: "粤菜", type: "荤菜" },
  { id: 25, name: "脆皮烧肉", region: "粤菜", type: "荤菜" },
  { id: 26, name: "白灼虾", region: "粤菜", type: "荤菜" },
  { id: 27, name: "清蒸鲈鱼", region: "粤菜", type: "荤菜" },
  { id: 28, name: "豉汁蒸排骨", region: "粤菜", type: "荤菜" },
  { id: 29, name: "蒜蓉蒸扇贝", region: "粤菜", type: "荤菜" },
  { id: 30, name: "上汤娃娃菜", region: "粤菜", type: "汤品" },
  { id: 31, name: "老火靓汤·玉米排骨汤", region: "粤菜", type: "汤品" },
  { id: 32, name: "老火靓汤·冬瓜薏米汤", region: "粤菜", type: "汤品" },
  { id: 33, name: "老火靓汤·胡萝卜牛腩汤", region: "粤菜", type: "汤品" },
  { id: 34, name: "蚝油生菜", region: "粤菜", type: "素菜" },
  { id: 35, name: "清炒芥兰", region: "粤菜", type: "素菜" },
  { id: 36, name: "蒸水蛋", region: "粤菜", type: "汤品" },
  { id: 37, name: "咸鱼茄子煲", region: "粤菜", type: "荤菜" },
  { id: 38, name: "啫啫鸡", region: "粤菜", type: "荤菜" },
  { id: 39, name: "干炒牛河", region: "粤菜", type: "荤菜" },
  { id: 40, name: "蜜汁叉烧", region: "粤菜", type: "荤菜" },

  { id: 41, name: "葱烧海参", region: "鲁菜", type: "荤菜" },
  { id: 42, name: "糖醋鲤鱼", region: "鲁菜", type: "荤菜" },
  { id: 43, name: "九转大肠", region: "鲁菜", type: "荤菜" },
  { id: 44, name: "锅塌豆腐", region: "鲁菜", type: "素菜" },
  { id: 45, name: "油爆双脆", region: "鲁菜", type: "荤菜" },
  { id: 46, name: "四喜丸子", region: "鲁菜", type: "荤菜" },
  { id: 47, name: "德州扒鸡", region: "鲁菜", type: "荤菜" },
  { id: 48, name: "清汤燕菜（仿）", region: "鲁菜", type: "汤品" },
  { id: 49, name: "白菜炖豆腐", region: "鲁菜", type: "素菜" },
  { id: 50, name: "海带排骨汤", region: "鲁菜", type: "汤品" },

  { id: 51, name: "松鼠桂鱼", region: "苏菜", type: "荤菜" },
  { id: 52, name: "响油鳝糊", region: "苏菜", type: "荤菜" },
  { id: 53, name: "清炖狮子头", region: "苏菜", type: "汤品" },
  { id: 54, name: "盐水鸭", region: "苏菜", type: "荤菜" },
  { id: 55, name: "大煮干丝", region: "淮扬菜", type: "素菜" },
  { id: 56, name: "文思豆腐羹", region: "淮扬菜", type: "汤品" },
  { id: 57, name: "扬州炒饭", region: "淮扬菜", type: "荤菜" },
  { id: 58, name: "清蒸蟹粉狮子头", region: "淮扬菜", type: "荤菜" },
  { id: 59, name: "清炒河虾仁", region: "江浙菜", type: "荤菜" },
  { id: 60, name: "清蒸大闸蟹", region: "江浙菜", type: "荤菜" },

  { id: 61, name: "西湖醋鱼", region: "浙菜", type: "荤菜" },
  { id: 62, name: "龙井虾仁", region: "浙菜", type: "荤菜" },
  { id: 63, name: "东坡肉", region: "浙菜", type: "荤菜" },
  { id: 64, name: "宋嫂鱼羹", region: "浙菜", type: "汤品" },
  { id: 65, name: "杭椒牛柳", region: "浙菜", type: "荤菜" },
  { id: 66, name: "清炒时蔬（江南）", region: "浙菜", type: "素菜" },
  { id: 67, name: "雪菜冬笋", region: "浙菜", type: "素菜" },
  { id: 68, name: "梅干菜扣肉", region: "浙菜", type: "荤菜" },
  { id: 69, name: "红烧带鱼", region: "浙菜", type: "荤菜" },
  { id: 70, name: "清炖鸡汤（江浙）", region: "江浙菜", type: "汤品" },

  { id: 71, name: "佛跳墙（简版）", region: "闽菜", type: "汤品" },
  { id: 72, name: "荔枝肉", region: "闽菜", type: "荤菜" },
  { id: 73, name: "沙茶牛肉", region: "闽菜", type: "荤菜" },
  { id: 74, name: "海蛎煎", region: "闽菜", type: "荤菜" },
  { id: 75, name: "姜母鸭", region: "闽菜", type: "荤菜" },
  { id: 76, name: "清汤面线糊", region: "闽菜", type: "汤品" },
  { id: 77, name: "紫菜蛋花汤", region: "闽菜", type: "汤品" },
  { id: 78, name: "清蒸黄鱼", region: "闽菜", type: "荤菜" },
  { id: 79, name: "凉拌海蜇", region: "闽菜", type: "荤菜" },
  { id: 80, name: "花生猪脚汤", region: "闽菜", type: "汤品" },

  { id: 81, name: "剁椒鱼头", region: "湘菜", type: "荤菜" },
  { id: 82, name: "辣椒炒肉", region: "湘菜", type: "荤菜" },
  { id: 83, name: "湘西外婆菜", region: "湘菜", type: "素菜" },
  { id: 84, name: "腊味合蒸", region: "湘菜", type: "荤菜" },
  { id: 85, name: "口味虾", region: "湘菜", type: "荤菜" },
  { id: 86, name: "小炒黄牛肉", region: "湘菜", type: "荤菜" },
  { id: 87, name: "酸辣鸡杂", region: "湘菜", type: "荤菜" },
  { id: 88, name: "冬瓜排骨汤（湘）", region: "湘菜", type: "汤品" },
  { id: 89, name: "清炒空心菜", region: "湘菜", type: "素菜" },
  { id: 90, name: "萝卜排骨汤（湘）", region: "湘菜", type: "汤品" },

  { id: 91, name: "臭鳜鱼", region: "徽菜", type: "荤菜" },
  { id: 92, name: "毛豆腐", region: "徽菜", type: "素菜" },
  { id: 93, name: "符离集烧鸡（仿）", region: "徽菜", type: "荤菜" },
  { id: 94, name: "黄山炖鸽", region: "徽菜", type: "汤品" },
  { id: 95, name: "徽州一品锅（简）", region: "徽菜", type: "荤菜" },
  { id: 96, name: "清炖牛尾汤", region: "徽菜", type: "汤品" },
  { id: 97, name: "清炒竹笋", region: "徽菜", type: "素菜" },
  { id: 98, name: "红烧划水", region: "徽菜", type: "荤菜" },
  { id: 99, name: "石耳炖鸡（简）", region: "徽菜", type: "汤品" },
  { id: 100, name: "腌笃鲜（简版）", region: "江浙菜", type: "汤品" },

  { id: 101, name: "北京烤鸭", region: "京菜", type: "荤菜" },
  { id: 102, name: "炸酱面（配菜）", region: "京菜", type: "荤菜" },
  { id: 103, name: "爆肚", region: "京菜", type: "荤菜" },
  { id: 104, name: "涮羊肉（清汤）", region: "京菜", type: "荤菜" },
  { id: 105, name: "酸辣汤", region: "京菜", type: "汤品" },
  { id: 106, name: "地三鲜", region: "东北菜", type: "素菜" },
  { id: 107, name: "锅包肉", region: "东北菜", type: "荤菜" },
  { id: 108, name: "小鸡炖蘑菇", region: "东北菜", type: "汤品" },
  { id: 109, name: "猪肉炖粉条", region: "东北菜", type: "荤菜" },
  { id: 110, name: "酸菜白肉锅", region: "东北菜", type: "荤菜" },

  { id: 111, name: "羊肉泡馍（汤）", region: "西北", type: "汤品" },
  { id: 112, name: "葫芦头泡馍（汤）", region: "西北", type: "汤品" },
  { id: 113, name: "手抓羊肉", region: "西北", type: "荤菜" },
  { id: 114, name: "孜然羊肉", region: "西北", type: "荤菜" },
  { id: 115, name: "大盘鸡", region: "新疆", type: "荤菜" },
  { id: 116, name: "椒麻鸡（清爽版）", region: "新疆", type: "荤菜" },
  { id: 117, name: "抓饭（羊肉）", region: "新疆", type: "荤菜" },
  { id: 118, name: "烤羊肉串", region: "新疆", type: "荤菜" },
  { id: 119, name: "番茄牛腩汤", region: "西北", type: "汤品" },
  { id: 120, name: "清炖羊肉汤", region: "西北", type: "汤品" },

  { id: 121, name: "过桥米线（汤）", region: "云南", type: "汤品" },
  { id: 122, name: "汽锅鸡（简）", region: "云南", type: "汤品" },
  { id: 123, name: "宣威火腿炒荷兰豆", region: "云南", type: "荤菜" },
  { id: 124, name: "凉拌木耳", region: "云南", type: "素菜" },
  { id: 125, name: "酸汤鱼", region: "贵州", type: "汤品" },
  { id: 126, name: "折耳根拌黄瓜", region: "贵州", type: "素菜" },
  { id: 127, name: "宫廷牛肉粉（汤）", region: "贵州", type: "汤品" },
  { id: 128, name: "辣子鸡（黔味）", region: "贵州", type: "荤菜" },
  { id: 129, name: "酸汤肥牛", region: "贵州", type: "汤品" },
  { id: 130, name: "清炒西兰花", region: "家常", type: "素菜" },

  { id: 131, name: "番茄炒蛋", region: "家常", type: "素菜" },
  { id: 132, name: "青椒肉丝", region: "家常", type: "荤菜" },
  { id: 133, name: "红烧肉", region: "家常", type: "荤菜" },
  { id: 134, name: "糖醋里脊", region: "家常", type: "荤菜" },
  { id: 135, name: "可乐鸡翅", region: "家常", type: "荤菜" },
  { id: 136, name: "蒜蓉西兰花", region: "家常", type: "素菜" },
  { id: 137, name: "清蒸鸡胸肉", region: "轻食", type: "荤菜" },
  { id: 138, name: "白灼鸡胸肉", region: "轻食", type: "荤菜" },
  { id: 139, name: "水煮鸡胸肉（清淡）", region: "轻食", type: "荤菜" },
  { id: 140, name: "凉拌鸡丝（低脂）", region: "轻食", type: "荤菜" },

  { id: 141, name: "清蒸鳕鱼", region: "轻食", type: "荤菜" },
  { id: 142, name: "白灼西兰花", region: "轻食", type: "素菜" },
  { id: 143, name: "凉拌菠菜", region: "轻食", type: "素菜" },
  { id: 144, name: "清炒西葫芦", region: "轻食", type: "素菜" },
  { id: 145, name: "番茄豆腐汤", region: "轻食", type: "汤品" },
  { id: 146, name: "紫菜豆腐汤", region: "轻食", type: "汤品" },
  { id: 147, name: "冬瓜虾皮汤", region: "轻食", type: "汤品" },
  { id: 148, name: "菌菇豆腐汤", region: "轻食", type: "汤品" },
  { id: 149, name: "清炖萝卜牛腩汤（清淡）", region: "轻食", type: "汤品" },
  { id: 150, name: "鸡蛋羹（清淡）", region: "轻食", type: "汤品" },

  { id: 151, name: "火锅·麻辣牛油锅", region: "川渝", type: "荤菜" },
  { id: 152, name: "火锅·清汤锅", region: "川渝", type: "汤品" },
  { id: 153, name: "干锅牛蛙", region: "川菜", type: "荤菜" },
  { id: 154, name: "冒菜（麻辣）", region: "川菜", type: "荤菜" },
  { id: 155, name: "串串香（麻辣）", region: "川菜", type: "荤菜" },
  { id: 156, name: "香辣蟹", region: "粤菜", type: "荤菜" },
  { id: 157, name: "避风塘炒虾", region: "港式", type: "荤菜" },
  { id: 158, name: "菠萝咕咾肉", region: "粤菜", type: "荤菜" },
  { id: 159, name: "咖喱牛腩", region: "港式", type: "荤菜" },
  { id: 160, name: "咖喱鱼蛋", region: "港式", type: "荤菜" },

  { id: 161, name: "清蒸多宝鱼", region: "粤菜", type: "荤菜" },
  { id: 162, name: "白灼芦笋", region: "轻食", type: "素菜" },
  { id: 163, name: "清炒芦笋", region: "轻食", type: "素菜" },
  { id: 164, name: "鸡胸肉蔬菜沙拉", region: "轻食", type: "荤菜" },
  { id: 165, name: "牛肉蔬菜沙拉", region: "轻食", type: "荤菜" },
  { id: 166, name: "三文鱼沙拉", region: "轻食", type: "荤菜" },
  { id: 167, name: "清蒸虾仁豆腐", region: "轻食", type: "荤菜" },
  { id: 168, name: "白灼鱿鱼", region: "粤菜", type: "荤菜" },
  { id: 169, name: "清蒸扇贝", region: "粤菜", type: "荤菜" },
  { id: 170, name: "清蒸排骨（清淡）", region: "家常", type: "荤菜" },

  { id: 171, name: "红烧狮子头", region: "淮扬菜", type: "荤菜" },
  { id: 172, name: "清炖狮子头（清淡）", region: "淮扬菜", type: "汤品" },
  { id: 173, name: "麻辣香锅", region: "川菜", type: "荤菜" },
  { id: 174, name: "干锅牛肉", region: "川菜", type: "荤菜" },
  { id: 175, name: "葱爆羊肉", region: "京菜", type: "荤菜" },
  { id: 176, name: "京酱肉丝", region: "京菜", type: "荤菜" },
  { id: 177, name: "清炒荷兰豆", region: "家常", type: "素菜" },
  { id: 178, name: "清炒西芹百合", region: "家常", type: "素菜" },
  { id: 179, name: "凉拌金针菇", region: "家常", type: "素菜" },
  { id: 180, name: "冬瓜虾仁汤", region: "家常", type: "汤品" },

  { id: 181, name: "番茄鸡蛋汤", region: "家常", type: "汤品" },
  { id: 182, name: "紫菜蛋花汤（家常）", region: "家常", type: "汤品" },
  { id: 183, name: "萝卜牛腩汤", region: "家常", type: "汤品" },
  { id: 184, name: "菌菇鸡汤", region: "家常", type: "汤品" },
  { id: 185, name: "清炖排骨汤", region: "家常", type: "汤品" },
  { id: 186, name: "玉米胡萝卜排骨汤", region: "家常", type: "汤品" },
  { id: 187, name: "酸汤肥牛（重口）", region: "贵州", type: "汤品" },
  { id: 188, name: "酸辣粉（汤）", region: "川渝", type: "汤品" },
  { id: 189, name: "酸梅汤（甜）", region: "京味", type: "汤品" },
  { id: 190, name: "银耳莲子汤（甜）", region: "甜品", type: "汤品" },

  { id: 191, name: "清炖银耳雪梨汤（清润）", region: "轻食", type: "汤品" },
  { id: 192, name: "冬瓜海带汤", region: "轻食", type: "汤品" },
  { id: 193, name: "清蒸南瓜", region: "轻食", type: "素菜" },
  { id: 194, name: "蒸茄子（少油）", region: "轻食", type: "素菜" },
  { id: 195, name: "凉拌西红柿", region: "轻食", type: "素菜" },
  { id: 196, name: "清炒菜心", region: "粤菜", type: "素菜" },
  { id: 197, name: "蒜蓉蒸茄子", region: "粤菜", type: "素菜" },
  { id: 198, name: "白灼菜心", region: "粤菜", type: "素菜" },
  { id: 199, name: "清蒸鲈鱼（清淡）", region: "江浙菜", type: "荤菜" },
  { id: 200, name: "清蒸鲫鱼", region: "家常", type: "荤菜" },

  { id: 201, name: "红烧排骨", region: "家常", type: "荤菜" },
  { id: 202, name: "糖醋排骨", region: "家常", type: "荤菜" },
  { id: 203, name: "油炸小酥肉", region: "川菜", type: "荤菜" },
  { id: 204, name: "炸鸡翅", region: "家常", type: "荤菜" },
  { id: 205, name: "香酥茄盒", region: "家常", type: "素菜" },
  { id: 206, name: "锅塌里脊", region: "鲁菜", type: "荤菜" },
  { id: 207, name: "葱烧豆腐", region: "鲁菜", type: "素菜" },
  { id: 208, name: "清蒸鲍鱼", region: "粤菜", type: "荤菜" },
  { id: 209, name: "鲍汁捞饭（配菜）", region: "粤菜", type: "荤菜" },
  { id: 210, name: "清炖海参汤（简）", region: "鲁菜", type: "汤品" },

  { id: 211, name: "清蒸鳜鱼", region: "徽菜", type: "荤菜" },
  { id: 212, name: "清炒莴笋", region: "家常", type: "素菜" },
  { id: 213, name: "凉拌海带丝", region: "家常", type: "素菜" },
  { id: 214, name: "白灼秋葵", region: "轻食", type: "素菜" },
  { id: 215, name: "清炒秋葵", region: "轻食", type: "素菜" },
  { id: 216, name: "香辣烤鱼", region: "川菜", type: "荤菜" },
  { id: 217, name: "蒜香烤鸡腿", region: "家常", type: "荤菜" },
  { id: 218, name: "黑椒牛排", region: "西式", type: "荤菜" },
  { id: 219, name: "照烧鸡腿饭（甜咸）", region: "日式", type: "荤菜" },
  { id: 220, name: "味噌汤", region: "日式", type: "汤品" },
];

export const DISHES: Dish[] = withCalories(DISHES_BASE);

