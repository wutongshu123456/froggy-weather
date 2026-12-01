// 青蛙天气 · 在 App 里点运行时出的菜单
import { Script, Widget } from "scripting"
import { hasToken, saveToken, localCount, totalCount, buildInfo } from "./core"

async function fillKey() {
  const t = await Dialog.prompt({
    title: "填彩云天气钥匙",
    message: "把彩云天气的 API 钥匙（token）粘贴进来。只存在这台手机上。",
    placeholder: "彩云钥匙",
    obscureText: true,
    confirmLabel: "保存",
    cancelLabel: "取消",
  })
  const v = String(t || "").trim()
  if (!v) { await Dialog.alert({ title: "没改", message: "刚才没填，原来的没动。" }); return }
  saveToken(v)
  const info: any = await buildInfo()
  Widget.reloadAll()
  await Dialog.alert({ title: "钥匙存好了", message: "现在：" + info.city + " " + info.temp + " " + info.cond })
}

async function main() {
  if (!hasToken()) await fillKey()
  while (true) {
    const i = await Dialog.actionSheet({
      title: "青蛙天气",
      message: "青蛙图：手机里 " + localCount() + "/" + totalCount() + " 张\n彩云钥匙：" + (hasToken() ? "已填" : "还没填"),
      cancelButton: true,
      actions: [
        { label: "预览小号" },
        { label: "预览中号" },
        { label: "刷新桌面上的小组件" },
        { label: "换彩云钥匙" },
      ],
    })
    if (i === 0) await Widget.preview({ family: "systemSmall" })
    else if (i === 1) await Widget.preview({ family: "systemMedium" })
    else if (i === 2) { Widget.reloadAll(); await Dialog.alert({ message: "已经让桌面小组件刷新了。" }) }
    else if (i === 3) await fillKey()
    else break
  }
  Script.exit()
}

main()
