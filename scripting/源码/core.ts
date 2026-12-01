// @ts-nocheck
// 青蛙天气（Scripting 版）公共部分：挑图规则、取天气。规则与 Scriptable 版一致。
import { Path, Script } from "scripting"

// ====== 可以改的地方 ======
export const CITY = "盐城"        // 显示的城市名
export const LAT = 33.39          // 纬度（盐城·亭湖）
export const LON = 120.16         // 经度
// ==========================

export const KEY_NAME = "froggy_caiyun_token"
const CACHE_KEY = "froggy_weather_cache"
const IMG_URL = "https://cdn.jsdelivr.net/gh/wutongshu123456/froggy-weather@main/sq/"

// 每一组（天气_时段_温度档）有几张图
export const COUNTS = {
  "clear_night_cold": 2,
  "clear_night_default": 5,
  "clear_night_extreme": 1,
  "clear_night_freezing": 2,
  "cloudy_day_cold": 3,
  "cloudy_day_default": 3,
  "cloudy_day_extreme": 1,
  "cloudy_day_freezing": 1,
  "cloudy_night_cold": 2,
  "cloudy_night_default": 3,
  "cloudy_night_extreme": 1,
  "cloudy_night_freezing": 2,
  "hail_rain_sleet_day_default": 1,
  "hail_rain_sleet_day_extreme": 1,
  "hail_rain_sleet_day_freezing": 2,
  "hail_rain_sleet_night_default": 1,
  "hail_rain_sleet_night_extreme": 1,
  "hail_rain_sleet_night_freezing": 1,
  "haze_fog_dust_smoke_day_cold": 1,
  "haze_fog_dust_smoke_day_default": 5,
  "haze_fog_dust_smoke_day_extreme": 1,
  "haze_fog_dust_smoke_day_freezing": 1,
  "haze_fog_dust_smoke_night_cold": 1,
  "haze_fog_dust_smoke_night_default": 5,
  "haze_fog_dust_smoke_night_extreme": 1,
  "haze_fog_dust_smoke_night_freezing": 1,
  "light_rain_day_cold": 3,
  "light_rain_day_default": 4,
  "light_rain_day_extreme": 1,
  "light_rain_night_cold": 3,
  "light_rain_night_default": 4,
  "light_rain_night_extreme": 1,
  "light_snow_day_default": 4,
  "light_snow_day_extreme": 1,
  "light_snow_night_default": 3,
  "light_snow_night_extreme": 1,
  "medium_heavy_rain_day_cold": 3,
  "medium_heavy_rain_day_default": 4,
  "medium_heavy_rain_day_extreme": 1,
  "medium_heavy_rain_night_cold": 3,
  "medium_heavy_rain_night_default": 4,
  "medium_heavy_rain_night_extreme": 1,
  "medium_heavy_snow_day_default": 4,
  "medium_heavy_snow_day_extreme": 1,
  "medium_heavy_snow_night_default": 3,
  "medium_heavy_snow_night_extreme": 1,
  "mostly_clear_night_cold": 2,
  "mostly_clear_night_default": 3,
  "mostly_clear_night_extreme": 1,
  "mostly_clear_night_freezing": 2,
  "mostly_cloudy_day_cold": 2,
  "mostly_cloudy_day_default": 7,
  "mostly_cloudy_day_extreme": 1,
  "mostly_cloudy_day_freezing": 2,
  "mostly_cloudy_night_cold": 2,
  "mostly_cloudy_night_default": 4,
  "mostly_cloudy_night_extreme": 1,
  "mostly_cloudy_night_freezing": 2,
  "mostly_sunny_day_cold": 2,
  "mostly_sunny_day_default": 5,
  "mostly_sunny_day_extreme": 1,
  "mostly_sunny_day_freezing": 2,
  "partly_cloudy_day_cold": 4,
  "partly_cloudy_day_default": 8,
  "partly_cloudy_day_extreme": 1,
  "partly_cloudy_day_freezing": 3,
  "partly_cloudy_night_cold": 1,
  "partly_cloudy_night_default": 5,
  "partly_cloudy_night_extreme": 1,
  "partly_cloudy_night_freezing": 1,
  "rain_and_snow_mix_day_cold": 1,
  "rain_and_snow_mix_day_default": 1,
  "rain_and_snow_mix_day_extreme": 1,
  "rain_and_snow_mix_day_freezing": 1,
  "rain_and_snow_mix_night_default": 1,
  "rain_and_snow_mix_night_extreme": 1,
  "rain_and_snow_mix_night_freezing": 2,
  "rain_and_wind_day_cold": 1,
  "rain_and_wind_day_default": 4,
  "rain_and_wind_day_extreme": 1,
  "rain_and_wind_night_cold": 2,
  "rain_and_wind_night_default": 3,
  "rain_and_wind_night_extreme": 1,
  "snow_and_wind_day_default": 4,
  "snow_and_wind_day_extreme": 1,
  "snow_and_wind_night_default": 3,
  "snow_and_wind_night_extreme": 1,
  "sunny_day_cold": 4,
  "sunny_day_default": 8,
  "sunny_day_extreme": 1,
  "sunny_day_freezing": 3,
  "thunderstorms_day_cold": 3,
  "thunderstorms_day_default": 4,
  "thunderstorms_day_extreme": 1,
  "thunderstorms_night_cold": 3,
  "thunderstorms_night_default": 4,
  "thunderstorms_night_extreme": 1,
  "windy_breezy_day_cold": 3,
  "windy_breezy_day_default": 3,
  "windy_breezy_day_extreme": 1,
  "windy_breezy_day_freezing": 1,
}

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


