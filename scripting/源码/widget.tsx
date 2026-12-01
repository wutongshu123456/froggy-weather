// 青蛙天气 · 桌面小组件
import { HStack, Image, Spacer, Text, VStack, Widget, ZStack } from "scripting"
import { buildInfo } from "./core"

const SHADOW = { color: "rgba(0,0,0,0.55)" as any, radius: 3, x: 0, y: 1 }

function Line(props: { text: string; size: number; weight?: any; opacity?: number }) {
  return (
    <Text
      font={props.size}
      fontWeight={props.weight || "semibold"}
      foregroundStyle={"white"}
      opacity={props.opacity == null ? 1 : props.opacity}
      shadow={SHADOW}
      lineLimit={1}
      minScaleFactor={0.6}
    >{props.text}</Text>
  )
}

function Frog(props: { info: any; side: number }) {
  const src: any = props.info.local ? { filePath: props.info.path } : { imageUrl: props.info.url }
  return (
    <Image
      {...src}
      resizable
      scaleToFill
      widgetAccentedRenderingMode="fullColor"
      frame={{ width: props.side, height: props.side }}
      clipped
    />
  )
}

function View(props: { info: any }) {
  const info = props.info
  const size = Widget.displaySize
  const w = size.width, h = size.height
  if (Widget.family === "systemMedium") {
    // 中号：左边一张方的青蛙图，右边写天气
    return (
      <HStack spacing={0} frame={{ width: w, height: h }} widgetBackground={"#1b2a55"}>
        <Frog info={info} side={h} />
        <VStack alignment="leading" spacing={2} padding={14} frame={{ width: w - h, height: h, alignment: "leading" }}>
          <Line text={info.city} size={14} opacity={0.95} />
          <Line text={info.temp} size={44} weight="bold" />
          <Line text={info.cond} size={16} />
          <Line text={info.extra} size={12} weight="medium" opacity={0.9} />
          <Spacer />
        </VStack>
      </HStack>
    )
  }
  // 小号（大号也用这个）：青蛙图铺满，字在左上
  const side = Math.max(w, h)
  return (
    <ZStack alignment="topLeading" frame={{ width: w, height: h }} widgetBackground={"#1b2a55"}>
      <Frog info={info} side={side} />
      <VStack alignment="leading" spacing={0} padding={{ top: 12, leading: 14, trailing: 14, bottom: 12 }}>
        <Line text={info.city} size={13} opacity={0.95} />
        <Line text={info.temp} size={34} weight="bold" />
        <Line text={info.cond} size={14} />
        <Line text={info.extra} size={11} weight="medium" opacity={0.9} />
      </VStack>
    </ZStack>
  )
}

async function main() {
  let info: any
  try {
    info = await buildInfo()
  } catch (e) {
    info = { city: "青蛙天气", temp: "--°", cond: "出错了", extra: String(e).slice(0, 30), local: false, url: "", path: "" }
  }
  // 半小时后让系统再刷新一次
  Widget.present(<View info={info} />, { policy: "after", date: new Date(Date.now() + 30 * 60 * 1000) })
}

main()
