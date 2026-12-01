// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: green; icon-glyph: cloud-sun;

// 青蛙天气小组件（Scriptable）
// 天气数据：彩云天气（用你自己的钥匙）
// 钥匙不写在这个文件里：第一次在 Scriptable 里点运行时会弹框让你粘贴，
// 之后存在手机的钥匙串里，别人拿到这个文件也看不到。
// 青蛙图：2026 新版小青蛙（厚涂那套，图是谷歌的），从你自己的 GitHub 仓库
//   wutongshu123456/froggy-weather 取（小号用 sq 文件夹 498×498 方图，中号用 w3 文件夹 1360×640 横图，各 231 张，上面是天、下面是整幅场景，青蛙小小的站在下面）。
// 第一次在 Scriptable 里运行时一次全下到手机里；之后小组件只用手机里的图，不再连 GitHub。
// 按 天气 + 白天黑夜 + 冷不冷 挑图：10 度以下换“冷”的那组，0 度以下换“冰冻”的那组，暴雨暴雪用躲进蘑菇屋的那组。
// 在 Scriptable 里运行会出菜单：预览 / 重新下载青蛙图 / 换彩云钥匙。

// ====== 可以改的地方 ======
const CITY = "盐城";        // 显示的城市名
const LAT = 33.39;          // 纬度（盐城·亭湖）
const LON = 120.16;         // 经度
// 想换城市：改上面 CITY、LAT、LON 三行就行。
// ==========================

const KEY_NAME = "froggy_caiyun_token";

// 桌面小组件里，Scriptable 会把边长超过 500 的图先压到 500 再用（App 里预览不压，所以预览清楚、桌面发糊）。
// 所以小号、大号用提前裁好的方图 sq/（498×498，不会被压）；中号、超大号用整幅横图 w3/（1360×640，按需下载）。
const WIDE = config.widgetFamily === "medium" || config.widgetFamily === "extraLarge";
const SET = WIDE ? "w3" : "sq";
const IMG_BASES = [
  "https://raw.githubusercontent.com/wutongshu123456/froggy-weather/main/" + SET + "/",
  "https://cdn.jsdelivr.net/gh/wutongshu123456/froggy-weather@main/" + SET + "/",
];