// 钥匙：只存在这台手机上（钥匙串 + 本机存储各一份，小组件读得到哪个用哪个），不写进脚本文件
export function getToken() {
  try { const t = String(Keychain.get(KEY_NAME) || "").trim(); if (t) return t } catch (e) {}
  try { const t = String(Storage.get(KEY_NAME) || "").trim(); if (t) return t } catch (e) {}
  return ""
}
export function saveToken(t) {
  let ok = false
  try { Keychain.set(KEY_NAME, t); ok = true } catch (e) {}
  try { Storage.set(KEY_NAME, t); ok = true } catch (e) {}
  return ok
}
export function hasToken() { return getToken() !== "" }

function readCache() {
  try { const c = Storage.get(CACHE_KEY); if (c && isNum(c.temp)) return c } catch (e) {}
  return null
}

function fetchJSON(url, ms) {
  return Promise.race([
    fetch(url).then(function (r) { return r.json() }),
    new Promise(function (_, rej) { setTimeout(function () { rej(new Error("timeout")) }, ms) }),
  ])
}

// 返回 { w: {...}, stale } 或 { err: "原因" }
export async function getWeather() {
  const token = getToken()
  let why = "天气没取到"
  if (!token) {
    why = "先在 App 里运行填钥匙"
  } else {
    const url = "https://api.caiyunapp.com/v2.6/" + encodeURIComponent(token) + "/" + LON + "," + LAT +
      "/weather?dailysteps=2&hourlysteps=1&alert=false&lang=zh_CN&unit=metric"
    for (let i = 0; i < 2; i++) {
      try {
        const j = await fetchJSON(url, 9000)
        if (!j || j.status !== "ok") { why = "钥匙不对或额度用完"; break }
        const rt = j.result && j.result.realtime
        if (!rt || !isNum(rt.temperature)) throw new Error("no data")
        const now = new Date()
        const today = ymd(now)
        let max = rt.temperature, min = rt.temperature
        const dts = (j.result.daily && j.result.daily.temperature) || []
        const dt = dts[0]
        if (dt && isNum(dt.max) && isNum(dt.min) && String(dt.date || "").slice(0, 10) === today) {
          max = Math.max(max, dt.max); min = Math.min(min, dt.min)
        }
        // 彩云到了白天晚上，给的“今天最高最低”只算剩下的时间：早上 8 点前取到过才算完整，之后把见过的并进去
        let full = now.getHours() < 8
        const old = readCache()
        if (old && old.day === today && isNum(old.max) && isNum(old.min)) {
          max = Math.max(max, old.max); min = Math.min(min, old.min)
          if (old.full) full = true
        }
        const w = {
          temp: rt.temperature,
          feel: isNum(rt.apparent_temperature) ? rt.apparent_temperature : rt.temperature,
          wind: rt.wind && isNum(rt.wind.speed) ? rt.wind.speed : null,
          sky: rt.skycon, cloud: rt.cloudrate, max: max, min: min, full: full, at: hm(now), day: today,
        }
        const tm = dts[1]
        if (tm && isNum(tm.max) && isNum(tm.min)) { w.tmax = tm.max; w.tmin = tm.min }
        try { Storage.set(CACHE_KEY, w) } catch (e) {}
        return { w: w, stale: false }
      } catch (e) {}
    }
  }
  const c = readCache()
  if (c) return { w: c, stale: true }
  return { err: why }
}

// 把天气变成小组件要显示的几行字 + 该用哪张图
export async function buildInfo() {
  const res = await getWeather()
  let kind = "partly_cloudy_day_default", temp = "--°", cond = res.err || "天气没取到", extra = ""
  if (res.w) {
    const c = res.w
    const day = isDaytime(new Date(), LAT, LON)
    const d = describe(c.sky, day, c.cloud, c.wind)
    kind = pickGroup(d[0], day, c.temp, d[2])
    cond = d[1]
    temp = rnd(c.temp) + "°"
    extra = "体感 " + rnd(c.feel) + "°"
    if (c.day === ymd(new Date())) {
      if (c.full && isNum(c.max) && isNum(c.min)) extra += "  " + rnd(c.max) + "°/" + rnd(c.min) + "°"
      else if (isNum(c.tmax) && isNum(c.tmin)) extra += "  明 " + rnd(c.tmax) + "°/" + rnd(c.tmin) + "°"
    }
    if (res.stale) cond += "（" + (c.day === ymd(new Date()) && c.at ? c.at : "旧") + "）"
  }
  const n = COUNTS[kind] || 1
  const name = kind + "_" + (Math.floor(Math.random() * n) + 1) + ".jpg"
  // 图随脚本一起装在手机里（frogs 文件夹）；万一缺了才去网上取
  const path = Path.join(Script.directory, "frogs", name)
  let local = false
  try { local = FileManager.existsSync(path) } catch (e) {}
  return { city: CITY, temp: temp, cond: cond, extra: extra, name: name, path: path, local: local, url: IMG_URL + name }
}

export function localCount() {
  let n = 0
  for (const kind in COUNTS) for (let k = 1; k <= COUNTS[kind]; k++) {
    try { if (FileManager.existsSync(Path.join(Script.directory, "frogs", kind + "_" + k + ".jpg"))) n++ } catch (e) {}
  }
  return n
}
export function totalCount() { let n = 0; for (const k in COUNTS) n += COUNTS[k]; return n }
