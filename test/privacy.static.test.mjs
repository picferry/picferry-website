// 从构建产物验证政策正文与导航；只读本地文件，使用 Node 内建测试模块。
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const site = 'https://picferry.jqknono.com';
const locales = [
  {
    lang: 'zh-CN', prefix: '', title: '隐私政策',
    sections: ['你的选择', '已收集个人信息清单', '第三方共享清单', '存储期限与安全', '撤回、删除和查阅', '联系与未成年人', '网站访问'],
    facts: [
      /2026-12-24/, /HarmonyOS、Android、iOS、Windows、macOS、Linux 和 Web/, /同意后才加载已保存的云连接/, /应用内购买/,
      /离线示例/, /8 张风景照片和 2 段示例视频/, /新建账号默认关闭保存密码/, /Asset Store/,
      /iCloud/, /小米/, /vivo/, /OPPO/, /Cookie 和令牌/, /前台每 120 秒/, /GET_NETWORK_INFO/,
      /运营者不通过自有服务器中转/, /所选账号区域适用的服务规则/, /撤回同意并清除账号数据/, /已保存密码/, /外部自选文件保留/, /云端原件/,
      /删除示例副本只影响本机/, /MediaStore/, /完全访问照片/, /普通网页存储/, /系统安全存储/,
      /未满 14 周岁/, /15 个工作日/, /监护人/, /阿里云 ESA/, /IP 地址/, /Google Fonts/, /邮箱支持/,
    ],
  },
  {
    lang: 'en', prefix: '/en', title: 'Privacy Policy',
    sections: ['Your choices', 'Personal information collected', 'Sharing with third parties',
      'Storage and security', 'Withdrawal, deletion and access', 'Contact and children', 'Website visits'],
    facts: [
      /2026-12-24/, /HarmonyOS, Android, iOS, Windows, macOS, Linux/, /Only after you agree/, /In-app purchases/,
      /offline samples/, /eight landscape photos and two videos/, /Saving passwords is off for new accounts/,
      /Asset Store/, /iCloud/, /Xiaomi/, /vivo/, /OPPO/, /cookies and tokens/, /120 seconds/,
      /GET_NETWORK_INFO/, /does not route your account information/, /privacy policy for your account region/, /Withdraw consent and clear account data/,
      /Deleting a demo copy only affects local samples/, /MediaStore/, /full Photos access/,
      /regular web storage/, /system secure storage/, /children under 14/,
      /external files remain/, /cloud originals/, /15 working days/, /guardian/, /Alibaba Cloud ESA/,
      /IP address/, /Google Fonts/, /Email support/,
    ],
  },
];

async function page(route) {
  return readFile(new URL(`../dist${route}index.html`, import.meta.url), 'utf8');
}

function text(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function body(html) {
  const content = html.match(/<div class="sl-markdown-content">([\s\S]*?)<\/main>/);
  assert.ok(content, '构建产物包含 Starlight 正文');
  return content[1];
}

function hasLink(html, href) {
  assert.ok(html.includes(`href="${href}"`), `包含链接 ${href}`);
}

for (const locale of locales) {
  const route = `${locale.prefix}/privacy/`;

  test(`${locale.lang}：隐私政策静态页面具有标题、语言、规范地址与联系方式`, async () => {
    const html = await page(route);
    assert.ok(html.includes(`lang="${locale.lang}"`));
    assert.ok(html.includes(`<link rel="canonical" href="${site}${route}"`));
    assert.equal(text(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)[1]), locale.title);
    const content = body(html);
    assert.match(content, /href="mailto:[^"]+@jqknono\.com"/);
    hasLink(content, `${site}/privacy/`);
    assert.match(text(content), /jqknono/);
    for (const domain of ['fonts.googleapis.com', 'fonts.gstatic.com']) {
      assert.ok(content.includes(domain), `披露网站字体请求 ${domain}`);
    }
  });

  test(`${locale.lang}：构建后的政策正文包含已核实的数据处理及清理边界`, async () => {
    const content = body(await page(route));
    const headings = [...content.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map((match) => text(match[1]));
    assert.deepEqual(headings, locale.sections);
    const copy = text(content);
    assert.match(copy, /武汉市东湖新技术开发区迪米特网络科技工作室（个体工商户）/);
    for (const fact of locale.facts) assert.match(copy, fact);
  });

  test(`${locale.lang}：安全页正文、侧栏与政策页按语言互相连通`, async () => {
    const securityRoute = `${locale.prefix}/security/`;
    const privacy = await page(route);
    const security = await page(securityRoute);
    hasLink(body(privacy), securityRoute);
    hasLink(body(security), route);
    for (const html of [privacy, security, await page(`${locale.prefix}/download/`)]) {
      const sidebar = html.match(/<nav class="sidebar\b[^>]*>([\s\S]*?)<\/nav>/);
      assert.ok(sidebar, '复用 Starlight 侧栏');
      hasLink(sidebar[1], route);
      hasLink(sidebar[1], securityRoute);
      assert.ok(text(sidebar[1]).includes(locale.title));
    }
  });
}