// 每一组（天气_时段_温度档）里每张图的青蛙在左起第几格（图宽 1020）；有几个数就是有几张图
const FROGX = {
  "clear_night_cold": [338, 510],
  "clear_night_default": [468, 310, 338, 510, 510],
  "clear_night_extreme": [510],
  "clear_night_freezing": [510, 510],
  "cloudy_day_cold": [392, 408, 510],
  "cloudy_day_default": [394, 510, 340],
  "cloudy_day_extreme": [510],
  "cloudy_day_freezing": [357],
  "cloudy_night_cold": [510, 395],
  "cloudy_night_default": [468, 510, 300],
  "cloudy_night_extreme": [510],
  "cloudy_night_freezing": [510, 510],
  "hail_rain_sleet_day_default": [510],
  "hail_rain_sleet_day_extreme": [510],
  "hail_rain_sleet_day_freezing": [510, 510],
  "hail_rain_sleet_night_default": [510],
  "hail_rain_sleet_night_extreme": [510],
  "hail_rain_sleet_night_freezing": [510],
  "haze_fog_dust_smoke_day_cold": [510],
  "haze_fog_dust_smoke_day_default": [510, 510, 510, 408, 510],
  "haze_fog_dust_smoke_day_extreme": [510],
  "haze_fog_dust_smoke_day_freezing": [510],
  "haze_fog_dust_smoke_night_cold": [300],
  "haze_fog_dust_smoke_night_default": [510, 510, 395, 310, 510],
  "haze_fog_dust_smoke_night_extreme": [510],
  "haze_fog_dust_smoke_night_freezing": [510],
  "light_rain_day_cold": [410, 510, 401],
  "light_rain_day_default": [510, 494, 510, 426],
  "light_rain_day_extreme": [510],
  "light_rain_night_cold": [510, 510, 510],
  "light_rain_night_default": [510, 510, 510, 395],
  "light_rain_night_extreme": [510],
  "light_snow_day_default": [510, 510, 510, 363],
  "light_snow_day_extreme": [510],
  "light_snow_night_default": [510, 434, 510],
  "light_snow_night_extreme": [510],
  "medium_heavy_rain_day_cold": [510, 510, 510],
  "medium_heavy_rain_day_default": [510, 436, 397, 510],
  "medium_heavy_rain_day_extreme": [510],
  "medium_heavy_rain_night_cold": [510, 510, 510],
  "medium_heavy_rain_night_default": [510, 510, 510, 433],
  "medium_heavy_rain_night_extreme": [510],
  "medium_heavy_snow_day_default": [510, 510, 510, 510],
  "medium_heavy_snow_day_extreme": [510],
  "medium_heavy_snow_night_default": [510, 510, 510],
  "medium_heavy_snow_night_extreme": [510],
  "mostly_clear_night_cold": [510, 310],
  "mostly_clear_night_default": [334, 510, 397],
  "mostly_clear_night_extreme": [510],
  "mostly_clear_night_freezing": [344, 510],
  "mostly_cloudy_day_cold": [510, 360],
  "mostly_cloudy_day_default": [398, 510, 518, 510, 510, 510, 510],
  "mostly_cloudy_day_extreme": [510],
  "mostly_cloudy_day_freezing": [510, 510],
  "mostly_cloudy_night_cold": [510, 395],
  "mostly_cloudy_night_default": [466, 510, 299, 510],
  "mostly_cloudy_night_extreme": [510],
  "mostly_cloudy_night_freezing": [510, 510],
  "mostly_sunny_day_cold": [510, 426],
  "mostly_sunny_day_default": [341, 404, 472, 510, 439],
  "mostly_sunny_day_extreme": [510],
  "mostly_sunny_day_freezing": [439, 270],
  "partly_cloudy_day_cold": [510, 374, 510, 403],
  "partly_cloudy_day_default": [510, 440, 520, 344, 510, 443, 510, 510],
  "partly_cloudy_day_extreme": [510],
  "partly_cloudy_day_freezing": [510, 510, 510],
  "partly_cloudy_night_cold": [310],
  "partly_cloudy_night_default": [300, 510, 510, 510, 510],
  "partly_cloudy_night_extreme": [510],
  "partly_cloudy_night_freezing": [510],
  "rain_and_snow_mix_day_cold": [510],
  "rain_and_snow_mix_day_default": [510],
  "rain_and_snow_mix_day_extreme": [510],
  "rain_and_snow_mix_day_freezing": [510],
  "rain_and_snow_mix_night_default": [510],
  "rain_and_snow_mix_night_extreme": [510],
  "rain_and_snow_mix_night_freezing": [510, 510],
  "rain_and_wind_day_cold": [336],
  "rain_and_wind_day_default": [510, 510, 401, 510],
  "rain_and_wind_day_extreme": [510],
  "rain_and_wind_night_cold": [510, 510],
  "rain_and_wind_night_default": [510, 396, 510],
  "rain_and_wind_night_extreme": [510],
  "snow_and_wind_day_default": [510, 510, 429, 500],
  "snow_and_wind_day_extreme": [510],
  "snow_and_wind_night_default": [510, 510, 499],
  "snow_and_wind_night_extreme": [510],
  "sunny_day_cold": [403, 408, 510, 403],
  "sunny_day_default": [416, 510, 298, 332, 470, 510, 510, 510],
  "sunny_day_extreme": [510],
  "sunny_day_freezing": [510, 510, 510],
  "thunderstorms_day_cold": [510, 510, 510],
  "thunderstorms_day_default": [510, 510, 510, 510],
  "thunderstorms_day_extreme": [510],
  "thunderstorms_night_cold": [510, 510, 510],
  "thunderstorms_night_default": [510, 510, 510, 510],
  "thunderstorms_night_extreme": [510],
  "windy_breezy_day_cold": [510, 510, 499],
  "windy_breezy_day_default": [460, 510, 510],
  "windy_breezy_day_extreme": [510],
  "windy_breezy_day_freezing": [510],
};
const COUNTS = {};
for (const g0 in FROGX) COUNTS[g0] = FROGX[g0].length;

