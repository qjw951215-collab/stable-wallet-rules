# Bybit、Krak 和 Bitget Wallet 固定节点规则

[项目与订阅总目录](https://github.com/qjw951215-collab/OpenClash-Loon-Rules#项目与订阅总目录) / 规则源 · 钱包 · [Loon 整合版](https://github.com/qjw951215-collab/Loon-Rules)

Configurable wallet traffic routing rules for Shadowrocket, Stash, Clash Verge Rev and Mihomo. Routing does not guarantee a static IP or account availability.


让三个服务匹配到的域名共用一个手动选定的节点，减少自动测速引起的出口切换。请先在客户端导入自己的机场订阅，再按下表选择一种方式。**不用把机场链接、令牌或节点密码发给任何人。**

| 客户端 | 使用哪个文件 | 首次设置 |
| --- | --- | --- |
| [Shadowrocket（小火箭）](#shadowrocket) | `wallet.srmodule` | 默认跟随首页，可手动选节点 |
| [Stash](#stash) | [wallet-auto.stoverride](https://github.com/qjw951215-collab/stable-wallet-rules/blob/stash/wallet-auto.stoverride) | 在 `wallet` 组手动选节点 |
| [Clash Verge Rev](#clash-verge-rev) | [override.js](override.js) | 修改脚本中的 `node` |
| [Mihomo 等](#其他导入方式) | [rules.yaml](rules.yaml) 或 [prepend.yaml](prepend.yaml) | 在配置中指定节点 |

**固定节点不能保证公网 IP 不变。** 服务商仍可能轮换出口。请根据所在地和账户适用的服务条款选择节点。台湾仅为示例地区。

## Shadowrocket

复制以下模块地址。请在「配置」中添加模块，保留首页原有的机场订阅。

~~~text
https://raw.githubusercontent.com/qjw951215-collab/stable-wallet-rules/shadowrocket/wallet.srmodule
~~~

1. 进入 **配置 → 模块 → ＋**，粘贴上方地址并下载。旧版用户请先停用旧模块，换用上方新地址。以后直接刷新新模块。
2. 启用模块，将「全局路由」设为「配置」。在模块的 **编辑参数 → 固定出口** 中确认值为 `钱包手选`。旧版若保留了节点名或 `REJECT`，需手动改为 `钱包手选` 才会使用分组。
3. **默认跟随首页**。「钱包手选」默认选中 `PROXY`，无需另选节点。要固定出口，在组内点选具体节点。要恢复跟随，选回 `PROXY`。旧版若保留了 `REJECT`，请手动切换。
4. 重新连接，按[验证步骤](#验证与排查)核对实际出口。换节点前先关闭相关应用，再回到同一分组选择。

**直接指定节点**　如果看不到分组，或希望按名称指定，在「固定出口」里填入本机节点全名（例如 `TW 02`），保存并重新连接。此时分组选择无效。名称需唯一，并保留空格和符号。含英文逗号时建议用分组点选。

## Stash

### 通用版（建议 Stash 5.1 及以上）

~~~text
https://raw.githubusercontent.com/qjw951215-collab/stable-wallet-rules/stash/wallet-auto.stoverride
~~~

1. 在 **覆写 → ＋ → 从 URL 下载** 中粘贴上方地址，启用覆写，使用规则模式。
2. 打开 **wallet** 策略组，手动选择一个节点。组内自动收录当前配置加载的全部节点，不限地区，不会按延迟自动切换。旧版升级后请重新选择，订阅更新后请确认所选节点仍可用。
3. 若同时使用 [Stash-Cards](https://github.com/qjw951215-collab/Stash-Cards)，请确认钱包卡读取的策略组名称为 `wallet`。卡片只负责检测，实际分流由覆写控制。

## 验证与排查

关闭相关应用后重新连接代理，分别打开三个服务。在 Shadowrocket 的「数据」请求记录或 Stash 的连接记录中，查找 `bybit.com`、`krak.app`、`kraken.com`、`web3.bitget.com` 等实际请求，确认命中规则且最终节点一致。只看首页选中的节点无法确认分流结果。

| 遇到的问题 | 处理方法 |
| --- | --- |
| 小火箭显示 REJECT | 将「固定出口」设为「钱包手选」，在组内选择 PROXY 或具体节点后重新连接 |
| Stash 组为空 | 确认当前配置已加载节点、覆写已启用，且其他配置没有同名 `wallet` 组 |
| 请求走了其他节点 | 检查路由模式、重名节点及优先命中的其他规则，关闭重复模块或覆写 |
| 更新后节点改名或被删除 | 先暂停使用相关应用，重新填写参数或选择节点。节点失效时不保证自动阻断 |
| 节点没变但 IP 变了 | 向服务商确认是否提供静态独享出口 |

**更新与停用**　远程导入的模块或覆写可在原条目刷新。更新后重新核对节点。需要恢复原分流时，先关闭相关应用，停用对应模块或覆写并重新连接。手动复制的脚本和本地规则文件需自行更新。

## Clash Verge Rev

在订阅页面右键原订阅，打开扩展脚本（Script），将 override.js 全文粘贴并保存。启用规则模式，重新加载订阅。在连接面板确认目标域名经过指定节点。切换前先关闭相关应用，避免沿用旧连接。

脚本将钱包规则置顶。目标节点缺失时匹配流量会被拒绝。要换节点，请修改脚本中的 node 为订阅里一个实际节点的完整名称。

## 其他导入方式

以下文件与脚本任选一种使用。

- prepend.yaml 用于支持 prepend、append、delete 的订阅规则编辑器。节点缺失可能导致配置加载失败。
- rules.yaml 是 Mihomo classical 类型的规则集。将示例中的节点名换成自己的实际节点名，把文件放入配置目录后合并以下配置，将 RULE-SET 放在原有规则前面，保留其余规则。

```yaml
rule-providers:
  wallet:
    type: file
    behavior: classical
    path: ./rules.yaml
rules:
  - RULE-SET,wallet,🇨🇳 Taiwan 01
```

## 规则范围

当前共 41 条。主分支的 `rules.yaml`、`prepend.yaml`、`override.js` 和 Stash 兼容副本，与 stash、shadowrocket 分支使用相同的域名表。整合版经 Loon-Rules 同步到 OpenClash-Loon-Rules。已用整合版时只需更新 `02-wallet` 规则集，不要叠加第二个同名策略组。

- Bitget Wallet 覆盖[开放接口](https://web3.bitget.com/en/docs/authentication)、[应用跳转](https://web3.bitget.com/en/docs/configuration/deeplink)、[资源和分享链接](https://web3.bitget.com/en/wallet-download)及[代币图标](https://web3.bitget.com/en/docs/market/token)。CloudFront 仅匹配文档中的具体主机。
- Bybit 覆盖[各地区的品牌域名](https://bybit-exchange.github.io/docs/v5/guide)和[行情连接](https://bybit-exchange.github.io/docs/v5/ws/connect)。[下载页](https://www.bybit.com/en/download/)的跳转只匹配 `bybit.onelink.me`。
- Krak 的登录、下载和支持域名由 `kraken.com` 和 `krak.app` 的后缀规则覆盖。[官方支持页](https://support.krak.app/)链接的 Payward 官网按 payward.com 后缀匹配，包含所有子域名。这是扩大分流范围，不能据此认定 App 的登录或付款接口已全部覆盖。

验证时查看实际请求的主机名和命中策略。共享平台不按品牌关键词或整片 CDN 匹配。

Krak 按 Kraken 的支付应用处理。共享域名也会影响 Kraken 与 Bitget 交易所。第三方 RPC、DApp 和未列出的域名仍走原规则。固定节点无法防止供应商轮换公网 IP。需要同一公网 IP 时请使用经验证的静态出口。


## 支持项目 / Support this project

如果这个项目为你节省了时间、解决了实际问题，欢迎自愿请维护者喝杯咖啡，支持项目后续工作，包括钱包域名规则更新及兼容性核对。每一份鼓励都能让持续维护多一份动力。

| 支付宝 | 微信支付 |
| :---: | :---: |
| <a href="https://raw.githubusercontent.com/qjw951215-collab/Solar-Multi-Model-MCP/main/docs/assets/support/alipay.jpg"><img src="https://raw.githubusercontent.com/qjw951215-collab/Solar-Multi-Model-MCP/main/docs/assets/support/alipay.jpg" alt="支付宝自愿赞赏二维码" width="180"></a> | <a href="https://raw.githubusercontent.com/qjw951215-collab/Solar-Multi-Model-MCP/main/docs/assets/support/wechat.jpg"><img src="https://raw.githubusercontent.com/qjw951215-collab/Solar-Multi-Model-MCP/main/docs/assets/support/wechat.jpg" alt="微信自愿赞赏二维码" width="180"></a> |
| [查看原图](https://raw.githubusercontent.com/qjw951215-collab/Solar-Multi-Model-MCP/main/docs/assets/support/alipay.jpg) | [查看原图](https://raw.githubusercontent.com/qjw951215-collab/Solar-Multi-Model-MCP/main/docs/assets/support/wechat.jpg) |

**赞赏完全自愿。** 本仓库现有免费功能和使用方式保持不变，是否赞赏不影响下载、订阅或更新，也不承诺额外服务。感谢每一位使用、反馈和支持此项目的朋友！

### 反馈与 Star / Feedback

如果项目对你有帮助，欢迎在仓库右上角点击 ⭐ Star，方便之后找到更新。If this project helps, consider starring it. [反馈问题 / Issues](https://github.com/qjw951215-collab/stable-wallet-rules/issues) 时请不要附上账号、密码或私有订阅地址。

**相关项目 / Related projects：** [Stash-Cards](https://github.com/qjw951215-collab/Stash-Cards)
