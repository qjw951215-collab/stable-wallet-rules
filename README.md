# OpenClash 钱包分流

Bybit、Krak 和 Bitget Wallet 共用 `wallet` 手选组。组内自动收录当前配置中的节点和代理提供者（proxy-providers）提供的节点，不限地区。请保留自己的机场订阅。

## 导入覆写模块

使用支持 `[YAML]` 数组追加和前置语法的 OpenClash 版本及 Mihomo 内核。请先确认没有同名的 `wallet` 节点或策略组。

1. 打开 **服务 → OpenClash → 运行状态 → 覆写模块 → 添加新模块 → 订阅链接**。
2. 名称填 `wallet`，粘贴下面的地址，保存并打开模块开关。只添加一次。

```text
https://raw.githubusercontent.com/qjw951215-collab/stable-wallet-rules/openclash/wallet.conf
```

3. 重启 OpenClash，使用规则模式。在控制面板的代理页面打开 **wallet**，选一个具体节点。订阅更新后请确认所选节点仍可用。
4. 重新打开应用，在连接记录里检查 bybit.com、krak.app、web3.bitget.com 等请求的策略链和最终节点。

模块将 26 条规则放在原有规则之前，并在原有策略组后追加手选组。共享域名也可能影响 Kraken 和 Bitget 交易所。固定节点无法保证公网 IP 不变。

停用时关闭模块并重启 OpenClash。