// 彩云的天气代号 → [青蛙图的天气名, 中文说法, 是不是极端天气]
function describe(sky, isDay, cloud, wind) {
  const k = String(sky || "");
  const c = isNum(cloud) ? cloud : -1;
  if (k.indexOf("CLEAR") === 0) {
    if (isDay) return [c > 0.1 ? "mostly_sunny" : "sunny", "晴"];
    return [c > 0.1 ? "mostly_clear" : "clear", "晴"];
  }
  if (k.indexOf("PARTLY_CLOUDY") === 0) return [c > 0.6 ? "mostly_cloudy" : "partly_cloudy", "多云"];
  if (k === "CLOUDY") return ["cloudy", "阴"];
  if (k === "LIGHT_HAZE") return ["haze_fog_dust_smoke", "轻度霾"];
  if (k === "MODERATE_HAZE") return ["haze_fog_dust_smoke", "中度霾"];
  if (k === "HEAVY_HAZE") return ["haze_fog_dust_smoke", "重度霾", true];
  if (k === "FOG") return ["haze_fog_dust_smoke", "雾"];
  if (k === "DUST") return ["haze_fog_dust_smoke", "浮尘"];
  if (k === "SAND") return ["haze_fog_dust_smoke", "沙尘"];
  // 彩云没有“雨+风”的代号：下雨且风大（≥30 km/h）时用风雨组（阈值可调）
  if ((k === "LIGHT_RAIN" || k === "MODERATE_RAIN" || k === "HEAVY_RAIN") && isNum(wind) && wind >= 30) return ["rain_and_wind", "风雨"];
  if (k === "LIGHT_RAIN") return ["light_rain", "小雨"];
  if (k === "MODERATE_RAIN") return ["medium_heavy_rain", "中雨"];
  if (k === "HEAVY_RAIN") return ["medium_heavy_rain", "大雨"];
  if (k === "STORM_RAIN") return ["thunderstorms", "暴雨", true];
  if (k === "LIGHT_SNOW") return ["light_snow", "小雪"];
  if (k === "MODERATE_SNOW") return ["medium_heavy_snow", "中雪"];
  if (k === "HEAVY_SNOW") return ["medium_heavy_snow", "大雪"];
  if (k === "STORM_SNOW") return ["snow_and_wind", "暴雪", true];
  if (k === "WIND") return ["windy_breezy", "大风"];
  return ["partly_cloudy", "多云"];
}

// 按 天气名 + 白天黑夜 + 温度 找出该用哪一组图（这一组没有就退到相近的一组）
function pickGroup(wx, isDay, temp, extreme) {
  let tier = "default";
  if (extreme || (isNum(temp) && (temp >= 37 || temp <= -12))) tier = "extreme";
  else if (isNum(temp) && temp <= 0) tier = "freezing";
  else if (isNum(temp) && temp <= 10) tier = "cold";
  if (wx === "light_rain" && isNum(temp) && temp <= 1) wx = "rain_and_snow_mix";
  const order = { extreme: ["extreme", "default", "cold", "freezing"], freezing: ["freezing", "cold", "default"],
    cold: ["cold", "default", "freezing"], "default": ["default", "cold"] }[tier];
  const dns = isDay ? ["day", "night"] : ["night", "day"];
  const wxs = [wx];
  if (wx === "windy_breezy" || wx === "mostly_sunny" || wx === "mostly_clear") wxs.push("partly_cloudy");
  if (wx === "sunny") wxs.push("clear"); if (wx === "clear") wxs.push("sunny");
  wxs.push("partly_cloudy");
  for (const dn of dns) for (const w0 of wxs) for (const t of order) {
    const g = w0 + "_" + dn + "_" + t;
    if (COUNTS[g]) return g;
  }
  return "partly_cloudy_day_default";
}

// 现在是白天还是晚上：按经纬度算太阳在不在地平线上（不靠天气源说的）
function isDaytime(date, lat, lon) {
  const rad = Math.PI / 180;
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const n = Math.floor((date.getTime() - start) / 86400000);
  const hrs = date.getUTCHours() + date.getUTCMinutes() / 60;
  const g = 2 * Math.PI / 365 * (n - 1 + (hrs - 12) / 24);
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g)
    - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g)
    - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const eqt = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g)
    - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const solarMin = hrs * 60 + eqt + 4 * lon;
  const ha = (solarMin / 4 - 180) * rad;
  const sinEl = Math.sin(lat * rad) * Math.sin(decl) + Math.cos(lat * rad) * Math.cos(decl) * Math.cos(ha);
  return Math.asin(sinEl) / rad > -0.83;
}

