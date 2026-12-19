# Stash 钱包分流

先导入自己的机场订阅。

### 通用版（建议 Stash 5.1 及以上）

~~~text
https://raw.githubusercontent.com/qjw951215-collab/stable-wallet-rules/stash/wallet-auto.stoverride
~~~

1. 在 **覆写 → ＋ → 从 URL 下载** 中粘贴上方地址，启用覆写，使用规则模式。
2. 打开 **wallet** 策略组，手动选择一个节点。组内自动收录当前配置加载的全部节点，不限地区，不会按延迟自动切换。旧版升级后请重新选择，订阅更新后请确认所选节点仍可用。
3. 若同时使用 [Stash-Cards](https://github.com/qjw951215-collab/Stash-Cards)，请确认钱包卡读取的策略组名称为 `wallet`。卡片只负责检测，实际分流由覆写控制。

## 验证

重新连接后，在 Stash 连接记录中确认三个服务命中规则且最终节点一致。固定节点不能保证公网 IP 不变。
