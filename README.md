<div align="center">

# 🐸 小青蛙天气图库

**谷歌天气里那只小青蛙 Froggy 的全套插画，一张不落地收在这里。**

晴天去湖边野餐，下雨撑一把彩虹伞，暴风雪就躲回蘑菇屋里烤火。<br>
天气怎么变，它都有自己的过法。

<img src="standard/sunny_day_default_1.png" width="100%" alt="晴天的小青蛙">

</div>

## 这里有什么

| 文件夹 | 内容 | 数量 |
|---|---|---|
| [`standard/`](standard) | **2026 新版**：厚涂质感、带纵深的那一套，谷歌线上正在用的版本，1944×320 横幅 | **231 张** |
| [`v2/`](v2) | 新版的早期编号版里独有的图，多是没画雨雪线的“干净版”，也有几个别处没有的场景 | 143 张 |
| [`w3/`](w3) | 给小组件用的高清版：1360×640（原图尺寸不缩小），上面是天、下面是整幅场景，231 张共约 24M | 231 张 |
| [`sq/`](sq) | 小号小组件用的方图：498×498，提前裁好（桌面小组件会把超过 500 的图压糊），共约 10M | 231 张 |
| [`w2/`](w2) | 上一版小组件图：1020×480，较糊，留底 | 231 张 |
| [`game/`](game) | 小游戏 Froggy's World 的公开素材：角色、道具、贴图 | 164 个 |
| [`old/`](old) | 旧版扁平画风的两套，留作纪念 | 两套 |

## 先看几张

| | |
|---|---|
| <img src="standard/light_rain_day_default_1.png" alt="小雨"><br>小雨 · 白天 | <img src="standard/clear_night_default_1.png" alt="夜晴"><br>晴夜 |
| <img src="standard/snow_and_wind_day_default_1.png" alt="风雪"><br>风雪 · 白天 | <img src="standard/thunderstorms_night_extreme_1.png" alt="雷雨"><br>雷雨夜 · 躲在屋里 |
| <img src="standard/medium_heavy_snow_day_default_1.png" alt="大雪"><br>中到大雪 · 白天 | <img src="standard/haze_fog_dust_smoke_day_default_1.png" alt="雾霾"><br>雾 / 霾 / 沙尘 |

## 文件名怎么读

新版图的名字是四段拼起来的：

```
天气 _ 时段 _ 温度 _ 序号 .png
light_rain_day_cold_1.png   →   小雨 · 白天 · 冷 · 第 1 张
```

**时段**　`day` 白天　`night` 夜晚

**温度**　`default` 常温　`cold` 冷　`freezing` 冰冻　`extreme` 极端天气（青蛙躲在蘑菇屋里）

**天气**　共 18 种：

| 名字 | 天气 | 张数 | 名字 | 天气 | 张数 |
|---|---|---|---|---|---|
| `sunny` | 晴 | 16 | `light_rain` | 小雨 | 16 |
| `mostly_sunny` | 大部晴 | 10 | `medium_heavy_rain` | 中到大雨 | 16 |
| `partly_cloudy` | 局部多云 | 24 | `thunderstorms` | 雷雨 | 16 |
| `mostly_cloudy` | 大部多云 | 21 | `hail_rain_sleet` | 冰雹 / 冻雨 | 7 |
| `cloudy` | 阴 | 16 | `rain_and_snow_mix` | 雨夹雪 | 8 |
| `clear` | 晴夜 | 10 | `light_snow` | 小雪 | 9 |
| `mostly_clear` | 夜间大部晴 | 8 | `medium_heavy_snow` | 中到大雪 | 9 |
| `windy_breezy` | 大风 | 8 | `snow_and_wind` | 风雪 | 9 |
| `haze_fog_dust_smoke` | 雾 / 霾 / 沙尘 | 16 | `rain_and_wind` | 风雨 | 12 |

每个组合各有几张，见 [清单.txt](清单.txt)；全部文件名见 [standard_list.txt](standard_list.txt) 和 [v2_list.txt](v2_list.txt)。

## 怎么取图

把文件名接在这个地址后面就行：

```
https://raw.githubusercontent.com/wutongshu123456/froggy-weather/main/standard/文件名
```

比如晴天第 1 张：

```
https://raw.githubusercontent.com/wutongshu123456/froggy-weather/main/standard/sunny_day_default_1.png
```

小组件、脚本、壁纸，都可以直接这样用。

## 小组件脚本

[青蛙天气.js](青蛙天气.js) 是配套的 iPhone 小组件脚本（Scriptable）：按当地的天气、白天黑夜和冷暖自动换青蛙图。第一次运行会把 `w2/` 里的图下到手机，之后不用再联网取图。天气用彩云天气，钥匙只存在手机里，不在脚本文件里。

## 这套图是怎么来的

谷歌在 2026 年请 Oddfellows 工作室把 Froggy 整个重画了一遍，官方说法是近 300 张插画。这些图只出现在手机的谷歌天气卡片里，没有公开的合集。

`standard/` 里的 231 张是 18 种天气、白天黑夜、4 个温度档的每个序号逐个核对过的。第 18 种“风雨”是后来才找到的，不排除还有没发现的天气名。早期编号版还有一部分编号没找到，找到了会继续补进来。

## 说明

图片版权归 Google 所有。这里只是个人自用的备份，不作任何商业用途。


## Scripting 版小组件

`scripting/froggy.scripting` 是给 iPhone 上 Scripting 这个 App 用的整包（脚本 + 231 张 498×498 方图，约 10M），图随脚本装进手机，不用再下载。源码在 `scripting/源码/`。天气用彩云，钥匙第一次运行时填，只存在手机上。
