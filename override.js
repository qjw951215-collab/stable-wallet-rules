// Clash Verge Rev 订阅扩展脚本。节点名须与订阅完全一致。
function main(config) {
  const node = "🇨🇳 Taiwan 01";
  const matches = [
    "DOMAIN-SUFFIX,bybit.eu",
    "DOMAIN,bybit.ada.support",
    "DOMAIN,bybit-exchange.github.io",
    "DOMAIN-SUFFIX,bitget.com",
    "DOMAIN-SUFFIX,bybit.biz",
    "DOMAIN-SUFFIX,bybit.cloud",
    "DOMAIN-SUFFIX,bybit.com",
    "DOMAIN-SUFFIX,bybit-global.com",
    "DOMAIN-SUFFIX,bybitglobal.com",
    "DOMAIN-SUFFIX,kraken.com",
    "DOMAIN-SUFFIX,bycsi.com",
    "DOMAIN-SUFFIX,bybitglobal.net",
    "DOMAIN-SUFFIX,bybitapp.com",
    "DOMAIN-SUFFIX,bybitcdn.com",
    "DOMAIN-SUFFIX,bytick.com",
    "DOMAIN-SUFFIX,byapis.com",
    "DOMAIN-SUFFIX,krak.app",
    "DOMAIN-SUFFIX,krak.com",
    "DOMAIN-SUFFIX,kraken.app",
    "DOMAIN-SUFFIX,kraken.tech",
    "DOMAIN-SUFFIX,krakenstatic.com",
    "DOMAIN-SUFFIX,bitgetwallet.com",
    "DOMAIN-SUFFIX,bitkeep.com",
    "DOMAIN-SUFFIX,bitkeep.org",
    "DOMAIN-SUFFIX,bitkeep.io",
    "DOMAIN-SUFFIX,bitgetimg.com",
    "DOMAIN-SUFFIX,bgwapi.io",
    "DOMAIN-SUFFIX,bitkeep.vip",
    "DOMAIN-SUFFIX,bitgetwallet.io",
    "DOMAIN-SUFFIX,bybit.tr",
    "DOMAIN-SUFFIX,bybit.kz",
    "DOMAIN-SUFFIX,bybitgeorgia.ge",
    "DOMAIN-SUFFIX,bybit.ae",
    "DOMAIN-SUFFIX,bybit.id",
    "DOMAIN,bkcode.vip",
    "DOMAIN,newshare.bwb.global",
    "DOMAIN,static.bgbstatic.com",
    "DOMAIN,web3.bitget.site",
    "DOMAIN,dt0q2gt1jpyrq.cloudfront.net",
    "DOMAIN,bybit.onelink.me",
    "DOMAIN,payward.com",
    "DOMAIN,www.payward.com"
  ];
  const found = (config.proxies || []).some(p => p.name === node);
  const target = found ? node : "REJECT";
  const pinned = matches.map(rule => rule + "," + target);
  const rest = (config.rules || []).filter(rule =>
    !matches.some(match => rule.startsWith(match + ",")));
  config.rules = pinned.concat(rest);
  return config;
}
