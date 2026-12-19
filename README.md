# Stash 钱包分流

先导入自己的机场订阅。以下两份覆写只启用一份。

### 通用版（建议 Stash 5.1 及以上）

~~~text
https://raw.githubusercontent.com/qjw951215-collab/stable-wallet-rules/stash/wallet-auto.stoverride
~~~

1. 在 **覆写 → ＋ → 从 URL 下载** 中粘贴上方地址，启用覆写，使用规则模式。
2. 打开策略组 **钱包固定 · TW**，选定一个具体节点。通用版按名称筛选台湾、台北、Taiwan、TW 等候选项，不会按延迟自动切换，也无法仅凭名称核实实际出口。
3. 若同时使用 [Stash-Cards](https://github.com/qjw951215-collab/Stash-Cards)，三张钱包卡读取这个组。卡片只负责检测，实际分流由覆写控制。

### 指定节点版

仅当订阅中有完整名称为 `🇨🇳 Taiwan 01` 的节点时使用。导入方法同上。此版本直接指定节点，不创建「钱包固定 · TW」组。**两版只启用一份。**

~~~text
https://raw.githubusercontent.com/qjw951215-collab/stable-wallet-rules/stash/wallet.stoverride
~~~

## 验证

重新连接后，在 Stash 连接记录中确认三个服务命中规则且最终节点一致。固定节点不能保证公网 IP 不变。