function ymd(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
function hm(d) { return pad2(d.getHours()) + ":" + pad2(d.getMinutes()); }
function rnd(x) { return Math.round(x) + 0; }   // +0 是为了不出现 "-0"
function isNum(x) { return typeof x === "number" && isFinite(x); }

function pad2(n) { return (n < 10 ? "0" : "") + n; }

const fm = FileManager.local();
const dir = fm.joinPath(fm.documentsDirectory(), WIDE ? "froggy2026c" : "froggy2026s");
for (const o of ["froggy2026", "froggy2026b"]) { try { const old = fm.joinPath(fm.documentsDirectory(), o); if (fm.fileExists(old)) fm.remove(old); } catch (e) {} }   // 上一版裁得太近的图，删掉省地方
// 在 App 里运行时把上一版整包的大图（约 24M）清掉省地方；中号小组件要用时会自己按需再下
if (!config.runsInWidget) { try { const big = fm.joinPath(fm.documentsDirectory(), "froggy2026c"); if (fm.fileExists(big)) fm.remove(big); } catch (e) {} }
if (!fm.fileExists(dir)) fm.createDirectory(dir, true);

// 取钥匙：钥匙串里有就用；没有且是在 App 里运行，就弹框让你粘贴
async function getToken(force) {
  if (!force && Keychain.contains(KEY_NAME)) {
    const t = String(Keychain.get(KEY_NAME) || "").trim();
    if (t) return t;
  }
  if (config.runsInWidget) return null;
  const a = new Alert();
  a.title = "填彩云天气钥匙";
  a.message = "把彩云天气的 API 钥匙（token）粘贴进来。只存在这台手机的钥匙串里。";
  a.addSecureTextField("彩云钥匙", "");
  a.addAction("保存");
  a.addCancelAction("取消");
  const i = await a.presentAlert();
  if (i === -1) return null;
  const t = String(a.textFieldValue(0) || "").trim();
  if (!t) return null;
  Keychain.set(KEY_NAME, t);
  return t;
}

// 返回 { w: {temp, feel, sky, max, min, at, day}, stale } 或 { err: "原因" }
async function getWeather() {
  const cache = fm.joinPath(dir, "weather_caiyun.json");
  const readCache = function () {
    try {
      if (fm.fileExists(cache)) {
        const c = JSON.parse(fm.readString(cache));
        if (c && isNum(c.temp)) return c;
      }
    } catch (e) {}
    return null;
  };
  const token = await getToken();
  let why = "天气没取到";
  if (!token) {
    why = "先在 App 里运行填钥匙";
  } else {
    const url = "https://api.caiyunapp.com/v2.6/" + encodeURIComponent(token) + "/" + LON + "," + LAT +
      "/weather?dailysteps=2&hourlysteps=1&alert=false&lang=zh_CN&unit=metric";
    // 最多试 3 次；钥匙不对就不再试
    for (let i = 0; i < 3; i++) {
      try {
        const req = new Request(url);
        req.timeoutInterval = 20;
        const j = await req.loadJSON();
        if (!j || j.status !== "ok") {
          why = "钥匙不对或额度用完";
          break;
        }
        const rt = j.result && j.result.realtime;
        if (!rt || !isNum(rt.temperature)) throw new Error("no data");
        const now = new Date();
        const today = ymd(now);
        let max = rt.temperature, min = rt.temperature;
        const dts = (j.result.daily && j.result.daily.temperature) || [];
        const dt = dts[0];
        if (dt && isNum(dt.max) && isNum(dt.min) && String(dt.date || "").slice(0, 10) === today) {
          max = Math.max(max, dt.max); min = Math.min(min, dt.min);
        }
        // 彩云到了白天晚上，给的"今天最高最低"只算剩下的时间。
        // 所以：早上 8 点前取到过，才算今天的完整高低温；之后每次再把见过的并进去。
        let full = now.getHours() < 8;
        const old = readCache();
        if (old && old.day === today && isNum(old.max) && isNum(old.min)) {
          max = Math.max(max, old.max); min = Math.min(min, old.min);
          if (old.full) full = true;
        }
        const w = {
          temp: rt.temperature,
          feel: isNum(rt.apparent_temperature) ? rt.apparent_temperature : rt.temperature,
          wind: rt.wind && isNum(rt.wind.speed) ? rt.wind.speed : null,
          sky: rt.skycon, cloud: rt.cloudrate, max: max, min: min, full: full, at: hm(now), day: today,
        };
        const tm = dts[1];
        if (tm && isNum(tm.max) && isNum(tm.min)) { w.tmax = tm.max; w.tmin = tm.min; }
        try { fm.writeString(cache, JSON.stringify(w)); } catch (e) {}
        return { w: w, stale: false };
      } catch (e) {}
    }
  }
  const c = readCache();
  if (c) return { w: c, stale: true };
  return { err: why };
}

// ---------- 青蛙图：全部存在手机里 ----------
function allNames() {
  const out = [];
  for (const kind in COUNTS) for (let k = 1; k <= COUNTS[kind]; k++) out.push(kind + "_" + k + ".jpg");
  return out;
}
function hasImg(name) { return fm.fileExists(fm.joinPath(dir, name)); }
function missingNames() { return allNames().filter(function (n) { return !hasImg(n); }); }

// 下一张图存到手机（原样存，不重新压）。两个地址轮着试。
async function fetchOne(name) {
  for (const base of IMG_BASES) {
    try {
      const req = new Request(base + name);
      req.timeoutInterval = 30;
      const data = await req.load();
      if (!data || !Image.fromData(data)) continue;   // 下回来的不是图就不要
      fm.write(fm.joinPath(dir, name), data);
      return true;
    } catch (e) {}
  }
  return false;
}

// 把清单里的图下下来，一次同时下 6 张。返回这次下成功了几张。
async function downloadList(list) {
  let ok = 0;
  for (let i = 0; i < list.length; i += 6) {
    const rs = await Promise.all(list.slice(i, i + 6).map(fetchOne));
    for (const r of rs) if (r) ok++;
  }
  return ok;
}

// 挑图：只从手机里已有的挑，随机换。这一类一张都没有时才去下一张。
let LAST = "";   // 这次挑中的是哪张
async function getImage(kind) {
  const n = COUNTS[kind] || 1;
  const have = [];
  for (let k = 1; k <= n; k++) {
    const name = kind + "_" + k + ".jpg";
    if (hasImg(name)) have.push(name);
  }
  while (have.length) {
    const i = Math.floor(Math.random() * have.length);
    try {
      const img = fm.readImage(fm.joinPath(dir, have[i]));
      if (img) { LAST = have[i]; return img; }
    } catch (e) {}
    have.splice(i, 1);   // 这张读不出来，换一张
  }
  const name = kind + "_" + (Math.floor(Math.random() * n) + 1) + ".jpg";
  if (await fetchOne(name)) {
    try { LAST = name; return fm.readImage(fm.joinPath(dir, name)); } catch (e) {}
  }
  return null;
}

// 图是 1360×640（2026-12-01 起高清版，位置表仍按 1020 宽记，下面按比例换算）：上半截是天，下半截是整幅场景，青蛙小小的站在下面，字放在左上的天上。
// 中号、超大号：整张用。小号、大号：裁一块方的，尽量让青蛙落在右边六成的位置。
function frogX(name) {
  const m = /^(.*)_(\d+)\.jpg$/.exec(name || "");
  const arr = m ? FROGX[m[1]] : null;
  return (arr && arr[m[2] - 1]) || 510;
}
function cropFor(img, family, name) {
  const w = img.size.width, h = img.size.height;
  if (family === "medium" || family === "extraLarge") return img;
  if (Math.abs(w - h) < 2) return img;   // 已经是裁好的方图，原样用，不再重画
  let cw = h;
  if (cw > w) cw = w;
  let x = Math.round(frogX(name) * w / 1020 - cw * 0.6);
  if (x < 0) x = 0;
  if (x + cw > w) x = w - cw;
  const ctx = new DrawContext();
  ctx.size = new Size(cw, h);
  ctx.opaque = true;
  ctx.respectScreenScale = false;
  ctx.drawImageAtPoint(img, new Point(-x, 0));
  return ctx.getImage();
}

let RIGHT = false; // 中号小组件青蛙常在左边，字靠右放
function addText(stack, s, size, bold, opacity) {
  const t = stack.addText(s);
  t.font = bold ? Font.boldSystemFont(size) : Font.mediumSystemFont(size);
  t.textColor = new Color("#ffffff", opacity === undefined ? 1 : opacity);
  t.shadowColor = new Color("#000000", 0.45);
  t.shadowRadius = 3;
  t.shadowOffset = new Point(0, 1);
  t.lineLimit = 1;
  t.minimumScaleFactor = 0.6;   // 字太长就自动缩小，不截断
  if (RIGHT) t.rightAlignText();
  return t;
}

async function build() {
  const family = config.widgetFamily || "small";
  RIGHT = false;
  const w = new ListWidget();
  w.setPadding(12, 14, 12, 14);
  w.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);

  const res = await getWeather();
  let kind = "partly_cloudy_day_default", line1 = CITY, temp = "--°", cond = res.err || "天气没取到", extra = "";
  if (res.w) {
    const c = res.w;
    const day = isDaytime(new Date(), LAT, LON);
    const d = describe(c.sky, day, c.cloud, c.wind);
    kind = pickGroup(d[0], day, c.temp, d[2]);
    cond = d[1];
    temp = rnd(c.temp) + "°";
    extra = "体感 " + rnd(c.feel) + "°";
    // 今天的完整高低温有就显示；没有（比如晚上才第一次运行）就显示明天的
    if (c.day === ymd(new Date())) {
      if (c.full && isNum(c.max) && isNum(c.min)) {
        extra += "  " + rnd(c.max) + "°/" + rnd(c.min) + "°";
      } else if (isNum(c.tmax) && isNum(c.tmin)) {
        extra += "  明 " + rnd(c.tmax) + "°/" + rnd(c.tmin) + "°";
      }
    }
    // 这次没取到新的：标出数据是几点的
    if (res.stale) cond += "（" + (c.day === ymd(new Date()) && c.at ? c.at : "旧") + "）";
  }

  const img = await getImage(kind);
  if (img) {
    w.backgroundImage = cropFor(img, family, LAST);
  } else {
    const g = new LinearGradient();
    g.colors = [new Color("#3b6fd4"), new Color("#1b2a55")];
    g.locations = [0, 1];
    w.backgroundGradient = g;
  }

  const big = family === "small" ? 34 : 42;
  addText(w, line1, 13, true, 0.95);
  addText(w, temp, big, true);
  addText(w, cond, 14, true);
  if (extra) addText(w, extra, 11, false, 0.9);
  w.addSpacer();
  if (!img) addText(w, "青蛙图没下到，要挂节点", 10, false, 0.85);
  return w;
}

