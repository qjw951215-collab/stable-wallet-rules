# Bybit、Krak 和 Bitget Wallet 固定节点规则

适用于包含 🇨🇳 Taiwan 01 的 Nexitally 订阅。仅在所在地及账户允许使用相关服务时启用。台湾节点是初始选择，未实测延迟或出口稳定性。

## Stash

下载 [wallet.stoverride](wallet.stoverride)，在 Stash 的覆写页面从本地文件导入并启用。保留原订阅，使用规则模式。若仓库公开，也可以从以下 URL 导入并更新。

`https://raw.githubusercontent.com/qjw951215-collab/stable-wallet-rules/main/wallet.stoverride`

Stash 默认将覆写规则插到原规则之前。重新打开应用，在请求记录中核对 Taiwan 01。若节点改名或消失，请先停用相关应用并检查配置，Stash 版没有 JS 的缺失节点阻断逻辑。

## Clash Verge Rev

在订阅页面右键原订阅，打开扩展脚本（Script），将 override.js 全文粘贴并保存。启用规则模式，重新加载订阅。在连接面板确认目标域名经过 Taiwan 01。切换前先关闭相关应用，避免沿用旧连接。

脚本将 26 条规则置顶。目标节点缺失时匹配流量会被拒绝。要换节点，请修改脚本中的 node 为订阅里一个实际节点的完整名称。

## 其他导入方式

以下文件与脚本任选一种使用。

- prepend.yaml 用于支持 prepend、append、delete 的订阅规则编辑器。节点缺失可能导致配置加载失败。
- rules.yaml 是 Mihomo classical 类型的规则集。将其放入配置目录后合并以下配置，将 RULE-SET 放在原有规则前面，保留其余规则。

```yaml
rule-providers:
  wallet:
    type: file
    behavior: classical
    path: ./rules.yaml
rules:
  - RULE-SET,wallet,🇨🇳 Taiwan 01
```

Krak 按 Kraken 的支付应用处理。共享域名也会影响 Kraken 与 Bitget 交易所。第三方 RPC、DApp 和未列出的域名仍走原规则。固定节点无法防止供应商轮换公网 IP。需要同一公网 IP 时请使用经验证的静态出口。