async function say(title, msg) {
  const a = new Alert();
  a.title = title;
  a.message = msg;
  a.addAction("好");
  await a.presentAlert();
}

async function doDownload(redo) {
  const total = allNames().length;
  // 重新下载：下成功一张才盖掉旧的一张，下不到的旧图还留着
  const ok = await downloadList(redo ? allNames() : missingNames());
  const have = total - missingNames().length;
  if (redo && ok < total) {
    await say("没重下全", "这次只重新下到 " + ok + "/" + total + " 张，其余的还是用手机里原来的旧图，不影响使用。挂上节点可以再点一次。");
    return;
  }
  if (have === total) await say("青蛙图下好了", total + " 张全在手机里了，以后不用连 GitHub。");
  else await say("没下全", "手机里现在有 " + have + "/" + total + " 张。把节点挂上，再点一次“下载青蛙图”就会接着补。");
}

if (config.runsInWidget) {
  Script.setWidget(await build());
} else {
  // 在 Scriptable 里运行：图不全先自动下，然后出菜单
  if (missingNames().length > 0) await doDownload(false);
  while (true) {
    const total = allNames().length;
    const have = total - missingNames().length;
    const m = new Alert();
    m.title = "青蛙天气";
    m.message = "青蛙图：手机里 " + have + "/" + total + " 张\n彩云钥匙：" + (Keychain.contains(KEY_NAME) ? "已填" : "还没填");
    m.addAction("预览小组件");
    m.addAction(have === total ? "重新下载青蛙图" : "下载青蛙图（补齐）");
    m.addAction("换彩云钥匙");
    m.addCancelAction("关闭");
    const i = await m.presentSheet();
    if (i === 0) { await (await build()).presentSmall(); break; }
    else if (i === 1) { await doDownload(have === total); }
    else if (i === 2) {
      const t = await getToken(true);
      await say(t ? "钥匙存好了" : "没改", t ? "点“预览小组件”看看对不对。" : "刚才没填，原来的钥匙没动。");
    } else break;
  }
}
Script.complete();
