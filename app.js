(function () {
  'use strict';

  const APP_VERSION = '1.3.7';
  const FALLBACK_CHANGELOG = [
    {
      version: '1.3.7',
      date: '2026-12-24',
      items: [
        "增量同步新皮肤立绘：半身 +2 张 / 全身 +2 张（含「黛比&玛莲 (CLEAR & FAIL)」「希瑟拉 (DIEIN)」等）",
        "新增装扮（真实游戏资源）：铭牌边框 +19 款、人物背景板 +19 张、队伍大厅背景 +18 张、玩家头像 +22 枚（含「希瑟拉 (DIEIN) 边框」「黛比&玛莲 (CLEAR & FAIL) 边框」「希瑟拉 (DIEIN) 背景」「黛比&玛莲 (CLEAR & FAIL) 背景」等）",
      ],
    },
    {
      version: '1.3.6',
      date: '2026-12-19',
      items: [
        "更新新版本素材2026年12月19日",
      ],
    },
    {
      version: '1.3.5',
      date: '2026-12-19',
      items: [
        "新增装扮（真实游戏资源）：铭牌边框 +1 款、人物背景板 +1 张、队伍大厅背景 +2 张、玩家头像 +3 枚（含「圣战英杰 艾丝蒂尔边框」「圣战英杰 艾丝蒂尔背景」「窗外的圣诞夜队伍格背景」「圣战英杰 艾丝蒂尔队伍格背景」等）",
      ],
    },
    { version: APP_VERSION, date: '2026-12-05', items: ['加载连排新增可选的 4 号位，支持一至四人预览、透明 PNG 导出和搭配分享图。'] },
    {
      version: '1.3.3',
      date: '2026-12-05',
      items: [
        "例行同步最新客户端增量资源与前端细节优化",
      ],
    },
    {
      version: '1.3.2',
      date: '2026-12-05',
      items: [
        "UI更新",
      ],
    },
    {
      version: APP_VERSION,
      date: '2026-12-05',
      items: ['恢复加载连排的紧凑间距调节，默认 −18px。预览可取消卡片高亮。'],
    },
    {
      version: '1.3.0',
      date: '2026-12-05',
      items: ["更新装扮编辑界面，素材名称统一居中，支持撤销、重做与按号位锁定随机素材。", "全身立绘缩放上限提高至 320%，点击预览工具栏的铅笔进入立绘编辑。", "加载连排改用非负间距，预览、透明 PNG 与搭配分享图共用同一排列。", "队伍大厅默认名字字号调整为 18px。"],
    },
    {
      version: '1.2.1',
      date: '2026-11-28',
      items: [
        "新增装扮（真实游戏资源）：铭牌边框 +1 款、人物背景板 +1 张、队伍大厅背景 +1 张、玩家头像 +4 枚（含「弥莎边框」「弥莎背景」「弥莎队伍格背景」「弥莎 惨了~」等）",
        "同步最新官方简中本地化词典，补全/校准 1 项素材中文译名",
      ],
    },
    {
      version: '1.2.0',
      date: '2026-11-25',
      items: [
        '接入真实游戏资源「23 种全武器图标 + 16 枚现役核心潜能 + 4 大副系潜能组」高清贴图，切换实验体自动匹配本命武器并支持自由混搭',
        '新增模式「02 · 加载连排（三人小队）」：1:1 复刻正式加载界面 3 人铭牌紧凑并排与 01～08 队标高亮，支持直接点选/拖拽任意队员立绘、高清透明导出与三人搭配清单图',
        '新增「★ 我的收藏夹」：支持将调好的角色铭牌一键存入浏览器本地衣柜，可随时载入单人铭牌或一键填入三人连排任意号位，支持覆盖、改名与删除',
        '修复「◎ 定位」按钮计算偏移导致跳到底部的问题（现可精准居中定位到当前实验体/装扮），优化边框 4 列高视窗丝滑滚轮手感，并按需精简筛选标签为「全部 / 电竞战队包」与「排位/比赛/掉宝」',
      ],
    },
    {
      version: '1.1.6',
      date: '2026-11-25',
      items: [
        '界面视觉全面焕新：毛玻璃顶栏、现代胶囊拨杆开关、定制圆环滑块、暗色渐变缩略图底槽与选中项右上角「✓」角标',
        '新增「当前已选装扮速览条」：实时展示实验体/皮肤、边框、背景、头像缩略图与名称，点击任一卡片即可平滑定位至对应素材区',
        '素材库新增「电竞战队 / 排位冠军 / 联动限定 / 兔女郎女仆 / 周年节日」一键分类筛选胶囊与「◎ 定位已选」快捷按钮',
        '预览区新增「默认 / 暗场 / 纯白 / 透明格」4 种舞台底衬独立切换，头衔名新增 6 枚实机常用预设色点，并上线「✦ 随机搭配」灵感按钮',
      ],
    },
    {
      version: '1.1.5',
      date: '2026-11-25',
      items: [
        '精准校准全部 150 张队伍大厅背景逐图边缘裁切框（消除部分 S11/三周年/皮肤背景顶部 4～6px 与左侧 2px 残留黑边），并为半透明「默认队伍格背景」补齐深色底衬',
        '补全最后 18 枚早期排位段位标志中文名，全库 2,740 项素材中文命中率达 100.0%',
        '角色铭牌左上武器图标升级为纯白矢量双剑（修复手机 iOS/Android 变成彩色 Emoji ⚔️ 的问题），新增「左下头像」显隐开关与超长皮肤名自动缩字防撞头像机制',
        '队伍大厅支持直接点击预览卡片秒切编辑号位，并补齐导出图立绘/头像立体阴影与离屏解码缓存加速',
      ],
    },
    {
      version: '1.1.4',
      date: '2026-11-25',
      items: [
        '全面完成手机端 UI 响应式适配：双行紧凑顶栏、防 iOS 输入框自动放大、单列大触控滑块、底部全面屏安全区留白及「放大预览 / 恢复分屏」一键切换',
        '角色铭牌与队伍大厅双模式实装等比自适应画布缩放盒，4 人队伍大厅在手机竖屏下亦可完整同屏等比预览、字号零变形',
        '角色铭牌新增手机端单指拖拽移动立绘、双指捏合缩放立绘（120fps 原位丝滑更新），并兼容微信/QQ 内置浏览器长按保存高清原图与搭配分享图',
      ],
    },
    {
      version: '1.1.3',
      date: '2026-11-25',
      items: [
        '修复「✦ 生成搭配图」时左侧角色铭牌 / 上方队伍大厅因 Canvas 宽高属性读取兼容问题未绘制导致显示空白的 Bug，并放大右侧边框缩略图细节局部',
      ],
    },
    {
      version: '1.1.2',
      date: '2026-11-25',
      items: [
        '新增「✦ 生成搭配图」一键分享功能：支持将当前角色铭牌或队伍大厅合成为带缩略图与官方中文名称清单（实验体/皮肤、铭牌边框、背景板、玩家头像、字体及潜能参数）的高清搭配分享卡',
        '搭配分享图弹窗支持「清爽白卡 / 深邃黑卡」双底色实时切换，并支持一键复制分享图到 QQ/微信剪贴板或下载 PNG',
      ],
    },
    {
      version: '1.1.1',
      date: '2026-11-25',
      items: [
        '修复单人角色半身与全身立绘默认中心点偏低导致人物下沉「凹进去」及左肩露边的问题（半身校准至 Y=38.0%、宽 96.0%，全身校准至 Y=42.0%、宽 84.0%），恢复挺拔饱满实机站位',
        '修复角色微调面板中「半身立绘偏移 / 半身立绘缩放」标题文字被两端对齐撑开间距的排版问题',
      ],
    },
    {
      version: '1.1.0',
      date: '2026-11-25',
      items: [
        '修复导出高清 PNG 时角色半身立绘与右下双行文字相对预览下移错位的问题，预览与导出实现 1:1 零误差重合',
        '角色半身立绘默认缩放调整为约 90% 黄金比例（宽 94%、高 46%），彻底消除窄立绘右侧露边问题',
        '初始默认选中实验体切换为「俞岷」',
        '队伍大厅新增常驻「名字字号 + 一键同步字号到全队」快捷栏，调好一个号位即可秒同步全队字号',
        '新增顶栏版本号与「更新日志」弹窗，并实装 version.json 自动版本检测与免手动清缓存无感刷新机制',
      ],
    },
    {
      version: '1.0.3',
      date: '2026-11-25',
      items: [
        '修复外网字体阻塞导致导出卡顿问题，新增顶栏「复制图片」一键写入系统剪贴板功能',
        '定名「卢米亚铭牌工坊」，全量 2,740 项素材无损透明转码为高画质 WebP 并上线 Cloudflare Pages',
      ],
    },
    {
      version: '1.0.2',
      date: '2026-11-25',
      items: [
        '角色铭牌与队伍大厅双模式新增 11 款预设中韩电竞/书法字体及自定义本机字体支持',
        '按 S5 · DAEJEON CYBERS 与 S11 · CNJ 官方凹槽校准队伍名字牌对称中轴（X=50.0%, Y=52.3%, 统一最小宽度 38.6%）',
        '修复点选实验体/头像/边框时列表滚动条回顶问题，改为原位高亮与流式续载',
      ],
    },
    {
      version: '1.0.1',
      date: '2026-11-24',
      items: [
        '重导出全部 296 款边框与 297 张人物背景至 Unity 原生 280×512 满画布，根治半截框与异形边框错位，剔除特效散件',
        '默认主题切换为清爽日间模式，修复潜能下拉框文字裁切，微调面板默认收起并将滑块设为 0% 偏移居中基准',
      ],
    },
  ];

  const EXTRACTED_RAW = window.ER_EXTRACTED_ASSETS || null;
  const USE_EXTRACTED = Boolean(
    EXTRACTED_RAW &&
    Object.values(EXTRACTED_RAW).some((arr) => Array.isArray(arr) && arr.length > 0)
  );
  const RAW_ASSET = (USE_EXTRACTED ? EXTRACTED_RAW : window.ER_ASSETS) || {};
  const META = (USE_EXTRACTED && window.ER_ASSET_META) || { baseDir: 'extracted_assets', labels: {}, characters: {}, teamBgCrops: {} };
  const LABELS = META.labels || {};
  const CHAR_META = META.characters || {};
  const TEAM_BG_CROPS = META.teamBgCrops || {};
  const WEAPONS = Array.isArray(META.weapons) ? META.weapons : [];
  const CORE_TRAITS = Array.isArray(META.coreTraits) ? META.coreTraits : [];
  const TRAIT_GROUPS = META.traitGroups || {};

  function findCharMeta(charKey) {
    if (!charKey) return null;
    return CHAR_META[charKey] || Object.values(CHAR_META).find((c) => c.token?.toLowerCase() === String(charKey).toLowerCase()) || null;
  }

  function charWeaponKeys(charKey) {
    const cm = findCharMeta(charKey);
    return Array.isArray(cm?.weapons) && cm.weapons.length ? cm.weapons : ['Arcana'];
  }

  function defaultWeaponForChar(charKey) {
    return charWeaponKeys(charKey)[0] || (WEAPONS[0]?.key || 'Arcana');
  }

  const LEGACY_GROUP_TO_CORE = {
    havoc: '7000401',
    chaos: '7300101',
    fort: '7100101',
    support: '7200301',
  };

  function resolveWeaponInfo(r) {
    const key = r.weaponKey || defaultWeaponForChar(r.characterKey);
    return WEAPONS.find((w) => w.key === key) || WEAPONS.find((w) => w.key === defaultWeaponForChar(r.characterKey)) || WEAPONS[0] || null;
  }

  function resolveCoreTraitInfo(r) {
    const wanted = r.coreTrait || LEGACY_GROUP_TO_CORE[r.primaryTrait] || '7300101';
    return CORE_TRAITS.find((t) => t.key === wanted) || CORE_TRAITS[0] || null;
  }

  function resolveSubTraitInfo(r) {
    const key = r.subTrait || 'havoc';
    const g = TRAIT_GROUPS[key];
    const fallbackNames = { havoc: '破坏', chaos: '混沌', fort: '抵抗', support: '支援' };
    return g ? { key, file: g.file, name: g.name } : { key, file: '', name: fallbackNames[key] || '破坏' };
  }

  function getTeamBgCrop(file, fallbackW = 322, fallbackH = 684) {
    const rec = file && TEAM_BG_CROPS[file];
    if (Array.isArray(rec) && rec.length >= 6) {
      return { x0: rec[0], y0: rec[1], cw: rec[2], ch: rec[3], tw: rec[4], th: rec[5] };
    }
    return {
      x0: fallbackW * (8 / 322),
      y0: fallbackH * (2 / 684),
      cw: fallbackW * (282 / 322),
      ch: fallbackH * (640 / 684),
      tw: fallbackW,
      th: fallbackH,
    };
  }

  function teamBgInlineStyle(file) {
    const c = getTeamBgCrop(file);
    const leftPct = -((c.x0 / c.cw) * 100);
    const topPct = -((c.y0 / c.ch) * 100);
    const widthPct = (c.tw / c.cw) * 100;
    const heightPct = (c.th / c.ch) * 100;
    return `left:${leftPct.toFixed(3)}%;top:${topPct.toFixed(3)}%;width:${widthPct.toFixed(3)}%;height:${heightPct.toFixed(3)}%;`;
  }

  let _measureCtx = null;
  function measureFitFontPx(text, maxPxWidth, basePx, minPx, weight, fontFamily) {
    const str = String(text || '');
    if (!str || maxPxWidth <= 10) return basePx;
    if (!_measureCtx) {
      _measureCtx = document.createElement('canvas').getContext('2d');
    }
    let px = basePx;
    _measureCtx.font = `${weight} ${px}px ${fontFamily}`;
    while (px > minPx && _measureCtx.measureText(str).width > maxPxWidth) {
      px = Math.max(minPx, Math.round((px - 0.5) * 10) / 10);
      _measureCtx.font = `${weight} ${px}px ${fontFamily}`;
    }
    return px;
  }

  const WEAPON_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/><path d="M9.5 17.5L21 6V3h-3L6.5 14.5"/><path d="M11 19l-6-6"/><path d="M8 16l-4 4"/><path d="M5 21l-2-2"/></svg>`;

  const FOLDERS = USE_EXTRACTED
    ? {
        teamBackgrounds: `${META.baseDir || 'extracted_assets'}/teamBackgrounds`,
        avatars: `${META.baseDir || 'extracted_assets'}/avatars`,
        borders: `${META.baseDir || 'extracted_assets'}/borders`,
        characterBackgrounds: `${META.baseDir || 'extracted_assets'}/characterBackgrounds`,
        characterPortraits: `${META.baseDir || 'extracted_assets'}/characterPortraits`,
        halfSkins: `${META.baseDir || 'extracted_assets'}/halfSkins`,
        fullSkins: `${META.baseDir || 'extracted_assets'}/fullSkins`,
        weapons: `${META.baseDir || 'extracted_assets'}/weapons`,
        traits: `${META.baseDir || 'extracted_assets'}/traits`,
      }
    : {
        teamBackgrounds: '队伍格背景',
        avatars: '头像',
        borders: '边框',
        characterBackgrounds: '人物背景',
        characterPortraits: '实验体头像',
        halfSkins: 'Half皮肤',
        fullSkins: 'Full皮肤',
        weapons: 'extracted_assets/weapons',
        traits: 'extracted_assets/traits',
      };

  // ==================== 字体预设库（含离线系统字体与在线开源字体双兜底 + 自定义本机字体） ====================
  const FONT_PRESETS = [
    { key: 'default', label: '默认雅黑（实机标准）', family: '"Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif' },
    { key: 'noto-sans', label: '思源黑体（现代无衬线）', family: '"Noto Sans SC", "Source Han Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif' },
    { key: 'simhei', label: '硬朗中黑（纯正粗黑）', family: '"SimHei", "Heiti SC", "Microsoft YaHei", sans-serif' },
    { key: 'dengxian', label: '清秀等线（纤细现代）', family: '"DengXian", "Microsoft YaHei UI Light", "PingFang SC", sans-serif' },
    { key: 'serif', label: '思源宋体（典雅衬线）', family: '"Noto Serif SC", "Source Han Serif SC", "Songti SC", "SimSun", serif' },
    { key: 'xiaowei', label: '站酷小薇（文艺古典）', family: '"ZCOOL XiaoWei", "STKaiti", "KaiTi", serif' },
    { key: 'kaiti', label: '传统楷体（温润手书）', family: '"STKaiti", "KaiTi", "Kaiti SC", serif' },
    { key: 'brush', label: '马善政毛笔（潇洒行草）', family: '"Ma Shan Zheng", "STXingkai", "KaiTi", cursive' },
    { key: 'round', label: '圆润快乐体 / 幼圆', family: '"ZCOOL KuaiLe", "YouYuan", "Microsoft YaHei", sans-serif' },
    { key: 'kr', label: '韩服原版（Malgun Gothic）', family: '"Malgun Gothic", "Apple SD Gothic Neo", "Microsoft YaHei", sans-serif' },
    { key: 'esports', label: '电竞机甲（Orbitron 科技）', family: '"Orbitron", "Bahnschrift", "Impact", "Microsoft YaHei", sans-serif' },
    { key: 'custom', label: '自定义本机字体…', family: '' },
  ];

  function resolveFontFamily(fontKey, customFont) {
    if (fontKey === 'custom') {
      const cleaned = String(customFont || '').replace(/["'<>]/g, '').trim();
      if (cleaned) return `"${cleaned}", "PingFang SC", "Microsoft YaHei", sans-serif`;
    }
    const hit = FONT_PRESETS.find((f) => f.key === fontKey) || FONT_PRESETS[0];
    return hit.family || FONT_PRESETS[0].family;
  }

  const cleanList = (arr) => (arr || []).filter((f) => /\.(png|webp|jpg|jpeg)$/i.test(f));
  const ASSET = {
    teamBackgrounds: cleanList(RAW_ASSET.teamBackgrounds),
    avatars: cleanList(RAW_ASSET.avatars),
    characterPortraits: cleanList(RAW_ASSET.characterPortraits),
    halfSkins: cleanList(RAW_ASSET.halfSkins),
    fullSkins: cleanList(RAW_ASSET.fullSkins),
    characterBackgrounds: cleanList(RAW_ASSET.characterBackgrounds),
    borders: cleanList(RAW_ASSET.borders),
    weapons: cleanList(RAW_ASSET.weapons),
    traits: cleanList(RAW_ASSET.traits),
  };

  const assetPath = (folder, file) => {
    if (!file) return '';
    const encodedFolder = String(folder || '')
      .split('/')
      .filter(Boolean)
      .map((seg) => encodeURIComponent(seg))
      .join('/');
    return `${encodedFolder}/${encodeURIComponent(file)}`;
  };
  const stripExt = (file) => String(file || '').replace(/\.(png|webp|jpg|jpeg)$/i, '');
  const rawZhLabel = (file) => LABELS[file] || stripExt(file);
  const findAsset = (items, pred, fallback = '') => items.find(pred) || fallback || items[0] || '';
  const firstDefault = (items, hint) => findAsset(items, (f) => f.includes(hint) || rawZhLabel(f).includes(hint));

  function parseRawCharFile(file) {
    const m = stripExt(file).match(/^(?:CharProfile|CharFull|CharHalf|CharLobby)_([A-Za-z0-9]+)_S(\d{3})(?:_(.+))?$/i);
    if (!m) return null;
    return { token: m[1], skinIdx: Number(m[2]), extra: m[3] || '' };
  }

  const allSkinCharacters = USE_EXTRACTED
    ? Array.from(
        new Set(
          ASSET.halfSkins
            .map((f) => parseRawCharFile(f)?.token)
            .filter(Boolean)
        )
      ).sort((a, b) => (CHAR_META[a]?.code || 999) - (CHAR_META[b]?.code || 999))
    : Array.from(new Set(ASSET.halfSkins.map((f) => f.split('_Half_')[0]))).sort((a, b) => b.length - a.length);

  const basePortraits = (() => {
    if (USE_EXTRACTED) {
      const s000 = ASSET.characterPortraits
        .filter((f) => /_S000(?:_|\.)/i.test(f))
        .sort((a, b) => {
          const ta = parseRawCharFile(a)?.token || '';
          const tb = parseRawCharFile(b)?.token || '';
          return (CHAR_META[ta]?.code || 999) - (CHAR_META[tb]?.code || 999);
        });
      return s000.length >= 20 ? s000 : ASSET.characterPortraits;
    }
    const baseSet = new Set(allSkinCharacters.map((c) => `${c}.png`));
    const exact = ASSET.characterPortraits.filter((f) => baseSet.has(f));
    return exact.length >= 20 ? exact : ASSET.characterPortraits;
  })();

  const characterForPortrait = (file) => {
    if (USE_EXTRACTED) {
      const parsed = parseRawCharFile(file);
      if (parsed) {
        return allSkinCharacters.find((t) => t.toLowerCase() === parsed.token.toLowerCase()) || parsed.token;
      }
    }
    return allSkinCharacters.find((name) => stripExt(file) === name || file.includes(name)) || stripExt(file).replace(/头像$/, '').trim();
  };

  const characterDisplayName = (characterKey) => {
    if (!characterKey) return '';
    if (USE_EXTRACTED) {
      const hit = CHAR_META[characterKey] || Object.values(CHAR_META).find((c) => c.token?.toLowerCase() === characterKey.toLowerCase());
      if (hit?.name) return hit.name;
    }
    return characterKey;
  };

  const skinsFor = (character, variant) => {
    const pool = variant === 'full' ? ASSET.fullSkins : ASSET.halfSkins;
    if (USE_EXTRACTED) {
      const target = String(character || '').toLowerCase();
      return pool.filter((f) => parseRawCharFile(f)?.token.toLowerCase() === target);
    }
    const token = variant === 'full' ? '_Full_' : '_Half_';
    return pool.filter((f) => f.startsWith(`${character}${token}`));
  };

  const isDefaultSkinFile = (file) =>
    USE_EXTRACTED ? /_S000(?:_|\.)/i.test(file) : file.includes('默认');

  function cleanDisplayLabel(file, kind) {
    let s = rawZhLabel(file);
    if (kind === 'skin') {
      s = s.replace(/^.+?_(Half|Full)_/, '');
    } else if (kind === 'background') {
      s = s.replace(/队伍格背景$/, '');
    } else if (kind === 'roleBackground') {
      s = s.replace(/\s*背景$/, '');
    }
    return s.trim() || rawZhLabel(file);
  }

  const displaySkinTitle = (characterKey, file, variant) => {
    const charZh = characterDisplayName(characterKey);
    if (!file) return charZh;
    if (USE_EXTRACTED) {
      if (isDefaultSkinFile(file)) return charZh;
      const zh = LABELS[file];
      return zh && zh !== '默认' ? zh : charZh;
    }
    const marker = variant === 'full' ? '_Full_' : '_Half_';
    const raw = stripExt(file).split(marker)[1] || stripExt(file);
    return raw === '默认' ? charZh : raw;
  };

  const defaultCharFile = findAsset(
    basePortraits,
    (f) => f === '俞岷.png' || f === '俞岷.webp' || /_YuMin_S000\./i.test(f) || rawZhLabel(f) === '俞岷' || rawZhLabel(f).includes('俞岷')
  );
  const defaultCharKey = characterForPortrait(defaultCharFile);
  const defaultCharZh = characterDisplayName(defaultCharKey);
  const defaultHalf = findAsset(skinsFor(defaultCharKey, 'half'), isDefaultSkinFile);
  const defaultFull = findAsset(skinsFor(defaultCharKey, 'full'), isDefaultSkinFile);

  // ==================== 280x512 (306x560) 实机加载界面像素级基准原点 ====================
  // 整卡 100% 高度参考系下校准：半身立绘中心 X=51.1%、Y=38.0%、宽 96.0%（约 90% 黄金比例且上提贴合实机不凹陷），预览与导出 1:1 完全一致
  const ROLE_BASE = {
    halfX: 51.1,
    halfY: 38.0,
    halfWidth: 96.0,
    fullX: 51.1,
    fullY: 42.0,
    fullWidth: 84.0,
    avatarX: 18.4,
    avatarY: 75.8,
    avatarWidth: 19.3,
    textRight: 17.0,
    textY: 74.8,
  };

  const ART_SCALE_MAX = { half: 160, full: 320 };
  const maxArtScale = (role) => ART_SCALE_MAX[role.variant];

  const ROLE_DEFAULTS = {
    halfTransform: { x: 0, y: 0, scale: 100 },
    fullTransform: { x: 0, y: 0, scale: 100 },
    avatarOffsetX: 0,
    avatarOffsetY: 0,
    avatarScale: 100,
    textOffsetX: 0,
    textOffsetY: 0,
    skinFontSize: 16.5,
    nameFontSize: 18.5,
  };

  // ==================== 队伍大厅基准原点（严格对齐 S5 CYBERS / S6 MENU / S10 & S11 CNJ 官方凹槽） ====================
  // 282x643 实心卡面对称中轴 X=50.0%，头像 Y=37.9%，名字牌中心 Y=52.3%（间距 4.2%），统一规整最小宽度 38.6%
  const TEAM_BASE = {
    avatarX: 50.0,
    avatarY: 37.9,
    avatarWidth: 46.5,
    nameX: 50.0,
    nameGapY: 4.2,
  };
  const TEAM_AV_BASE_H_PCT = TEAM_BASE.avatarWidth * (282 / 643); // 20.393%

  const TEAM_SLOT_DEFAULTS = {
    avatarOffsetX: 0,
    avatarOffsetY: 0,
    avatarScale: 100,
    nameOffsetX: 0,
    nameOffsetY: 0,
    nameFontSize: 18,
    nameMinWidth: 38.6,
    nameBgOpacity: 68,
  };

  function makeRoleConfigByPreset(opts = {}) {
    const charFile = opts.charToken
      ? findAsset(basePortraits, (f) => new RegExp(`_${opts.charToken}_S000\\.`, 'i').test(f), defaultCharFile)
      : defaultCharFile;
    const cKey = characterForPortrait(charFile);
    const cZh = characterDisplayName(cKey);
    const hSkin = findAsset(skinsFor(cKey, 'half'), isDefaultSkinFile);
    const fSkin = findAsset(skinsFor(cKey, 'full'), isDefaultSkinFile);
    return {
      enabled: true,
      playerName: opts.playerName || '核爆',
      fontKey: 'default',
      customFont: '',
      character: charFile,
      characterKey: cKey,
      variant: 'half',
      halfSkin: hSkin,
      fullSkin: fSkin,
      skin: hSkin,
      skinLabel: displaySkinTitle(cKey, hSkin, 'half'),
      skinColor: '#78d9ff',
      background:
        (opts.bgHint && firstDefault(ASSET.characterBackgrounds, opts.bgHint)) ||
        firstDefault(ASSET.characterBackgrounds, cZh) ||
        findAsset(ASSET.characterBackgrounds, (f) => /_Bg_001\./i.test(f)) ||
        firstDefault(ASSET.characterBackgrounds, '默认背景'),
      border:
        (opts.borderHint && firstDefault(ASSET.borders, opts.borderHint)) ||
        firstDefault(ASSET.borders, cZh) ||
        findAsset(ASSET.borders, (f) => /_Outline_001\./i.test(f)) ||
        firstDefault(ASSET.borders, '默认框'),
      avatar:
        (opts.avatarHint && firstDefault(ASSET.avatars, opts.avatarHint)) ||
        firstDefault(ASSET.avatars, cZh) ||
        ASSET.avatars[0] ||
        '',
      halfTransform: { ...ROLE_DEFAULTS.halfTransform },
      fullTransform: { ...ROLE_DEFAULTS.fullTransform },
      avatarOffsetX: ROLE_DEFAULTS.avatarOffsetX,
      avatarOffsetY: ROLE_DEFAULTS.avatarOffsetY,
      avatarScale: ROLE_DEFAULTS.avatarScale,
      textOffsetX: ROLE_DEFAULTS.textOffsetX,
      textOffsetY: ROLE_DEFAULTS.textOffsetY,
      skinFontSize: ROLE_DEFAULTS.skinFontSize,
      nameFontSize: ROLE_DEFAULTS.nameFontSize,
      showBadges: true,
      showAvatar: true,
      weaponKey: defaultWeaponForChar(cKey),
      coreTrait: opts.coreTrait || '7300101',
      primaryTrait: opts.primaryTrait || 'chaos',
      subTrait: opts.subTrait || 'havoc',
    };
  }

  const makeRoleConfig = () => makeRoleConfigByPreset({
    charToken: 'YuMin',
    playerName: '核爆',
    coreTrait: '7300101',
    subTrait: 'havoc',
  });

  const ROLE_CARD_WIDTH = 306;
  const SQUAD_GAP_DEFAULT = -18;
  const SQUAD_GAP_MIN = -52;
  const SQUAD_GAP_MAX = 64;
  const squadCardStep = (squad) => ROLE_CARD_WIDTH + squad.cardGap;

  const makeDefaultSquad = () => ({
    selectedSlot: 0,
    squadNumber: '01',
    highlightMySquad: true,
    cardGap: SQUAD_GAP_DEFAULT,
    members: [
      makeRoleConfigByPreset({ charToken: 'YuMin', playerName: '核爆', coreTrait: '7300101', subTrait: 'havoc', borderHint: '樱花' }),
      makeRoleConfigByPreset({ charToken: 'Rio', playerName: '神秘吹风男', coreTrait: '7000601', subTrait: 'chaos', borderHint: '莉央' }),
      makeRoleConfigByPreset({ charToken: 'Luke', playerName: '鸿璐', coreTrait: '7100101', subTrait: 'havoc', borderHint: '卢克' }),
      { ...makeRoleConfigByPreset({ charToken: 'Aya', playerName: '四号队友' }), enabled: false },
    ],
  });

  const DEFAULT_TEAM_IDS = ['核爆', '神秘吹风男', '鸿璐', '四号队友'];
  const cnjDefaultBg = findAsset(
    ASSET.teamBackgrounds,
    (f) => f.includes('3402564') || rawZhLabel(f).includes('CNJ'),
    ASSET.teamBackgrounds[0] || ''
  );
  const makeTeamSlot = (enabled, idx) => ({
    enabled,
    statusText: idx === 0 ? '正在确认结果' : '大厅',
    statusBusy: idx === 0,
    name: DEFAULT_TEAM_IDS[idx] || `PLAYER 0${idx + 1}`,
    background: idx === 0 ? cnjDefaultBg : (ASSET.teamBackgrounds[idx % Math.max(1, ASSET.teamBackgrounds.length)] || ''),
    avatar: ASSET.avatars[(idx * 5) % Math.max(1, ASSET.avatars.length)] || '',
    ...TEAM_SLOT_DEFAULTS,
  });

  // 升级版本号至 v11 (v1.1.1)：在整卡 1:1 参考系下重新上提半身与全身立绘基准原点，消除立绘下沉凹陷问题
  const STORAGE_KEY = 'er-plate-studio-calibrated-v11';
  const LEGACY_KEYS = [
    'er-plate-studio-calibrated-v10',
    'er-plate-studio-calibrated-v9',
    'er-plate-studio-calibrated-v8',
    'er-plate-studio-calibrated-v7',
    'er-plate-studio-calibrated-v6',
    'er-plate-studio-calibrated-v5',
  ];
  const THEME_KEY = 'er-plate-theme-v2';
  const FAVORITES_KEY = 'er-plate-favorites-v1';

  const clamp = (v, min, max) => Math.min(max, Math.max(min, Number(v)));
  const num = (v, fb, min, max) => (Number.isFinite(Number(v)) ? clamp(v, min, max) : fb);
  const fmtSigned = (v, unit = '%') => {
    const n = Math.round(Number(v) * 10) / 10;
    if (n > 0) return `+${n}${unit}`;
    return `${n}${unit}`;
  };

  function sanitizeRoleObj(rawRole, fallbackRole) {
    const freshRole = fallbackRole || makeRoleConfig();
    const out = {
      ...freshRole,
      ...(rawRole || {}),
      halfTransform: { ...freshRole.halfTransform, ...(rawRole?.halfTransform || {}) },
      fullTransform: { ...freshRole.fullTransform, ...(rawRole?.fullTransform || {}) },
    };
    out.halfTransform.scale = num(out.halfTransform.scale, 100, 40, ART_SCALE_MAX.half);
    out.fullTransform.scale = num(out.fullTransform.scale, 100, 40, ART_SCALE_MAX.full);
    const matchInPool = (pool, file, fb) => {
      if (!file) return fb;
      if (pool.includes(file)) return file;
      const stem = stripExt(file);
      return pool.find((x) => stripExt(x) === stem) || fb;
    };
    const resolvedChar = matchInPool(ASSET.characterPortraits, out.character, '');
    if (!resolvedChar) {
      out.character = freshRole.character;
      out.characterKey = freshRole.characterKey;
      out.halfSkin = freshRole.halfSkin;
      out.fullSkin = freshRole.fullSkin;
      out.skin = out.variant === 'full' ? freshRole.fullSkin : freshRole.halfSkin;
      out.skinLabel = displaySkinTitle(freshRole.characterKey, out.skin, out.variant);
    } else {
      out.character = resolvedChar;
      out.characterKey = characterForPortrait(resolvedChar);
      out.halfSkin = matchInPool(ASSET.halfSkins, out.halfSkin, freshRole.halfSkin);
      out.fullSkin = matchInPool(ASSET.fullSkins, out.fullSkin, freshRole.fullSkin);
      const activePool = out.variant === 'full' ? ASSET.fullSkins : ASSET.halfSkins;
      out.skin = matchInPool(activePool, out.skin, out.variant === 'full' ? out.fullSkin : out.halfSkin);
    }
    out.background = matchInPool(ASSET.characterBackgrounds, out.background, freshRole.background);
    out.border = matchInPool(ASSET.borders, out.border, freshRole.border);
    out.avatar = matchInPool(ASSET.avatars, out.avatar, freshRole.avatar);
    if (!out.weaponKey || (WEAPONS.length && !WEAPONS.some((w) => w.key === out.weaponKey))) {
      out.weaponKey = defaultWeaponForChar(out.characterKey);
    }
    if (!out.coreTrait || (CORE_TRAITS.length && !CORE_TRAITS.some((t) => t.key === out.coreTrait))) {
      out.coreTrait = LEGACY_GROUP_TO_CORE[out.primaryTrait] || '7300101';
    }
    if (!['havoc', 'chaos', 'fort', 'support'].includes(out.subTrait)) {
      out.subTrait = 'havoc';
    }
    if (out.enabled === undefined) out.enabled = true;
    return out;
  }

  function loadState() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    const base = {
      mode: 'role',
      squadSpacingVersion: 2,
      randomLocks: { role: [{}], squad: [{}, {}, {}, {}], team: [{}, {}, {}, {}] },
      theme: savedTheme === 'dark' ? 'dark' : 'light',
      showClosedTeamSlots: true,
      selectedTeamSlot: 0,
      teamFontKey: 'default',
      teamCustomFont: '',
      role: makeRoleConfig(),
      squad: makeDefaultSquad(),
      teamSlots: [makeTeamSlot(true, 0), makeTeamSlot(true, 1), makeTeamSlot(true, 2), makeTeamSlot(false, 3)],
    };
    try {
      const rawCurrent = localStorage.getItem(STORAGE_KEY);
      const isMigrating = !rawCurrent;
      let legacyRaw = null;
      let migratedFromKey = '';
      if (isMigrating) {
        for (const k of LEGACY_KEYS) {
          legacyRaw = localStorage.getItem(k);
          if (legacyRaw) {
            migratedFromKey = k;
            break;
          }
        }
      }
      const saved = JSON.parse(rawCurrent || legacyRaw || 'null');
      if (!saved || typeof saved !== 'object') return base;
      const fromCalibratedRecent = migratedFromKey === 'er-plate-studio-calibrated-v10' || migratedFromKey === 'er-plate-studio-calibrated-v9';
      for (const [mode, slots] of Object.entries(base.randomLocks)) {
        slots.forEach((locks, index) => {
          const fields = mode === 'team' ? ['background', 'avatar'] : ['skin', 'border', 'roleBackground', 'avatar'];
          for (const field of fields) {
            if (saved.randomLocks?.[mode]?.[index]?.[field] === true) locks[field] = true;
          }
        });
      }
      base.mode = saved.mode === 'team' ? 'team' : (saved.mode === 'squad' ? 'squad' : 'role');
      base.showClosedTeamSlots = saved.showClosedTeamSlots !== false;
      base.selectedTeamSlot = num(saved.selectedTeamSlot, 0, 0, 3);
      if (saved.teamFontKey) base.teamFontKey = saved.teamFontKey;
      if (saved.teamCustomFont !== undefined) base.teamCustomFont = saved.teamCustomFont;

      if (saved.role && typeof saved.role === 'object') {
        const freshRole = base.role;
        if (isMigrating) {
          const partial = {};
          const keepKeys = [
            'playerName', 'fontKey', 'customFont', 'character', 'characterKey', 'variant',
            'halfSkin', 'fullSkin', 'skin', 'skinLabel', 'skinColor',
            'background', 'border', 'avatar', 'showBadges', 'showAvatar', 'weaponKey', 'coreTrait', 'primaryTrait', 'subTrait',
            ...(fromCalibratedRecent
              ? ['nameFontSize', 'skinFontSize', 'textOffsetX', 'textOffsetY', 'avatarOffsetX', 'avatarOffsetY', 'avatarScale']
              : []),
          ];
          keepKeys.forEach((k) => {
            if (saved.role[k] !== undefined) partial[k] = saved.role[k];
          });
          if (/_Adina_S000\./i.test(String(partial.character || ''))) {
            delete partial.character;
            delete partial.characterKey;
            delete partial.halfSkin;
            delete partial.fullSkin;
            delete partial.skin;
            delete partial.skinLabel;
          }
          base.role = sanitizeRoleObj(partial, freshRole);
        } else {
          base.role = sanitizeRoleObj(saved.role, freshRole);
        }
      }

      if (saved.squad && typeof saved.squad === 'object') {
        const defSq = base.squad;
        const savedGap = saved.squadSpacingVersion !== 2 && saved.squad.cardGap === 0
          ? SQUAD_GAP_DEFAULT
          : saved.squad.cardGap;
        base.squad = {
          selectedSlot: Math.trunc(num(saved.squad.selectedSlot, 0, 0, defSq.members.length - 1)),
          squadNumber: saved.squad.squadNumber !== undefined ? String(saved.squad.squadNumber) : defSq.squadNumber,
          highlightMySquad: saved.squad.highlightMySquad !== false,
          cardGap: num(savedGap, defSq.cardGap, SQUAD_GAP_MIN, SQUAD_GAP_MAX),
          members: defSq.members.map((member, idx) => sanitizeRoleObj(saved.squad.members?.[idx], member)),
        };
      }
      if (Array.isArray(saved.teamSlots) && saved.teamSlots.length === 4) {
        const matchTeam = (pool, file, fb) => {
          if (!file) return fb;
          if (pool.includes(file)) return file;
          const stem = stripExt(file);
          return pool.find((x) => stripExt(x) === stem) || fb;
        };
        base.teamSlots = base.teamSlots.map((s, i) => {
          const prev = saved.teamSlots[i] || {};
          const merged = isMigrating && !fromCalibratedRecent
            ? {
                ...s,
                enabled: prev.enabled !== undefined ? prev.enabled : s.enabled,
                statusText: prev.statusText !== undefined ? prev.statusText : s.statusText,
                statusBusy: prev.statusBusy !== undefined ? prev.statusBusy : s.statusBusy,
                name: prev.name || s.name,
                background: prev.background || s.background,
                avatar: prev.avatar || s.avatar,
              }
            : { ...s, ...prev };
          merged.background = matchTeam(ASSET.teamBackgrounds, merged.background, s.background);
          merged.avatar = matchTeam(ASSET.avatars, merged.avatar, s.avatar);
          return merged;
        });
      }
    } catch {}
    return base;
  }

  const state = loadState();
  const el = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const activeRole = () => (state.mode === 'squad' ? state.squad.members[state.squad.selectedSlot] : state.role);
  const currentArtTransform = (roleObj = activeRole()) => (roleObj.variant === 'full' ? roleObj.fullTransform : roleObj.halfTransform);

  // ==================== 本地收藏夹（我的铭牌衣柜） ====================
  function loadFavorites() {
    try {
      const raw = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
      return Array.isArray(raw) ? raw.filter((it) => it && typeof it === 'object' && it.config) : [];
    } catch {
      return [];
    }
  }
  let favorites = loadFavorites();

  function saveFavorites() {
    try { localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)); } catch {}
    if (el('favCountBadge')) el('favCountBadge').textContent = String(favorites.length);
  }

  function cloneRoleConfig(r) {
    return JSON.parse(JSON.stringify(r));
  }

  function computeRoleMetrics(r) {
    const isFull = r.variant === 'full';
    const tf = isFull ? r.fullTransform : r.halfTransform;
    const baseArtX = isFull ? ROLE_BASE.fullX : ROLE_BASE.halfX;
    const baseArtY = isFull ? ROLE_BASE.fullY : ROLE_BASE.halfY;
    const baseArtW = isFull ? ROLE_BASE.fullWidth : ROLE_BASE.halfWidth;
    return {
      artX: baseArtX + num(tf.x, 0, -45, 45),
      artY: baseArtY + num(tf.y, 0, -45, 45),
      artWidth: baseArtW * (num(tf.scale, 100, 40, maxArtScale(r)) / 100),
      avatarX: ROLE_BASE.avatarX + num(r.avatarOffsetX, 0, -20, 40),
      avatarY: ROLE_BASE.avatarY + num(r.avatarOffsetY, 0, -25, 20),
      avatarWidth: ROLE_BASE.avatarWidth * (num(r.avatarScale, 100, 50, 160) / 100),
      textRight: Math.max(1, ROLE_BASE.textRight - num(r.textOffsetX, 0, -25, 16)),
      textY: ROLE_BASE.textY + num(r.textOffsetY, 0, -25, 20),
    };
  }

  function computeTeamMetrics(s) {
    const avScale = num(s.avatarScale, 100, 50, 150);
    const avWidthPct = TEAM_BASE.avatarWidth * (avScale / 100);
    const avX = TEAM_BASE.avatarX + num(s.avatarOffsetX, 0, -30, 30);
    const avY = TEAM_BASE.avatarY + num(s.avatarOffsetY, 0, -25, 25);
    const avHalfHeightPct = (TEAM_AV_BASE_H_PCT * (avScale / 100)) / 2;
    const nameX = TEAM_BASE.nameX + num(s.nameOffsetX, 0, -30, 30);
    const nameCenterY = avY + avHalfHeightPct + TEAM_BASE.nameGapY + num(s.nameOffsetY, 0, -10, 15);
    const nameMinWidth = num(s.nameMinWidth, TEAM_SLOT_DEFAULTS.nameMinWidth, 18, 75);
    return { avWidthPct, avX, avY, nameX, nameCenterY, nameMinWidth };
  }

  let saveTimer = null;
  function flushState() {
    clearTimeout(saveTimer);
    saveTimer = null;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function persist() {
    recordEdit();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flushState, 80);
  }

  window.addEventListener('pagehide', () => {
    if (saveTimer !== null) flushState();
  });

  // History tracks edited content. Navigation and random locks stay with the current session.
  function snapshot(mode) {
    if (mode === 'role') return JSON.stringify(state.role);
    if (mode === 'squad') {
      const { selectedSlot, ...content } = state.squad;
      return JSON.stringify(content);
    }
    const { teamSlots, showClosedTeamSlots, teamFontKey, teamCustomFont } = state;
    return JSON.stringify({ teamSlots, showClosedTeamSlots, teamFontKey, teamCustomFont });
  }

  const histories = Object.fromEntries(['role', 'squad', 'team'].map((mode) =>
    [mode, { past: [], present: snapshot(mode), future: [] }]));
  const historyLimit = 80;
  let editGroup = null;
  let editTimer;

  function applySnapshot(mode, value) {
    const data = JSON.parse(value);
    if (mode === 'role') state.role = data;
    else if (mode === 'squad') Object.assign(state.squad, data);
    else Object.assign(state, data);
  }

  function syncHistoryButtons() {
    const history = histories[state.mode];
    const changed = editGroup?.mode === state.mode && editGroup.before !== snapshot(state.mode);
    el('undoButton').disabled = !changed && !history.past.length;
    el('redoButton').disabled = changed || !history.future.length;
  }

  function pushPast(history) {
    history.past.push(history.present);
    if (history.past.length > historyLimit) history.past.shift();
  }

  function recordEdit() {
    const mode = state.mode;
    if (editGroup?.mode !== mode) {
      const history = histories[mode];
      const next = snapshot(mode);
      if (history.present !== next) {
        pushPast(history);
        history.present = next;
        history.future.length = 0;
      }
    }
    syncHistoryButtons();
  }

  function finishEditGroup(cancel = false) {
    if (!editGroup) return;
    const { mode, before } = editGroup;
    editGroup = null;
    clearTimeout(editTimer);
    if (cancel) {
      if (before !== snapshot(mode)) {
        applySnapshot(mode, before);
        renderControls();
        renderPreview();
      }
    } else {
      recordEdit();
    }
    syncHistoryButtons();
  }

  function groupEdit(key, delay) {
    if (editGroup?.key !== key || editGroup.mode !== state.mode) {
      finishEditGroup();
      editGroup = { key, mode: state.mode, before: snapshot(state.mode) };
    }
    clearTimeout(editTimer);
    if (delay) editTimer = setTimeout(finishEditGroup, delay);
  }

  function traverseHistory(redo) {
    finishEditGroup();
    const history = histories[state.mode];
    const next = redo ? history.future.pop() : history.past.pop();
    if (next === undefined) return;
    if (redo) pushPast(history);
    else history.future.push(history.present);
    history.present = next;
    applySnapshot(state.mode, next);
    renderControls();
    renderPreview();
  }

  const isTextEditor = (node) => node.isContentEditable ||
    node.matches('textarea, input:not([type]), input[type="text"], input[type="search"], input[type="number"]');
  document.addEventListener('input', (event) => {
    const input = event.target;
    if (input.matches('.picker-search')) return;
    if (isTextEditor(input)) groupEdit(input, 500);
    else if (input.type === 'color') groupEdit(input, 250);
    else if (input.type === 'range' && editGroup?.key !== input) groupEdit(input);
  }, true);
  document.addEventListener('focusout', (event) => {
    if (event.target === editGroup?.key) finishEditGroup();
  }, true);
  document.addEventListener('pointerdown', (event) => {
    if (event.button === 0 && event.target.matches('input[type="range"]')) groupEdit(event.target);
  }, true);
  window.addEventListener('pointerup', () => {
    const key = editGroup?.key;
    if (key instanceof HTMLInputElement && key.type === 'range') {
      setTimeout(() => { if (editGroup?.key === key) finishEditGroup(); }, 0);
    }
  });
  window.addEventListener('pointercancel', () => {
    if (editGroup?.key instanceof HTMLInputElement && editGroup.key.type === 'range') finishEditGroup(true);
  });
  document.addEventListener('change', (event) => {
    if (event.target === editGroup?.key && ['range', 'color'].includes(event.target.type)) finishEditGroup();
  });
  document.addEventListener('click', (event) => {
    if (event.target.closest('button, select') && event.target !== editGroup?.key) finishEditGroup();
  }, true);
  el('undoButton').addEventListener('click', () => traverseHistory(false));
  el('redoButton').addEventListener('click', () => traverseHistory(true));

  let toastTimer;
  function showToast(msg) {
    const t = el('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  const pickerSearchMap = new Map();
  const pickerFilterMap = new Map();
  const panelScrollEl = document.querySelector('.panel-scroll');
  const materialLabels = { character: '实验体', skin: '皮肤', border: '边框', roleBackground: '背景', background: '背景', avatar: '头像' };
  const editorViews = {
    role: { tab: 'materials', material: 'character' },
    squad: { tab: 'materials', material: 'character' },
    team: { tab: 'materials', material: 'background' },
  };
  const randomFields = (mode = state.mode) => mode === 'team' ? ['background', 'avatar'] : ['skin', 'border', 'roleBackground', 'avatar'];
  const currentLocks = () => {
    const index = state.mode === 'team' ? state.selectedTeamSlot : state.mode === 'squad' ? state.squad.selectedSlot : 0;
    return state.randomLocks[state.mode][index];
  };
  const lockIcon = (locked) => `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="11" width="12" height="9" rx="2"/><path d="${locked ? 'M8 11V8a4 4 0 0 1 8 0v3' : 'M8 11V8a4 4 0 0 1 7-2.6'}"/></svg>`;

  function syncRandomControls() {
    const locks = currentLocks();
    const remaining = randomFields().filter((kind) => !locks[kind]).length;
    const random = el(state.mode === 'team' ? 'randomTeamBtn' : 'randomRoleBtn');
    random.textContent = `✦ 随机搭配 · ${remaining} 项`;
    random.disabled = remaining === 0;
    random.title = remaining ? `随机更换当前号位的 ${remaining} 类素材` : '已锁定全部可随机素材';
    random.setAttribute('aria-label', remaining ? random.textContent : random.title);
    const editor = el(state.mode === 'team' ? 'teamEditor' : 'roleEditor');
    editor.querySelectorAll('[data-material]').forEach((btn) => {
      const kind = btn.dataset.material;
      btn.innerHTML = materialLabels[kind] + (locks[kind] ? lockIcon(true) : '');
      btn.setAttribute('aria-label', materialLabels[kind] + (locks[kind] ? '，已锁定' : ''));
    });
    editor.querySelectorAll('[data-lock]').forEach((btn) => {
      const locked = Boolean(locks[btn.dataset.lock]);
      btn.innerHTML = lockIcon(locked) + (locked ? '已锁定' : '锁定');
      btn.setAttribute('aria-pressed', String(locked));
      btn.title = locked ? '解除随机锁定' : '锁定此素材，随机搭配时保留';
    });
    editor.querySelector('.clear-locks').hidden = remaining === randomFields().length;
  }

  function mountEditorTabs(editor, pickers) {
    const isTeam = state.mode === 'team';
    const nav = el(isTeam ? 'teamEditorTabs' : 'roleEditorTabs');
    const view = editorViews[state.mode];
    const tabs = { materials: '装扮', text: '文字与图标', adjust: '微调', ...(!isTeam && { favorites: '收藏' }) };
    nav.innerHTML = Object.entries(tabs).map(([key, label]) =>
      `<button type="button" data-editor-tab="${key}">${label}</button>`).join('');
    const materials = editor.querySelector('.material-tabs');
    materials.innerHTML = Object.keys(pickers).map((kind) =>
      `<button type="button" data-material="${kind}">${materialLabels[kind]}</button>`).join('')
      + '<button type="button" class="clear-locks" hidden>清除锁定</button>';

    const refresh = () => {
      editor.dataset.view = view.tab;
      editor.dataset.activeMaterial = view.material;
      editor.hidden = view.tab === 'favorites';
      nav.querySelectorAll('[data-editor-tab]').forEach((btn) =>
        btn.setAttribute('aria-pressed', String(btn.dataset.editorTab === view.tab)));
      materials.querySelectorAll('[data-material]').forEach((btn) =>
        btn.setAttribute('aria-pressed', String(btn.dataset.material === view.material)));
      editor.querySelectorAll('[data-picker-kind]').forEach((node) => {
        node.hidden = node.dataset.pickerKind !== view.material;
      });
      if (view.tab === 'materials') pickers[view.material].activate();
      if (!isTeam) renderFavoritesDrawer();
      syncRandomControls();
    };
    nav.onclick = (event) => {
      const key = event.target.closest('[data-editor-tab]')?.dataset.editorTab;
      if (!key) return;
      view.tab = key;
      refresh();
      panelScrollEl.scrollTop = 0;
    };
    materials.onclick = (event) => {
      const kind = event.target.closest('[data-material]')?.dataset.material;
      if (kind) {
        view.material = kind;
        refresh();
        return;
      }
      if (!event.target.closest('.clear-locks')) return;
      randomFields().forEach((field) => delete currentLocks()[field]);
      syncRandomControls();
      persist();
    };
    refresh();
  }

  const SKIN_COLOR_SWATCHES = [
    { color: '#78d9ff', title: '实机冰蓝（默认）' },
    { color: '#fbbf24', title: '传说耀金' },
    { color: '#f472b6', title: '春樱柔粉' },
    { color: '#c084fc', title: '混沌魅紫' },
    { color: '#4ade80', title: '翡冷翠绿' },
    { color: '#ffffff', title: '纯净亮白' },
  ];

  const RE_ESPORTS = /(S\d+\s*[・·]|202\d\s+(?:GC|Daegu|INCHEON|GJ|DAEJEON|FN|Gyeonggi|New Rise|Chungnam|JEONNAM|GyeongBuk|Gyeongnam|Jeju|Goyang|Seongnam|YJ)|CNJ|ROX|SEJONG|CYBERS|AutoArms|Sparkle|Incheon|INCHEON|Slasher|Innate|BeSPA|Phalanx|Guardians|Ascenders|Whales|MIR|WAVE|BUSAN|ESPORTS|FearX|Shadow|GEN\.G|ERCC|电竞助力者)/i;
  const RE_DROPS_RANK = /(赛季|排位|永恒|半神|无瑕|星陨|灭钻|修罗|金魄|银烙|铜魂|铁阎|泰坦|CHAMPION|WINNER|冠军|挑战赛|电竞社区|电竞参赛者|KEL|ERM|JAPAN CUP|SUPPORTERS|CAMPUS|Marathoner|合作伙伴|BILIBILI|Naver|WeGame)/i;

  // 按用户需求精简分类：边框与背景仅分「全部 / 电竞战队包」；头像分「全部 / 电竞战队包 / 排位·比赛·掉宝 / 实验体头像」
  const PICKER_FILTERS = {
    border: [
      { key: 'all', label: '全部', fn: () => true },
      { key: 'esports', label: '电竞战队包', fn: (f, z) => RE_ESPORTS.test(z) || RE_ESPORTS.test(f) },
    ],
    roleBackground: [
      { key: 'all', label: '全部', fn: () => true },
      { key: 'esports', label: '电竞战队包', fn: (f, z) => RE_ESPORTS.test(z) || RE_ESPORTS.test(f) },
    ],
    background: [
      { key: 'all', label: '全部', fn: () => true },
      { key: 'esports', label: '电竞战队包', fn: (f, z) => RE_ESPORTS.test(z) || RE_ESPORTS.test(f) },
    ],
    avatar: [
      { key: 'all', label: '全部', fn: () => true },
      { key: 'esports', label: '电竞战队包', fn: (f, z) => RE_ESPORTS.test(z) || RE_ESPORTS.test(f) },
      {
        key: 'drops',
        label: '排位/比赛/掉宝',
        fn: (f, z) => !RE_ESPORTS.test(z) && (RE_DROPS_RANK.test(z) || RE_DROPS_RANK.test(f) || /_103\d{3}\./i.test(f)),
      },
      {
        key: 'hero',
        label: '实验体头像',
        fn: (f, z) => !RE_ESPORTS.test(z) && (/_1020\d\d\./i.test(f) || /_1080\d\d\./i.test(f) || (/头像$/.test(z) && !RE_DROPS_RANK.test(z))),
      },
    ],
  };

  function fontSelectHtml(selectId, customInputId, barId, curKey, curCustom, labelText) {
    const isCustom = curKey === 'custom';
    return `<div class="field">
      <label for="${selectId}">${labelText}</label>
      <div class="font-bar${isCustom ? ' has-custom' : ''}" id="${barId}">
        <select id="${selectId}">
          ${FONT_PRESETS.map((f) => `<option value="${f.key}" ${curKey === f.key ? 'selected' : ''}>${esc(f.label)}</option>`).join('')}
        </select>
        <input id="${customInputId}" type="text" placeholder="输入本机字体名，如：得意黑" value="${esc(curCustom || '')}" ${isCustom ? '' : 'hidden'}>
      </div>
    </div>`;
  }

  function pickerHtml(title, searchHint, kind, folder) {
    const pickerKey = `${state.mode}:${kind}`;
    const activeCat = pickerFilterMap.get(pickerKey) || 'all';
    const filters = PICKER_FILTERS[kind];
    return `<div class="field picker" data-picker-kind="${kind}" data-folder="${folder}" hidden>
      <div class="current-asset">
        <img class="current-asset-thumb" alt="">
        <div class="current-asset-meta"><small class="field-label">${title}</small><strong class="current-asset-name"></strong></div>
        ${randomFields().includes(kind) ? `<button type="button" class="picker-lock" data-lock="${kind}"></button>` : ''}
      </div>
      <div class="library-toolbar">
        <input class="picker-search" type="search" aria-label="搜索${materialLabels[kind]}" value="${esc(pickerSearchMap.get(pickerKey) || '')}" placeholder="搜索${searchHint}…">
        <button type="button" class="picker-locate-btn" title="定位当前素材">◎ 定位</button>
        <span class="picker-count"></span>
      </div>
      ${filters ? `<div class="picker-filter-bar">${filters.map((filter) =>
        `<button type="button" class="picker-filter-chip${activeCat === filter.key ? ' active' : ''}" data-filter-key="${filter.key}">${esc(filter.label)}</button>`).join('')}</div>` : ''}
      <div class="asset-grid"></div>
      <button type="button" class="picker-more" hidden>显示更多素材</button>
    </div>`;
  }

  function mountPicker(root, kind, getOptions, getSelected, onPick) {
    const box = root.querySelector(`[data-picker-kind="${kind}"]`);
    const titleEl = box.querySelector('.field-label');
    const input = box.querySelector('.picker-search');
    const grid = box.querySelector('.asset-grid');
    const countEl = box.querySelector('.picker-count');
    const more = box.querySelector('.picker-more');
    const filterChips = box.querySelectorAll('[data-filter-key]');
    const pickerKey = `${state.mode}:${kind}`;
    const batch = 120;
    let currentList = [];
    let renderedCount = 0;
    let ready = false;

    function syncSelected() {
      const file = getSelected();
      const thumb = box.querySelector('.current-asset-thumb');
      thumb.hidden = !file;
      if (file) thumb.src = assetPath(box.dataset.folder, file);
      const name = box.querySelector('.current-asset-name');
      name.textContent = cleanDisplayLabel(file, kind) || '未选择';
      name.title = name.textContent;
      grid.querySelectorAll('button[data-file]').forEach((button) => {
        const selected = button.dataset.file === file;
        button.classList.toggle('selected', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
    }

    function appendMore(targetCount) {
      const selected = getSelected();
      const end = Math.min(currentList.length, targetCount);
      const fragment = document.createDocumentFragment();
      for (let i = renderedCount; i < end; i += 1) {
        const file = currentList[i];
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.file = file;
        button.className = `asset-option${file === selected ? ' selected' : ''}`;
        button.setAttribute('aria-pressed', String(file === selected));
        const fullZh = rawZhLabel(file);
        button.title = USE_EXTRACTED && fullZh !== stripExt(file) ? `${fullZh}
(${file})` : stripExt(file);
        button.innerHTML = `<img src="${assetPath(box.dataset.folder, file)}" alt="" loading="lazy"><span>${esc(cleanDisplayLabel(file, kind))}</span>`;
        fragment.append(button);
      }
      grid.append(fragment);
      renderedCount = end;
      more.hidden = end >= currentList.length;
    }

    function rebuild() {
      ready = false;
      if (box.hidden) return;
      const options = typeof getOptions === 'function' ? getOptions() : getOptions;
      const query = input.value.trim().toLowerCase();
      const category = (PICKER_FILTERS[kind] || []).find((filter) => filter.key === pickerFilterMap.get(pickerKey));
      currentList = options.filter((file) => {
        const name = rawZhLabel(file);
        return (!category || category.fn(file, name)) && (!query || file.toLowerCase().includes(query) || name.toLowerCase().includes(query));
      });
      countEl.textContent = currentList.length === options.length ? `${options.length} 项` : `${currentList.length}/${options.length} 项`;
      renderedCount = 0;
      grid.innerHTML = currentList.length ? '' : '<div class="asset-empty">当前筛选下无匹配素材</div>';
      appendMore(batch);
      syncSelected();
      ready = true;
    }

    const setCategory = (key) => {
      pickerFilterMap.set(pickerKey, key);
      filterChips.forEach((chip) => chip.classList.toggle('active', chip.dataset.filterKey === key));
    };
    filterChips.forEach((chip) => chip.addEventListener('click', () => {
      setCategory(chip.dataset.filterKey);
      rebuild();
    }));
    input.addEventListener('input', () => {
      pickerSearchMap.set(pickerKey, input.value);
      rebuild();
    });
    grid.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-file]');
      if (!button || button.dataset.file === getSelected()) return;
      onPick(button.dataset.file);
      syncSelected();
    });
    more.addEventListener('click', () => appendMore(renderedCount + batch));
    box.querySelector('.picker-locate-btn').addEventListener('click', () => {
      const selected = getSelected();
      if (selected && !currentList.includes(selected)) {
        input.value = '';
        pickerSearchMap.delete(pickerKey);
        setCategory('all');
        rebuild();
      }
      const index = currentList.indexOf(selected);
      if (index >= renderedCount) appendMore(index + 1);
      grid.querySelector('.selected')?.scrollIntoView({ block: 'center', inline: 'nearest' });
    });
    box.querySelector('[data-lock]')?.addEventListener('click', () => {
      const locks = currentLocks();
      locks[kind] = !locks[kind];
      syncRandomControls();
      persist();
    });
    return {
      activate() { if (!ready) rebuild(); },
      rebuild,
      setFolderAndTitle(folder, title) {
        box.dataset.folder = folder;
        titleEl.textContent = title;
      },
    };
  }

  // ==================== 收藏夹抽屉 & 加载连排顶栏 & 单人/连排共用角色编辑器 ====================
  function weaponOptionsHtml(charKey, curWeaponKey) {
    if (!WEAPONS.length) {
      return '<option value="Arcana">圣器</option>';
    }
    const charWKeys = charWeaponKeys(charKey);
    const ownWeapons = WEAPONS.filter((w) => charWKeys.includes(w.key));
    const otherWeapons = WEAPONS.filter((w) => !charWKeys.includes(w.key));
    const renderOpt = (w) => `<option value="${esc(w.key)}" ${w.key === curWeaponKey ? 'selected' : ''}>${esc(w.name)}</option>`;
    if (!ownWeapons.length) return WEAPONS.map(renderOpt).join('');
    return `<optgroup label="本实验体可用武器">${ownWeapons.map(renderOpt).join('')}</optgroup>
      <optgroup label="全部武器（自由混搭）">${otherWeapons.map(renderOpt).join('')}</optgroup>`;
  }

  function coreTraitOptionsHtml(curCoreKey) {
    if (!CORE_TRAITS.length) {
      return '<option value="7300101">星尘蓄势</option>';
    }
    const groupOrder = [
      { key: 'havoc', label: '破坏系核心' },
      { key: 'chaos', label: '混沌系核心' },
      { key: 'fort', label: '抵抗系核心' },
      { key: 'support', label: '支援系核心' },
    ];
    return groupOrder
      .map((g) => {
        const list = CORE_TRAITS.filter((t) => t.group === g.key);
        if (!list.length) return '';
        return `<optgroup label="${g.label}">${list
          .map((t) => `<option value="${esc(t.key)}" ${t.key === curCoreKey ? 'selected' : ''}>${esc(t.name)}</option>`)
          .join('')}</optgroup>`;
      })
      .join('');
  }

  function renderFavoritesDrawer() {
    const drawer = el('favoritesDrawer');
    if (el('favCountBadge')) el('favCountBadge').textContent = String(favorites.length);
    if (!drawer) return;
    drawer.hidden = editorViews[state.mode].tab !== 'favorites';
    if (drawer.hidden) return;

    const targetLabel = state.mode === 'squad'
      ? `载入至队员0${state.squad.selectedSlot + 1}`
      : '载入';

    const listHtml = favorites.length
      ? `<div class="fav-list">${favorites
          .map((fav, idx) => {
            const c = fav.config || {};
            const charZh = characterDisplayName(c.characterKey) || '实验体';
            const borderZh = cleanDisplayLabel(c.border, 'border') || '默认框';
            return `<div class="fav-item" data-fav-idx="${idx}">
              <div class="fav-item-thumbs">
                <img src="${assetPath(FOLDERS.characterPortraits, c.character)}" alt="">
                <img class="is-border" src="${assetPath(FOLDERS.borders, c.border)}" alt="">
              </div>
              <div class="fav-item-info">
                <div class="fav-item-name" title="${esc(fav.title)}">${esc(fav.title)}</div>
                <div class="fav-item-sub">${esc(charZh)} · ${esc(borderZh)} · 昵称「${esc(c.playerName || '—')}」</div>
              </div>
              <div class="fav-item-actions">
                <button type="button" class="fav-act-btn primary" data-fav-act="load">${targetLabel}</button>
                <button type="button" class="fav-act-btn" data-fav-act="overwrite" title="用当前正在编辑的搭配覆盖此收藏">覆盖</button>
                <button type="button" class="fav-act-btn" data-fav-act="rename" title="重命名此收藏">改名</button>
                <button type="button" class="fav-act-btn danger" data-fav-act="delete" title="删除">✕</button>
              </div>
            </div>`;
          })
          .join('')}</div>`
      : '<div class="fav-empty">暂无收藏方案 · 配好喜欢的铭牌后点击右上角「+ 收藏当前搭配」即可随时一键复用或装填加载连排！</div>';

    drawer.innerHTML = `<div class="fav-drawer-head">
        <span class="fav-drawer-title">★ 我的铭牌收藏夹（浏览器本地持久保存）</span>
        <button type="button" class="fav-save-btn" id="saveCurrentFavBtn">+ 收藏当前搭配</button>
      </div>
      ${listHtml}`;

    el('saveCurrentFavBtn')?.addEventListener('click', () => {
      const r = activeRole();
      const charZh = characterDisplayName(r.characterKey) || '实验体';
      const borderZh = cleanDisplayLabel(r.border, 'border') || '默认框';
      const defaultTitle = `${charZh} · ${borderZh}`;
      favorites.unshift({
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        title: defaultTitle,
        savedAt: Date.now(),
        config: cloneRoleConfig(r),
      });
      saveFavorites();
      renderFavoritesDrawer();
      showToast(`已收藏「${defaultTitle}」`);
    });

    drawer.querySelectorAll('.fav-item').forEach((row) => {
      const idx = Number(row.dataset.favIdx);
      const item = favorites[idx];
      if (!item) return;
      row.querySelector('[data-fav-act="load"]')?.addEventListener('click', () => {
        const restored = sanitizeRoleObj(cloneRoleConfig(item.config), makeRoleConfig());
        if (state.mode === 'squad') {
          restored.enabled = state.squad.members[state.squad.selectedSlot].enabled;
          state.squad.members[state.squad.selectedSlot] = restored;
          renderSquadHead();
          renderRoleEditor();
          renderPreview();
          showToast(`已将「${item.title}」载入至队员 0${state.squad.selectedSlot + 1}`);
        } else {
          state.role = restored;
          renderRoleEditor();
          renderPreview();
          showToast(`已载入收藏方案「${item.title}」`);
        }
      });
      row.querySelector('[data-fav-act="overwrite"]')?.addEventListener('click', () => {
        item.config = cloneRoleConfig(activeRole());
        item.savedAt = Date.now();
        saveFavorites();
        renderFavoritesDrawer();
        showToast(`已更新收藏方案「${item.title}」`);
      });
      row.querySelector('[data-fav-act="rename"]')?.addEventListener('click', () => {
        const nextName = window.prompt('请输入新的收藏方案名称：', item.title);
        if (nextName && nextName.trim()) {
          item.title = nextName.trim().slice(0, 36);
          saveFavorites();
          renderFavoritesDrawer();
        }
      });
      row.querySelector('[data-fav-act="delete"]')?.addEventListener('click', () => {
        favorites.splice(idx, 1);
        saveFavorites();
        renderFavoritesDrawer();
        showToast('已删除该条收藏');
      });
    });
  }

  function renderSquadHead() {
    const box = el('squadControlHead');
    if (!box) return;
    if (state.mode !== 'squad') {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    const sq = state.squad;
    const curMember = sq.members[sq.selectedSlot];

    box.innerHTML = `<div class="squad-head-card">
      <div class="slot-tabs">
        ${sq.members
          .map((m, i) => {
            const cZh = characterDisplayName(m.characterKey) || `0${i + 1}`;
            return `<button type="button" class="slot-tab${sq.selectedSlot === i ? ' active' : ''}${m.enabled !== false ? ' enabled' : ''}" data-sq-tab="${i}">0${i + 1} · ${esc(cZh)}</button>`;
          })
          .join('')}
      </div>
      <div class="squad-meta-row">
        <label class="switch-label">
          <input id="squadMemberEnabled" type="checkbox" ${curMember.enabled !== false ? 'checked' : ''}>
          启用本号位
        </label>
        <div style="display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap">
          <select id="squadNumSelect" class="squad-num-select" title="左上角加载界面小队编号">
            <option value="" ${sq.squadNumber === '' ? 'selected' : ''}>隐藏队标号</option>
            ${['01', '02', '03', '04', '05', '06', '07', '08']
              .map((n) => `<option value="${n}" ${sq.squadNumber === n ? 'selected' : ''}>小队 #${n}</option>`)
              .join('')}
          </select>
          <label class="switch-label" title="开启后队标数字呈现实机本队专属青色高亮">
            <input id="squadHighlightToggle" type="checkbox" ${sq.highlightMySquad ? 'checked' : ''}>
            本队青色
          </label>
        </div>
      </div>
      <label class="range-field">
        <span>卡片间距 <output id="squadGapVal">${sq.cardGap}px</output></span>
        <input id="squadGapRange" type="range" min="${SQUAD_GAP_MIN}" max="${SQUAD_GAP_MAX}" step="1" value="${sq.cardGap}" title="双击恢复默认间距">
      </label>
      <div class="squad-quick-actions">
        <button type="button" class="mini-reset-btn" id="copyFromSoloBtn" title="把「单人铭牌」模式当前配好的整张卡复制到本号位">📥 导入单人铭牌至本槽</button>
        <button type="button" class="mini-reset-btn" id="syncSquadFontBtn" title="将当前号位的字体与字号同步到全部号位">⇄ 同步字体与字号到全队</button>
      </div>
    </div>`;

    box.querySelectorAll('[data-sq-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        sq.selectedSlot = Number(b.dataset.sqTab);
        showSquadSelection = true;
        renderFavoritesDrawer();
        renderSquadHead();
        renderRoleEditor();
        renderPreview();
      });
    });

    el('squadMemberEnabled')?.addEventListener('change', (e) => {
      const enabledNow = sq.members.filter((m, idx) => (idx === sq.selectedSlot ? e.target.checked : m.enabled !== false)).length;
      if (enabledNow < 1) {
        e.target.checked = true;
        showToast('加载连排至少需保留 1 名队员');
        return;
      }
      curMember.enabled = e.target.checked;
      renderSquadHead();
      renderPreview();
    });

    el('squadNumSelect')?.addEventListener('change', (e) => {
      sq.squadNumber = e.target.value;
      renderPreview();
    });
    el('squadHighlightToggle')?.addEventListener('change', (e) => {
      sq.highlightMySquad = e.target.checked;
      renderPreview();
    });
    el('squadGapRange')?.addEventListener('input', (e) => {
      sq.cardGap = num(e.target.value, SQUAD_GAP_DEFAULT, SQUAD_GAP_MIN, SQUAD_GAP_MAX);
      el('squadGapVal').textContent = `${sq.cardGap}px`;
      renderPreview();
    });
    el('squadGapRange')?.addEventListener('dblclick', () => {
      sq.cardGap = SQUAD_GAP_DEFAULT;
      el('squadGapRange').value = sq.cardGap;
      el('squadGapVal').textContent = `${sq.cardGap}px`;
      renderPreview();
    });
    el('copyFromSoloBtn')?.addEventListener('click', () => {
      const cloned = cloneRoleConfig(state.role);
      cloned.enabled = curMember.enabled;
      sq.members[sq.selectedSlot] = sanitizeRoleObj(cloned, makeRoleConfig());
      renderSquadHead();
      renderRoleEditor();
      renderPreview();
      showToast(`已将单人铭牌搭配导入至队员 0${sq.selectedSlot + 1}`);
    });
    el('syncSquadFontBtn')?.addEventListener('click', () => {
      sq.members.forEach((m) => {
        m.fontKey = curMember.fontKey;
        m.customFont = curMember.customFont;
        m.nameFontSize = curMember.nameFontSize;
        m.skinFontSize = curMember.skinFontSize;
      });
      renderPreview();
      showToast('已将当前号位的字体与双行字号同步到全小队');
    });
  }

  function renderRoleEditor() {
    const r = activeRole();
    const tf = currentArtTransform(r);
    const box = el('roleEditor');
    const prevPanelScroll = panelScrollEl ? panelScrollEl.scrollTop : 0;
    const curWeapon = resolveWeaponInfo(r);
    const curCore = resolveCoreTraitInfo(r);

    box.innerHTML = `<div class="editor-card">
      <div class="field-inline" data-editor-group="text">
        <div class="field">
          <label for="rolePlayerName">玩家昵称（自定义文本）</label>
          <input id="rolePlayerName" type="text" maxlength="28" value="${esc(r.playerName)}">
        </div>
        <div class="field">
          <label for="roleSkinLabel">皮肤/头衔名（自定义文本）</label>
          <div style="display:flex;gap:5px">
            <input id="roleSkinLabel" type="text" maxlength="36" value="${esc(r.skinLabel)}">
            <input id="roleSkinColor" type="color" value="${esc(r.skinColor || '#78d9ff')}" title="自定义头衔颜色">
          </div>
          <div class="color-swatch-row">
            <span class="color-swatch-label">快捷色：</span>
            ${SKIN_COLOR_SWATCHES.map((sw) => `<button type="button" class="color-swatch-dot${(r.skinColor || '#78d9ff').toLowerCase() === sw.color ? ' active' : ''}" data-swatch="${sw.color}" style="background:${sw.color}" title="${esc(sw.title)}"></button>`).join('')}
          </div>
        </div>
      </div>

      <div data-editor-group="text">${fontSelectHtml('roleFontSelect', 'roleCustomFont', 'roleFontBar', r.fontKey || 'default', r.customFont, '铭牌文字字体（同步应用至预览与高清导出）')}</div>

      <section class="position-details" data-editor-group="adjust">
        <div class="mini-reset-bar">
          <button type="button" class="mini-reset-btn" id="resetRoleArt">↺ 复位立绘</button>
          <button type="button" class="mini-reset-btn" id="resetRoleText">↺ 复位文字</button>
          <button type="button" class="mini-reset-btn" id="resetRoleAvatar">↺ 复位头像</button>
          <button type="button" class="mini-reset-btn" id="resetRoleAllPos">↺ 全部归零复位</button>
          <span class="mini-reset-hint">双击滑块可单条归零</span>
        </div>
        <div class="position-grid">
          <label class="range-field"><span>玩家名字号 <output id="nameFsVal">${r.nameFontSize}px</output></span><input id="nameFs" type="range" min="10" max="27" step="0.5" value="${r.nameFontSize}"></label>
          <label class="range-field"><span>皮肤名字号 <output id="skinFsVal">${r.skinFontSize}px</output></span><input id="skinFs" type="range" min="9" max="24" step="0.5" value="${r.skinFontSize}"></label>
          <label class="range-field"><span>文字水平偏移 X <output id="textOffXVal">${fmtSigned(r.textOffsetX)}</output></span><input id="textOffX" type="range" min="-20" max="15" step="0.5" value="${r.textOffsetX}"></label>
          <label class="range-field"><span>文字垂直偏移 Y <output id="textOffYVal">${fmtSigned(r.textOffsetY)}</output></span><input id="textOffY" type="range" min="-20" max="20" step="0.5" value="${r.textOffsetY}"></label>

          <label class="range-field"><span><em id="artModeLblX" style="font-style:normal">${r.variant === 'full' ? '全身' : '半身'}立绘偏移 X</em><output id="artXVal">${fmtSigned(tf.x)}</output></span><input id="artX" type="range" min="-45" max="45" step="0.5" value="${tf.x}"></label>
          <label class="range-field"><span><em id="artModeLblY" style="font-style:normal">${r.variant === 'full' ? '全身' : '半身'}立绘偏移 Y</em><output id="artYVal">${fmtSigned(tf.y)}</output></span><input id="artY" type="range" min="-45" max="45" step="0.5" value="${tf.y}"></label>
          <label class="range-field range-full"><span><em id="artModeLblS" style="font-style:normal">${r.variant === 'full' ? '全身' : '半身'}立绘缩放</em><output id="artScaleVal">${tf.scale}%</output></span><input id="artScale" type="range" min="40" max="${maxArtScale(r)}" step="1" value="${tf.scale}"></label>

          <label class="range-field"><span>头像水平偏移 X <output id="roleAvXVal">${fmtSigned(r.avatarOffsetX)}</output></span><input id="roleAvX" type="range" min="-15" max="35" step="0.5" value="${r.avatarOffsetX}"></label>
          <label class="range-field"><span>头像垂直偏移 Y <output id="roleAvYVal">${fmtSigned(r.avatarOffsetY)}</output></span><input id="roleAvY" type="range" min="-20" max="20" step="0.5" value="${r.avatarOffsetY}"></label>
          <label class="range-field range-full"><span>头像缩放 <output id="roleAvScaleVal">${r.avatarScale}%</output></span><input id="roleAvScale" type="range" min="50" max="150" step="1" value="${r.avatarScale}"></label>
        </div>
      </section>

      <div class="badge-config-box" data-editor-group="text">
        <div class="editor-row-between">
          <label class="switch-label">
            <input id="roleShowBadges" type="checkbox" ${r.showBadges ? 'checked' : ''}>
            左上实机武器 &amp; 潜能图标
          </label>
          <label class="switch-label">
            <input id="roleShowAvatar" type="checkbox" ${r.showAvatar !== false ? 'checked' : ''}>
            左下玩家头像
          </label>
        </div>
        <div class="badge-select-grid" id="roleBadgeSelects" ${r.showBadges ? '' : 'hidden'}>
          <label class="badge-select-field">
            <span>武器类型</span>
            <select id="roleWeaponSelect" aria-label="武器图标">
              ${weaponOptionsHtml(r.characterKey, curWeapon?.key || 'Arcana')}
            </select>
          </label>
          <label class="badge-select-field">
            <span>核心潜能</span>
            <select id="roleCoreTrait" aria-label="核心潜能">
              ${coreTraitOptionsHtml(curCore?.key || '7300101')}
            </select>
          </label>
          <label class="badge-select-field">
            <span>副系潜能</span>
            <select id="roleSubTrait" aria-label="副系潜能">
              <option value="havoc" ${r.subTrait === 'havoc' ? 'selected' : ''}>破坏</option>
              <option value="chaos" ${r.subTrait === 'chaos' ? 'selected' : ''}>混沌</option>
              <option value="fort" ${r.subTrait === 'fort' ? 'selected' : ''}>抵抗</option>
              <option value="support" ${r.subTrait === 'support' ? 'selected' : ''}>支援</option>
            </select>
          </label>
        </div>
      </div>

      <nav class="material-tabs" aria-label="素材分类"></nav>
      ${pickerHtml('当前实验体', '实验体中文/英文名', 'character', FOLDERS.characterPortraits)}

      <div class="field skin-variant-field" data-editor-group="materials">
        <div class="skin-toggle">
          <button type="button" data-variant="half" class="${r.variant === 'half' ? 'active' : ''}">半身立绘</button>
          <button type="button" data-variant="full" class="${r.variant === 'full' ? 'active' : ''}">全身立绘</button>
        </div>
      </div>
      ${pickerHtml(`${characterDisplayName(r.characterKey)} 当前皮肤`, '皮肤中文名/编号', 'skin', r.variant === 'full' ? FOLDERS.fullSkins : FOLDERS.halfSkins)}
      ${pickerHtml('当前边框', '边框中文名/编号', 'border', FOLDERS.borders)}
      ${pickerHtml('当前背景', '背景中文名/编号', 'roleBackground', FOLDERS.characterBackgrounds)}
      ${pickerHtml('当前头像', '头像中文名/编号', 'avatar', FOLDERS.avatars)}
    </div>`;

    const syncSwatchDots = () => {
      const cur = (r.skinColor || '#78d9ff').toLowerCase();
      box.querySelectorAll('[data-swatch]').forEach((d) => {
        d.classList.toggle('active', d.dataset.swatch === cur);
      });
    };

    el('rolePlayerName').addEventListener('input', (e) => { r.playerName = e.target.value; renderPreview(); });
    el('roleSkinLabel').addEventListener('input', (e) => { r.skinLabel = e.target.value; renderPreview(); });
    el('roleSkinColor').addEventListener('input', (e) => {
      r.skinColor = e.target.value;
      syncSwatchDots();
      renderPreview();
    });
    box.querySelectorAll('[data-swatch]').forEach((dot) => {
      dot.addEventListener('click', () => {
        r.skinColor = dot.dataset.swatch;
        el('roleSkinColor').value = r.skinColor;
        syncSwatchDots();
        renderPreview();
      });
    });
    el('roleShowBadges').addEventListener('change', (e) => {
      r.showBadges = e.target.checked;
      if (el('roleBadgeSelects')) el('roleBadgeSelects').hidden = !r.showBadges;
      renderPreview();
    });
    el('roleShowAvatar').addEventListener('change', (e) => { r.showAvatar = e.target.checked; renderPreview(); });
    el('roleWeaponSelect').addEventListener('change', (e) => { r.weaponKey = e.target.value; renderPreview(); });
    el('roleCoreTrait').addEventListener('change', (e) => { r.coreTrait = e.target.value; renderPreview(); });
    el('roleSubTrait').addEventListener('change', (e) => { r.subTrait = e.target.value; renderPreview(); });

    el('roleFontSelect').addEventListener('change', (e) => {
      r.fontKey = e.target.value;
      const isCustom = r.fontKey === 'custom';
      el('roleFontBar').classList.toggle('has-custom', isCustom);
      el('roleCustomFont').hidden = !isCustom;
      if (isCustom) el('roleCustomFont').focus();
      renderPreview();
    });
    el('roleCustomFont').addEventListener('input', (e) => {
      r.customFont = e.target.value;
      renderPreview();
    });

    const syncSliderInputs = () => {
      const curTf = currentArtTransform();
      const modeWord = r.variant === 'full' ? '全身' : '半身';
      el('artModeLblX').textContent = `${modeWord}立绘偏移 X`;
      el('artModeLblY').textContent = `${modeWord}立绘偏移 Y`;
      el('artModeLblS').textContent = `${modeWord}立绘缩放`;
      el('nameFs').value = r.nameFontSize; el('nameFsVal').textContent = `${r.nameFontSize}px`;
      el('skinFs').value = r.skinFontSize; el('skinFsVal').textContent = `${r.skinFontSize}px`;
      el('textOffX').value = r.textOffsetX; el('textOffXVal').textContent = fmtSigned(r.textOffsetX);
      el('textOffY').value = r.textOffsetY; el('textOffYVal').textContent = fmtSigned(r.textOffsetY);
      el('artX').value = curTf.x; el('artXVal').textContent = fmtSigned(curTf.x);
      el('artY').value = curTf.y; el('artYVal').textContent = fmtSigned(curTf.y);
      el('artScale').max = maxArtScale(r);
      el('artScale').value = curTf.scale; el('artScaleVal').textContent = `${curTf.scale}%`;
      el('roleAvX').value = r.avatarOffsetX; el('roleAvXVal').textContent = fmtSigned(r.avatarOffsetX);
      el('roleAvY').value = r.avatarOffsetY; el('roleAvYVal').textContent = fmtSigned(r.avatarOffsetY);
      el('roleAvScale').value = r.avatarScale; el('roleAvScaleVal').textContent = `${r.avatarScale}%`;
    };

    const bindRoleProp = (id, outId, key, min, max, fmt) => {
      const inp = el(id); const out = el(outId);
      inp.title = '双击恢复该项默认值';
      inp.addEventListener('input', () => {
        r[key] = num(inp.value, r[key], min, max);
        out.textContent = fmt(r[key]);
        renderPreview();
      });
      inp.addEventListener('dblclick', () => {
        r[key] = ROLE_DEFAULTS[key];
        inp.value = r[key];
        out.textContent = fmt(r[key]);
        renderPreview();
      });
    };
    bindRoleProp('nameFs', 'nameFsVal', 'nameFontSize', 10, 27, (v) => `${v}px`);
    bindRoleProp('skinFs', 'skinFsVal', 'skinFontSize', 9, 24, (v) => `${v}px`);
    bindRoleProp('textOffX', 'textOffXVal', 'textOffsetX', -20, 15, (v) => fmtSigned(v));
    bindRoleProp('textOffY', 'textOffYVal', 'textOffsetY', -20, 20, (v) => fmtSigned(v));
    bindRoleProp('roleAvX', 'roleAvXVal', 'avatarOffsetX', -15, 35, (v) => fmtSigned(v));
    bindRoleProp('roleAvY', 'roleAvYVal', 'avatarOffsetY', -20, 20, (v) => fmtSigned(v));
    bindRoleProp('roleAvScale', 'roleAvScaleVal', 'avatarScale', 50, 150, (v) => `${v}%`);

    const bindArtTf = (id, outId, key, fmt) => {
      const inp = el(id); const out = el(outId);
      inp.title = '双击恢复该项默认值';
      inp.addEventListener('input', () => {
        const curTf = currentArtTransform();
        curTf[key] = num(inp.value, curTf[key], inp.min, inp.max);
        out.textContent = fmt(curTf[key]);
        renderPreview();
      });
      inp.addEventListener('dblclick', () => {
        const curTf = currentArtTransform();
        const defTf = r.variant === 'full' ? ROLE_DEFAULTS.fullTransform : ROLE_DEFAULTS.halfTransform;
        curTf[key] = defTf[key];
        inp.value = curTf[key];
        out.textContent = fmt(curTf[key]);
        renderPreview();
      });
    };
    bindArtTf('artX', 'artXVal', 'x', (v) => fmtSigned(v));
    bindArtTf('artY', 'artYVal', 'y', (v) => fmtSigned(v));
    bindArtTf('artScale', 'artScaleVal', 'scale', (v) => `${v}%`);

    el('resetRoleArt').addEventListener('click', () => {
      const defTf = r.variant === 'full' ? ROLE_DEFAULTS.fullTransform : ROLE_DEFAULTS.halfTransform;
      Object.assign(currentArtTransform(), defTf);
      syncSliderInputs();
      renderPreview();
      showToast(`已复位${r.variant === 'full' ? '全身' : '半身'}立绘偏移与缩放`);
    });
    el('resetRoleText').addEventListener('click', () => {
      r.nameFontSize = ROLE_DEFAULTS.nameFontSize;
      r.skinFontSize = ROLE_DEFAULTS.skinFontSize;
      r.textOffsetX = ROLE_DEFAULTS.textOffsetX;
      r.textOffsetY = ROLE_DEFAULTS.textOffsetY;
      syncSliderInputs();
      renderPreview();
      showToast('已复位名字与皮肤标题字号/偏移');
    });
    el('resetRoleAvatar').addEventListener('click', () => {
      r.avatarOffsetX = ROLE_DEFAULTS.avatarOffsetX;
      r.avatarOffsetY = ROLE_DEFAULTS.avatarOffsetY;
      r.avatarScale = ROLE_DEFAULTS.avatarScale;
      syncSliderInputs();
      renderPreview();
      showToast('已复位左下头像偏移与大小');
    });
    el('resetRoleAllPos').addEventListener('click', () => {
      r.halfTransform = { ...ROLE_DEFAULTS.halfTransform };
      r.fullTransform = { ...ROLE_DEFAULTS.fullTransform };
      r.nameFontSize = ROLE_DEFAULTS.nameFontSize;
      r.skinFontSize = ROLE_DEFAULTS.skinFontSize;
      r.textOffsetX = ROLE_DEFAULTS.textOffsetX;
      r.textOffsetY = ROLE_DEFAULTS.textOffsetY;
      r.avatarOffsetX = ROLE_DEFAULTS.avatarOffsetX;
      r.avatarOffsetY = ROLE_DEFAULTS.avatarOffsetY;
      r.avatarScale = ROLE_DEFAULTS.avatarScale;
      syncSliderInputs();
      renderPreview();
      showToast('已将全部立绘/文字/头像恢复至实机默认原点（保留所选装扮）');
    });

    const skinPickerCtrl = mountPicker(
      box,
      'skin',
      () => skinsFor(r.characterKey, r.variant),
      () => r.skin,
      (file) => {
        r.skin = file;
        r[r.variant === 'full' ? 'fullSkin' : 'halfSkin'] = file;
        r.skinLabel = displaySkinTitle(r.characterKey, file, r.variant);
        el('roleSkinLabel').value = r.skinLabel;
        renderPreview();
      }
    );

    box.querySelectorAll('[data-variant]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const prevAutoTitle = displaySkinTitle(r.characterKey, r.skin, r.variant);
        const hadCustomTitle = Boolean(r.skinLabel && r.skinLabel !== prevAutoTitle);
        r.variant = btn.dataset.variant;
        box.querySelectorAll('[data-variant]').forEach((b) => b.classList.toggle('active', b.dataset.variant === r.variant));
        r.skin = r.variant === 'full' ? r.fullSkin : r.halfSkin;
        if (!r.skin) r.skin = skinsFor(r.characterKey, r.variant)[0] || '';
        const nextAutoTitle = displaySkinTitle(r.characterKey, r.skin, r.variant);
        if (!hadCustomTitle || nextAutoTitle !== prevAutoTitle) {
          r.skinLabel = nextAutoTitle;
          el('roleSkinLabel').value = r.skinLabel;
        }
        syncSliderInputs();
        if (skinPickerCtrl) {
          skinPickerCtrl.setFolderAndTitle(
            r.variant === 'full' ? FOLDERS.fullSkins : FOLDERS.halfSkins,
            `${characterDisplayName(r.characterKey)} 当前皮肤`
          );
          skinPickerCtrl.rebuild(false);
        }
        renderPreview();
      })
    );

    const charPickerCtrl = mountPicker(box, 'character', basePortraits, () => r.character, (file) => {
      r.character = file;
      r.characterKey = characterForPortrait(file);
      r.weaponKey = defaultWeaponForChar(r.characterKey);
      r.halfSkin = findAsset(skinsFor(r.characterKey, 'half'), isDefaultSkinFile);
      r.fullSkin = findAsset(skinsFor(r.characterKey, 'full'), isDefaultSkinFile);
      r.skin = r.variant === 'full' ? r.fullSkin : r.halfSkin;
      r.skinLabel = displaySkinTitle(r.characterKey, r.skin, r.variant);
      el('roleSkinLabel').value = r.skinLabel;
      if (el('roleWeaponSelect')) {
        el('roleWeaponSelect').innerHTML = weaponOptionsHtml(r.characterKey, r.weaponKey);
      }
      if (state.mode === 'squad') {
        renderSquadHead();
      }
      if (skinPickerCtrl) {
        skinPickerCtrl.setFolderAndTitle(
          r.variant === 'full' ? FOLDERS.fullSkins : FOLDERS.halfSkins,
          `${characterDisplayName(r.characterKey)} 当前皮肤`
        );
        skinPickerCtrl.rebuild(false);
      }
      renderPreview();
    });

    const borderPickerCtrl = mountPicker(box, 'border', ASSET.borders, () => r.border, (file) => {
      r.border = file;
      renderPreview();
    });
    const bgPickerCtrl = mountPicker(box, 'roleBackground', ASSET.characterBackgrounds, () => r.background, (file) => {
      r.background = file;
      renderPreview();
    });
    const avPickerCtrl = mountPicker(box, 'avatar', ASSET.avatars, () => r.avatar, (file) => {
      r.avatar = file;
      renderPreview();
    });

    const ctrlMap = {
      character: charPickerCtrl,
      skin: skinPickerCtrl,
      border: borderPickerCtrl,
      roleBackground: bgPickerCtrl,
      avatar: avPickerCtrl,
    };
    mountEditorTabs(box, ctrlMap);

    if (panelScrollEl && prevPanelScroll > 0) {
      panelScrollEl.scrollTop = prevPanelScroll;
    }
  }

  // ==================== 右侧编辑器：队伍大厅 ====================
  function renderTeamEditor() {
    const prevPanelScroll = panelScrollEl ? panelScrollEl.scrollTop : 0;
    const tabs = el('teamSlotTabs');
    tabs.innerHTML = state.teamSlots
      .map((s, i) => `<button type="button" class="slot-tab${state.selectedTeamSlot === i ? ' active' : ''}${s.enabled ? ' enabled' : ''}" data-idx="${i}">号位 0${i + 1}</button>`)
      .join('');
    tabs.querySelectorAll('.slot-tab').forEach((b) =>
      b.addEventListener('click', () => {
        state.selectedTeamSlot = Number(b.dataset.idx);
        renderTeamEditor();
        renderPreview();
      })
    );

    const activeCount = state.teamSlots.filter((s) => s.enabled).length;
    el('teamCount').textContent = `0${activeCount}/04`;

    const slot = state.teamSlots[state.selectedTeamSlot];
    const minW = num(slot.nameMinWidth, TEAM_SLOT_DEFAULTS.nameMinWidth, 18, 75);
    const box = el('teamEditor');
    box.innerHTML = `<div class="editor-card">
      <div class="editor-row-between" data-editor-group="text">
        <label class="switch-label"><input id="teamSlotEnabled" type="checkbox" ${slot.enabled ? 'checked' : ''}> 启用该队友槽位</label>
        <label class="switch-label"><input id="teamShowClosed" type="checkbox" ${state.showClosedTeamSlots ? 'checked' : ''}> 显示未启用空槽</label>
      </div>
      <div class="field-inline" data-editor-group="text">
        <div class="field"><label for="teamName">玩家昵称</label><input id="teamName" type="text" maxlength="24" value="${esc(slot.name)}"></div>
        <div class="field">
          <label for="teamStatus">左上角状态字</label>
          <select id="teamStatus">
            <option value="大厅" ${slot.statusText === '大厅' ? 'selected' : ''}>■ 大厅（绿）</option>
            <option value="正在确认结果" ${slot.statusText === '正在确认结果' ? 'selected' : ''}>■ 正在确认结果（蓝）</option>
            <option value="" ${slot.statusText === '' ? 'selected' : ''}>隐藏状态字</option>
          </select>
        </div>
      </div>

      <div data-editor-group="text">${fontSelectHtml('teamFontSelect', 'teamCustomFont', 'teamFontBar', state.teamFontKey || 'default', state.teamCustomFont, '全队名字牌字体（统一应用至全队与导出图）')}</div>

      <div class="inline-size-sync" data-editor-group="adjust">
        <label class="range-field">
          <span>当前槽位名字字号 <output id="tQuickFsVal">${slot.nameFontSize}px</output></span>
          <input id="tQuickFs" type="range" min="10" max="24" step="0.5" value="${slot.nameFontSize}" title="双击恢复默认 ${TEAM_SLOT_DEFAULTS.nameFontSize}px">
        </label>
        <button type="button" class="sync-pill-btn" id="syncTeamFontSizeAll" title="将当前号位的名字字号一键同步应用到全部 4 个队友槽位">⇄ 同步字号到全队</button>
      </div>

      <section class="position-details" data-editor-group="adjust">
        <div class="mini-reset-bar">
          <button type="button" class="mini-reset-btn" id="resetTeamSlotPos">↺ 复位本槽坐标</button>
          <button type="button" class="mini-reset-btn" id="syncTeamPosAll">⇄ 同步本槽坐标到全队</button>
          <span class="mini-reset-hint">双击滑块可单条归零</span>
        </div>
        <div class="position-grid">
          <label class="range-field"><span>名字字号 <output id="tNameFsVal">${slot.nameFontSize}px</output></span><input id="tNameFs" type="range" min="10" max="24" step="0.5" value="${slot.nameFontSize}"></label>
          <label class="range-field"><span>底条不透明度 <output id="tNameOpVal">${slot.nameBgOpacity}%</output></span><input id="tNameOp" type="range" min="0" max="95" step="1" value="${slot.nameBgOpacity}"></label>
          <label class="range-field range-full"><span>名字牌最小宽度 <output id="tNameMinWVal">${minW}%</output></span><input id="tNameMinW" type="range" min="18" max="75" step="0.5" value="${minW}"></label>
          <label class="range-field"><span>名字水平偏移 X <output id="tNameXVal">${fmtSigned(slot.nameOffsetX)}</output></span><input id="tNameX" type="range" min="-30" max="30" step="0.2" value="${slot.nameOffsetX}"></label>
          <label class="range-field"><span>名字垂直偏移 Y <output id="tNameOffVal">${fmtSigned(slot.nameOffsetY)}</output></span><input id="tNameOff" type="range" min="-10" max="15" step="0.2" value="${slot.nameOffsetY}"></label>

          <label class="range-field"><span>头像水平偏移 X <output id="tAvXVal">${fmtSigned(slot.avatarOffsetX)}</output></span><input id="tAvX" type="range" min="-30" max="30" step="0.2" value="${slot.avatarOffsetX}"></label>
          <label class="range-field"><span>头像垂直偏移 Y <output id="tAvYVal">${fmtSigned(slot.avatarOffsetY)}</output></span><input id="tAvY" type="range" min="-25" max="25" step="0.2" value="${slot.avatarOffsetY}"></label>
          <label class="range-field range-full"><span>头像缩放 <output id="tAvSVal">${slot.avatarScale}%</output></span><input id="tAvS" type="range" min="50" max="150" step="1" value="${slot.avatarScale}"></label>
        </div>
      </section>
      <nav class="material-tabs" aria-label="素材分类"></nav>
      ${pickerHtml('队伍格背景', '队伍背景中文名/编号', 'background', FOLDERS.teamBackgrounds)}
      ${pickerHtml('玩家头像', '头像中文名/编号', 'avatar', FOLDERS.avatars)}
    </div>`;

    el('teamSlotEnabled').addEventListener('change', (e) => {
      slot.enabled = e.target.checked;
      const curTab = tabs.querySelector(`[data-idx="${state.selectedTeamSlot}"]`);
      if (curTab) curTab.classList.toggle('enabled', slot.enabled);
      const cnt = state.teamSlots.filter((s) => s.enabled).length;
      el('teamCount').textContent = `0${cnt}/04`;
      renderPreview();
    });
    el('teamShowClosed').addEventListener('change', (e) => { state.showClosedTeamSlots = e.target.checked; renderPreview(); });
    el('teamName').addEventListener('input', (e) => { slot.name = e.target.value; renderPreview(); });
    el('teamStatus').addEventListener('change', (e) => {
      slot.statusText = e.target.value;
      slot.statusBusy = slot.statusText === '正在确认结果';
      renderPreview();
    });

    el('teamFontSelect').addEventListener('change', (e) => {
      state.teamFontKey = e.target.value;
      const isCustom = state.teamFontKey === 'custom';
      el('teamFontBar').classList.toggle('has-custom', isCustom);
      el('teamCustomFont').hidden = !isCustom;
      if (isCustom) el('teamCustomFont').focus();
      renderPreview();
    });
    el('teamCustomFont').addEventListener('input', (e) => {
      state.teamCustomFont = e.target.value;
      renderPreview();
    });

    const syncTeamSliders = () => {
      el('tQuickFs').value = slot.nameFontSize; el('tQuickFsVal').textContent = `${slot.nameFontSize}px`;
      el('tNameFs').value = slot.nameFontSize; el('tNameFsVal').textContent = `${slot.nameFontSize}px`;
      el('tNameOp').value = slot.nameBgOpacity; el('tNameOpVal').textContent = `${slot.nameBgOpacity}%`;
      el('tNameMinW').value = slot.nameMinWidth; el('tNameMinWVal').textContent = `${slot.nameMinWidth}%`;
      el('tNameX').value = slot.nameOffsetX; el('tNameXVal').textContent = fmtSigned(slot.nameOffsetX);
      el('tNameOff').value = slot.nameOffsetY; el('tNameOffVal').textContent = fmtSigned(slot.nameOffsetY);
      el('tAvX').value = slot.avatarOffsetX; el('tAvXVal').textContent = fmtSigned(slot.avatarOffsetX);
      el('tAvY').value = slot.avatarOffsetY; el('tAvYVal').textContent = fmtSigned(slot.avatarOffsetY);
      el('tAvS').value = slot.avatarScale; el('tAvSVal').textContent = `${slot.avatarScale}%`;
    };

    el('tQuickFs').addEventListener('input', () => {
      slot.nameFontSize = num(el('tQuickFs').value, slot.nameFontSize, 10, 24);
      el('tQuickFsVal').textContent = `${slot.nameFontSize}px`;
      el('tNameFs').value = slot.nameFontSize;
      el('tNameFsVal').textContent = `${slot.nameFontSize}px`;
      renderPreview();
    });
    el('tQuickFs').addEventListener('dblclick', () => {
      slot.nameFontSize = TEAM_SLOT_DEFAULTS.nameFontSize;
      syncTeamSliders();
      renderPreview();
    });
    el('syncTeamFontSizeAll').addEventListener('click', () => {
      state.teamSlots.forEach((s) => { s.nameFontSize = slot.nameFontSize; });
      renderPreview();
      showToast(`已将名字字号 ${slot.nameFontSize}px 同步到全队所有槽位`);
    });

    const bind = (id, outId, key, min, max, fmt) => {
      const inp = el(id); const out = el(outId);
      inp.title = '双击恢复该项默认值';
      inp.addEventListener('input', () => {
        slot[key] = num(inp.value, slot[key], min, max);
        out.textContent = fmt(slot[key]);
        renderPreview();
      });
      inp.addEventListener('dblclick', () => {
        slot[key] = TEAM_SLOT_DEFAULTS[key];
        inp.value = slot[key];
        out.textContent = fmt(slot[key]);
        renderPreview();
      });
    };
    bind('tNameFs', 'tNameFsVal', 'nameFontSize', 10, 24, (v) => {
      if (el('tQuickFs')) { el('tQuickFs').value = v; el('tQuickFsVal').textContent = `${v}px`; }
      return `${v}px`;
    });
    bind('tNameOp', 'tNameOpVal', 'nameBgOpacity', 0, 95, (v) => `${v}%`);
    bind('tNameMinW', 'tNameMinWVal', 'nameMinWidth', 18, 75, (v) => `${v}%`);
    bind('tNameX', 'tNameXVal', 'nameOffsetX', -30, 30, (v) => fmtSigned(v));
    bind('tNameOff', 'tNameOffVal', 'nameOffsetY', -10, 15, (v) => fmtSigned(v));
    bind('tAvX', 'tAvXVal', 'avatarOffsetX', -30, 30, (v) => fmtSigned(v));
    bind('tAvY', 'tAvYVal', 'avatarOffsetY', -25, 25, (v) => fmtSigned(v));
    bind('tAvS', 'tAvSVal', 'avatarScale', 50, 150, (v) => `${v}%`);

    el('resetTeamSlotPos').addEventListener('click', () => {
      Object.assign(slot, TEAM_SLOT_DEFAULTS);
      syncTeamSliders();
      renderPreview();
      showToast(`号位 0${state.selectedTeamSlot + 1} 坐标已恢复默认对称校准（保留背景与头像）`);
    });
    el('syncTeamPosAll').addEventListener('click', () => {
      const keys = Object.keys(TEAM_SLOT_DEFAULTS);
      state.teamSlots.forEach((s) => {
        keys.forEach((k) => { s[k] = slot[k]; });
      });
      renderPreview();
      showToast('已将当前号位的头像与名字牌尺寸/坐标同步到全队');
    });

    mountEditorTabs(box, {
      background: mountPicker(box, 'background', ASSET.teamBackgrounds, () => slot.background, (f) => { slot.background = f; renderPreview(); }),
      avatar: mountPicker(box, 'avatar', ASSET.avatars, () => slot.avatar, (f) => { slot.avatar = f; renderPreview(); }),
    });

    if (panelScrollEl && prevPanelScroll > 0) {
      panelScrollEl.scrollTop = prevPanelScroll;
    }
  }

  // ==================== 画布直接拖拽移动立绘 + 滚轮/双指捏合缩放立绘（桌面与手机双端 120fps 原位丝滑交互） ====================
  const isTouchPrimary = () => Boolean(window.matchMedia?.('(pointer: coarse)')?.matches || 'ontouchstart' in window);
  const isInAppWebView = () => /MicroMessenger|QQ\/|TIM\/|Weibo/i.test(navigator.userAgent || '');

  let currentStageScale = 1;
  let currentStageNatW = 306;
  let currentStageNatH = 560;
  let currentStageMaxScale = 0.88;
  let artEditing = false;
  let showSquadSelection = false;
  let dragCtx = null;
  let pinchCtx = null;

  function computeStageFit(natW, natH, maxScale) {
    const stageEl = el('previewStage');
    const pad = window.innerWidth <= 960 ? 12 : 24;
    const availW = Math.max(120, (stageEl?.clientWidth || 360) - pad);
    const availH = Math.max(120, (stageEl?.clientHeight || 360) - pad);
    return clamp(Math.min(maxScale, availW / natW, availH / natH), 0.16, maxScale);
  }

  function updateStageScaleOnly() {
    const box = document.querySelector('#previewGrid .preview-scale-box');
    const inner = document.querySelector('#previewGrid .preview-scale-inner');
    if (!box || !inner) return;
    currentStageScale = computeStageFit(currentStageNatW, currentStageNatH, currentStageMaxScale);
    box.style.width = `${(currentStageNatW * currentStageScale).toFixed(1)}px`;
    box.style.height = `${(currentStageNatH * currentStageScale).toFixed(1)}px`;
    inner.style.transform = `scale(${currentStageScale.toFixed(4)})`;
  }

  function getActiveRoleCardEl() {
    if (state.mode === 'squad') {
      return document.querySelector(`#previewGrid [data-squad-idx="${state.squad.selectedSlot}"]`);
    }
    return el('rolePlateCard');
  }

  function updateRoleArtInPlace(cardEl = getActiveRoleCardEl(), roleObj = activeRole()) {
    const skinImg = cardEl ? cardEl.querySelector('.role-skin-img') : null;
    if (!skinImg || !roleObj) {
      renderPreview();
      return;
    }
    const m = computeRoleMetrics(roleObj);
    skinImg.style.left = `${m.artX.toFixed(2)}%`;
    skinImg.style.top = `${m.artY.toFixed(2)}%`;
    skinImg.style.width = `${m.artWidth.toFixed(2)}%`;
    persist();
  }

  function syncArtSlidersDom(tf) {
    if (el('artX')) { el('artX').value = tf.x; el('artXVal').textContent = fmtSigned(tf.x); }
    if (el('artY')) { el('artY').value = tf.y; el('artYVal').textContent = fmtSigned(tf.y); }
    if (el('artScale')) { el('artScale').value = tf.scale; el('artScaleVal').textContent = `${tf.scale}%`; }
  }

  function touchDist(t1, t2) {
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
  }

  function syncSquadSelection() {
    document.querySelectorAll('#previewGrid [data-squad-idx]').forEach((node) => {
      node.classList.toggle('is-squad-selected',
        showSquadSelection && Number(node.dataset.squadIdx) === state.squad.selectedSlot);
    });
  }

  el('previewStage').addEventListener('click', (event) => {
    if (state.mode === 'squad' && !event.target.closest('[data-squad-idx]')) {
      showSquadSelection = false;
      syncSquadSelection();
    }
  });

  function selectSquadSlotInPlace(squadIdx) {
    if (squadIdx === null || state.mode !== 'squad') return;
    const changed = state.squad.selectedSlot !== squadIdx;
    state.squad.selectedSlot = squadIdx;
    showSquadSelection = true;
    syncSquadSelection();
    if (!changed) return;
    renderFavoritesDrawer();
    renderSquadHead();
    renderRoleEditor();
    persist();
  }

  function syncArtEditButton() {
    const button = el('artEditButton');
    button.hidden = state.mode === 'team';
    button.setAttribute('aria-pressed', String(artEditing));
    button.title = artEditing ? '退出立绘编辑（Esc）' : '编辑立绘（拖动、滚轮或双指缩放）';
    button.setAttribute('aria-label', button.title);
    el('previewGrid').classList.toggle('is-art-editing', artEditing);
  }

  function setArtEditing(enabled) {
    if (!enabled) {
      cancelArtGesture();
      finishEditGroup();
    }
    artEditing = enabled;
    syncArtEditButton();
  }

  el('artEditButton').addEventListener('click', () => setArtEditing(!artEditing));

  function bindRoleCanvasGesture(cardEl, roleObj, squadIdx = null) {
    if (!cardEl || !roleObj) return;
    cardEl.addEventListener('dragstart', (e) => e.preventDefault());
    cardEl.addEventListener('click', () => selectSquadSlotInPlace(squadIdx));
    cardEl.addEventListener('mousedown', (e) => {
      if (!artEditing || e.button !== 0) return;
      e.preventDefault();
      selectSquadSlotInPlace(squadIdx);
      groupEdit(cardEl);
      const tf = currentArtTransform(roleObj);
      dragCtx = { startX: e.clientX, startY: e.clientY, origX: tf.x, origY: tf.y, cardEl, roleObj };
    });
    cardEl.addEventListener('wheel', (e) => {
      if (!artEditing) return;
      e.preventDefault();
      selectSquadSlotInPlace(squadIdx);
      groupEdit(cardEl.id || roleObj, 250);
      const tf = currentArtTransform(roleObj);
      const delta = e.deltaY < 0 ? 3 : -3;
      tf.scale = clamp(tf.scale + delta, 40, maxArtScale(roleObj));
      syncArtSlidersDom(tf);
      updateRoleArtInPlace(cardEl, roleObj);
    }, { passive: false });

    cardEl.addEventListener('touchstart', (e) => {
      if (!artEditing) return;
      selectSquadSlotInPlace(squadIdx);
      groupEdit(cardEl);
      if (e.touches.length === 1) {
        const t = e.touches[0];
        const tf = currentArtTransform(roleObj);
        pinchCtx = null;
        dragCtx = { startX: t.clientX, startY: t.clientY, origX: tf.x, origY: tf.y, cardEl, roleObj };
      } else if (e.touches.length >= 2) {
        e.preventDefault();
        const tf = currentArtTransform(roleObj);
        dragCtx = null;
        pinchCtx = {
          startDist: Math.max(20, touchDist(e.touches[0], e.touches[1])),
          origScale: tf.scale,
          cardEl,
          roleObj,
        };
      }
    }, { passive: false });

    cardEl.addEventListener('touchmove', (e) => {
      if (!artEditing) return;
      if (e.touches.length >= 2 && pinchCtx) {
        e.preventDefault();
        const dist = Math.max(20, touchDist(e.touches[0], e.touches[1]));
        const tf = currentArtTransform(pinchCtx.roleObj);
        tf.scale = Math.round(clamp(pinchCtx.origScale * (dist / pinchCtx.startDist), 40, maxArtScale(pinchCtx.roleObj)));
        syncArtSlidersDom(tf);
        updateRoleArtInPlace(pinchCtx.cardEl, pinchCtx.roleObj);
      } else if (e.touches.length === 1 && dragCtx) {
        e.preventDefault();
        const t = e.touches[0];
        const sc = Math.max(0.2, currentStageScale);
        const tf = currentArtTransform(dragCtx.roleObj);
        const dxPct = ((t.clientX - dragCtx.startX) / (306 * sc)) * 100;
        const dyPct = ((t.clientY - dragCtx.startY) / (560 * sc)) * 100;
        tf.x = Math.round(clamp(dragCtx.origX + dxPct, -45, 45) * 2) / 2;
        tf.y = Math.round(clamp(dragCtx.origY + dyPct, -45, 45) * 2) / 2;
        syncArtSlidersDom(tf);
        updateRoleArtInPlace(dragCtx.cardEl, dragCtx.roleObj);
      }
    }, { passive: false });

    const endTouch = (e) => {
      if (!e.touches || e.touches.length === 0) {
        dragCtx = null;
        pinchCtx = null;
        finishEditGroup();
      } else if (e.touches.length === 1) {
        const t = e.touches[0];
        const tf = currentArtTransform(roleObj);
        pinchCtx = null;
        dragCtx = { startX: t.clientX, startY: t.clientY, origX: tf.x, origY: tf.y, cardEl, roleObj };
      }
    };
    cardEl.addEventListener('touchend', endTouch);
    cardEl.addEventListener('touchcancel', cancelArtGesture);
  }

  window.addEventListener('mousemove', (e) => {
    if (!dragCtx || (state.mode !== 'role' && state.mode !== 'squad')) return;
    const sc = Math.max(0.2, currentStageScale);
    const tf = currentArtTransform(dragCtx.roleObj);
    const dxPct = ((e.clientX - dragCtx.startX) / (306 * sc)) * 100;
    const dyPct = ((e.clientY - dragCtx.startY) / (560 * sc)) * 100;
    tf.x = Math.round(clamp(dragCtx.origX + dxPct, -45, 45) * 2) / 2;
    tf.y = Math.round(clamp(dragCtx.origY + dyPct, -45, 45) * 2) / 2;
    syncArtSlidersDom(tf);
    updateRoleArtInPlace(dragCtx.cardEl, dragCtx.roleObj);
  });
  window.addEventListener('mouseup', () => {
    if (!dragCtx) return;
    dragCtx = null;
    finishEditGroup();
  });
  function cancelArtGesture() {
    if (!dragCtx && !pinchCtx) return;
    dragCtx = null;
    pinchCtx = null;
    finishEditGroup(true);
  }
  window.addEventListener('blur', cancelArtGesture);

  function renderRoleCardArticleHtml(r, opts = {}) {
    const { idAttr = '', extraClass = '', extraAttrs = '' } = opts;
    const m = computeRoleMetrics(r);
    const roleFont = resolveFontFamily(r.fontKey, r.customFont);
    const skinFolder = r.variant === 'full' ? FOLDERS.fullSkins : FOLDERS.halfSkins;
    const bgFitStyle = USE_EXTRACTED ? '' : 'object-fit:cover;';
    const borderFitStyle = USE_EXTRACTED ? '' : 'object-fit:contain;';

    const showAv = r.showAvatar !== false && Boolean(r.avatar);
    const textRightX306 = 306 * (1 - m.textRight / 100);
    const avRightX306 = showAv ? 306 * ((m.avatarX + m.avatarWidth / 2) / 100) + 8 : 306 * 0.13;
    const maxRoleTextW = Math.max(76, textRightX306 - avRightX306);
    const effSkinFs = measureFitFontPx(r.skinLabel, maxRoleTextW, r.skinFontSize, 10, 700, roleFont);
    const effNameFs = measureFitFontPx(r.playerName, maxRoleTextW, r.nameFontSize, 11, 800, roleFont);

    const wInfo = resolveWeaponInfo(r);
    const cInfo = resolveCoreTraitInfo(r);
    const sInfo = resolveSubTraitInfo(r);

    const weaponBadgeHtml = wInfo?.file
      ? `<span class="role-badge-weapon" title="${esc(wInfo.name)}"><img src="${assetPath(FOLDERS.weapons, wInfo.file)}" alt="${esc(wInfo.name)}"></span>`
      : `<span class="role-badge-weapon">${WEAPON_ICON_SVG}</span>`;
    const coreBadgeHtml = cInfo?.file
      ? `<span class="role-badge-trait is-real-icon" title="${esc(cInfo.name)}"><img src="${assetPath(FOLDERS.traits, cInfo.file)}" alt="${esc(cInfo.name)}"></span>`
      : `<span class="role-badge-trait ${esc(cInfo?.group || 'chaos')}"></span>`;
    const subBadgeHtml = sInfo?.file
      ? `<span class="role-badge-trait is-real-icon" title="${esc(sInfo.name)}"><img src="${assetPath(FOLDERS.traits, sInfo.file)}" alt="${esc(sInfo.name)}"></span>`
      : `<span class="role-badge-trait ${esc(r.subTrait || 'chaos')}"></span>`;

    return `<article class="role-plate-card${extraClass ? ` ${extraClass}` : ''}"${idAttr ? ` id="${idAttr}"` : ''}${extraAttrs ? ` ${extraAttrs}` : ''}>
      <div class="role-plate-inner${r.background ? '' : ' no-bg'}">
        ${r.background ? `<img class="role-bg-img" style="${bgFitStyle}" src="${assetPath(FOLDERS.characterBackgrounds, r.background)}" alt="">` : ''}
        ${r.skin ? `<div class="role-skin-clip"><img class="role-skin-img" style="left:${m.artX.toFixed(2)}%;top:${m.artY.toFixed(2)}%;width:${m.artWidth.toFixed(2)}%" src="${assetPath(skinFolder, r.skin)}" alt=""></div>` : ''}
        ${!r.border ? '<div class="role-nameplate-bar"></div>' : ''}
      </div>
      ${r.showBadges ? `<div class="role-side-badges">${weaponBadgeHtml}${coreBadgeHtml}${subBadgeHtml}</div>` : ''}
      ${r.border ? `<img class="role-border-img" style="${borderFitStyle}" src="${assetPath(FOLDERS.borders, r.border)}" alt="">` : ''}
      ${showAv ? `<img class="role-player-avatar" style="left:${m.avatarX.toFixed(2)}%;top:${m.avatarY.toFixed(2)}%;width:${m.avatarWidth.toFixed(2)}%" src="${assetPath(FOLDERS.avatars, r.avatar)}" alt="">` : ''}
      <div class="role-text-group" style="right:${m.textRight.toFixed(2)}%;top:${m.textY.toFixed(2)}%;max-width:${maxRoleTextW.toFixed(1)}px;font-family:${esc(roleFont)}">
        <span class="role-skin-title" style="color:${esc(r.skinColor || '#78d9ff')};font-size:${effSkinFs}px">${esc(r.skinLabel)}</span>
        <strong class="role-player-name" style="font-size:${effNameFs}px">${esc(r.playerName)}</strong>
      </div>
    </article>`;
  }

  // ==================== 实时预览渲染 ====================
  function renderPreview() {
    const grid = el('previewGrid');
    const modeClass = state.mode === 'role' ? 'is-role-mode' : state.mode === 'squad' ? 'is-squad-mode' : 'is-team-mode';
    grid.className = `preview-grid ${modeClass}`;
    syncArtEditButton();

    if (state.mode === 'role') {
      const r = state.role;
      currentStageNatW = 306;
      currentStageNatH = 560;
      currentStageMaxScale = 0.88;
      currentStageScale = computeStageFit(currentStageNatW, currentStageNatH, currentStageMaxScale);

      grid.innerHTML = `<div class="preview-scale-box" style="width:${(306 * currentStageScale).toFixed(1)}px;height:${(560 * currentStageScale).toFixed(1)}px">
        <div class="preview-scale-inner" style="width:306px;height:560px;transform:scale(${currentStageScale.toFixed(4)})">
          ${renderRoleCardArticleHtml(r, { idAttr: 'rolePlateCard' })}
        </div>
      </div>`;

      bindRoleCanvasGesture(el('rolePlateCard'), r, null);
      el('previewEyebrow').textContent = '单人角色加载界面';
      el('previewTitle').textContent = '角色加载铭牌';
      el('slotSummary').textContent = r.variant === 'full' ? '全身模式' : '半身模式';
    } else if (state.mode === 'squad') {
      const sq = state.squad;
      const activeEntries = sq.members
        .map((member, idx) => ({ member, idx }))
        .filter((it) => it.member.enabled !== false);
      const count = Math.max(1, activeEntries.length);
      const stepX = squadCardStep(sq);
      const hasNum = Boolean(sq.squadNumber);
      const topPad = hasNum ? 52 : 0;

      currentStageNatW = ROLE_CARD_WIDTH + (count - 1) * stepX;
      currentStageNatH = 560 + topPad;
      currentStageMaxScale = 0.96;
      currentStageScale = computeStageFit(currentStageNatW, currentStageNatH, currentStageMaxScale);

      const cardsHtml = activeEntries
        .map(({ member, idx }) => {
          const isSel = showSquadSelection && sq.selectedSlot === idx;
          return renderRoleCardArticleHtml(member, {
            extraClass: `is-squad-member${isSel ? ' is-squad-selected' : ''}`,
            extraAttrs: `data-squad-idx="${idx}" title="点击选中队员 0${idx + 1}"`,
          });
        })
        .join('');

      grid.innerHTML = `<div class="preview-scale-box" style="width:${(currentStageNatW * currentStageScale).toFixed(1)}px;height:${(currentStageNatH * currentStageScale).toFixed(1)}px">
        <div class="preview-scale-inner" style="width:${currentStageNatW}px;height:${currentStageNatH}px;transform:scale(${currentStageScale.toFixed(4)})">
          <div class="squad-stage-wrap">
            ${hasNum ? `<div class="squad-num-watermark${sq.highlightMySquad ? ' is-my-squad' : ''}">${esc(sq.squadNumber)}</div>` : ''}
            <div class="squad-cards-row" style="--squad-gap:${sq.cardGap}px">${cardsHtml}</div>
          </div>
        </div>
      </div>`;

      activeEntries.forEach(({ member, idx }) => {
        const cardNode = grid.querySelector(`[data-squad-idx="${idx}"]`);
        bindRoleCanvasGesture(cardNode, member, idx);
      });

      el('previewEyebrow').textContent = '小队加载界面 · 连排预览';
      el('previewTitle').textContent = '加载连排';
      el('slotSummary').textContent = `${count} / ${sq.members.length} 人连排`;
    } else {
      const teamFont = resolveFontFamily(state.teamFontKey, state.teamCustomFont);
      const indexedSlots = state.teamSlots
        .map((s, idx) => ({ s, idx }))
        .filter((entry) => state.showClosedTeamSlots || entry.s.enabled);
      const slotCount = Math.max(1, indexedSlots.length);
      currentStageNatW = slotCount * 282 + (slotCount - 1) * 8;
      currentStageNatH = 643;
      currentStageMaxScale = 0.95;
      currentStageScale = computeStageFit(currentStageNatW, currentStageNatH, currentStageMaxScale);

      const slotsHtml = indexedSlots
        .map(({ s, idx }) => {
          const isEditing = state.selectedTeamSlot === idx;
          if (!s.enabled) {
            return `<article class="team-lobby-slot is-closed${isEditing ? ' is-editing-slot' : ''}" data-slot-idx="${idx}" title="点击切换到号位 0${idx + 1}"><span class="closed-watermark">空槽位</span></article>`;
          }
          const tm = computeTeamMetrics(s);
          const bgAlpha = (num(s.nameBgOpacity, TEAM_SLOT_DEFAULTS.nameBgOpacity, 0, 95) / 100).toFixed(2);
          const label = s.name || '玩家';
          const effSlotFs = measureFitFontPx(label, 282 * 0.88 - 22, s.nameFontSize, 10, 700, teamFont);

          return `<article class="team-lobby-slot${isEditing ? ' is-editing-slot' : ''}" data-slot-idx="${idx}" title="点击编辑号位 0${idx + 1}">
            ${s.background ? `<img class="team-bg-img" style="${teamBgInlineStyle(s.background)}" src="${assetPath(FOLDERS.teamBackgrounds, s.background)}" alt="">` : ''}
            ${s.statusText ? `<span class="team-status-tag${s.statusBusy ? ' busy' : ''}" style="font-family:${esc(teamFont)}">${esc(s.statusText)}</span>` : ''}
            ${s.avatar ? `<div class="team-avatar-box" style="left:${tm.avX.toFixed(2)}%;top:${tm.avY.toFixed(2)}%;width:${tm.avWidthPct.toFixed(2)}%"><img src="${assetPath(FOLDERS.avatars, s.avatar)}" alt=""></div>` : ''}
            <div class="team-name-tag" style="left:${tm.nameX.toFixed(2)}%;top:${tm.nameCenterY.toFixed(2)}%;min-width:${tm.nameMinWidth.toFixed(1)}%;font-size:${effSlotFs}px;font-family:${esc(teamFont)};background:rgba(16,21,27,${bgAlpha})"><span>${esc(label)}</span></div>
          </article>`;
        })
        .join('');

      grid.innerHTML = `<div class="preview-scale-box" style="width:${(currentStageNatW * currentStageScale).toFixed(1)}px;height:${(currentStageNatH * currentStageScale).toFixed(1)}px">
        <div class="preview-scale-inner" style="width:${currentStageNatW}px;height:${currentStageNatH}px;transform:scale(${currentStageScale.toFixed(4)})">
          <div class="team-slots-row">${slotsHtml}</div>
        </div>
      </div>`;

      grid.querySelectorAll('[data-slot-idx]').forEach((cardNode) => {
        cardNode.addEventListener('click', () => {
          const nextIdx = Number(cardNode.dataset.slotIdx);
          if (state.selectedTeamSlot !== nextIdx) {
            state.selectedTeamSlot = nextIdx;
            renderTeamEditor();
            renderPreview();
          }
        });
      });

      const enabledCount = state.teamSlots.filter((s) => s.enabled).length;
      el('previewEyebrow').textContent = '组队大厅 · 一至四人队列';
      el('previewTitle').textContent = '队伍大厅';
      el('slotSummary').textContent = `${enabledCount} / 4 已启用`;
    }
    persist();
  }

  function renderControls() {
    const isRoleLike = state.mode === 'role' || state.mode === 'squad';
    el('rolePanel').hidden = !isRoleLike;
    el('teamPanel').hidden = isRoleLike;
    document.querySelectorAll('.mode-tab').forEach((b) => b.classList.toggle('active', b.dataset.mode === state.mode));

    if (isRoleLike) {
      if (el('rolePanelKicker')) {
        el('rolePanelKicker').textContent = state.mode === 'squad' ? '小队加载界面连排' : '加载界面铭牌';
      }
      if (el('rolePanelHeading')) {
        el('rolePanelHeading').textContent = state.mode === 'squad' ? '小队连排铭牌搭配' : '角色铭牌搭配';
      }
      if (el('rolePanelModeBadge')) {
        el('rolePanelModeBadge').textContent = state.mode === 'squad' ? '加载连排' : '单人';
      }
      renderFavoritesDrawer();
      renderSquadHead();
      renderRoleEditor();
    } else {
      renderTeamEditor();
    }
    const total = Object.values(ASSET).reduce((acc, arr) => acc + arr.length, 0);
    el('assetCount').textContent = `${total.toLocaleString()} 项素材${USE_EXTRACTED ? ' · 原名索引' : ' · 旧库'}`;
  }

  // ==================== 1:1 高清导出 PNG（内存 LRU 缓存 + Blob 同源防污染 + 跨平台矢量双剑） ====================
  const _imgCache = new Map();
  const IMG_CACHE_MAX = 32;

  function cachePutImg(src, img, objUrl) {
    if (_imgCache.has(src)) {
      const prev = _imgCache.get(src);
      if (prev.objUrl && prev.objUrl !== objUrl) URL.revokeObjectURL(prev.objUrl);
      _imgCache.delete(src);
    } else if (_imgCache.size >= IMG_CACHE_MAX) {
      const oldestKey = _imgCache.keys().next().value;
      const oldest = _imgCache.get(oldestKey);
      if (oldest?.objUrl) URL.revokeObjectURL(oldest.objUrl);
      _imgCache.delete(oldestKey);
    }
    _imgCache.set(src, { img, objUrl: objUrl || '' });
  }

  async function loadImg(src) {
    if (!src) return null;
    if (_imgCache.has(src)) {
      const hit = _imgCache.get(src);
      _imgCache.delete(src);
      _imgCache.set(src, hit);
      return hit.img;
    }
    // 在 http/https 下优先转本地内存 Blob URL，彻底杜绝任何 CDN 头导致的 Canvas 跨域污染
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      try {
        const resp = await fetch(src);
        if (resp.ok) {
          const blob = await resp.blob();
          const objUrl = URL.createObjectURL(blob);
          const img = await new Promise((resolve) => {
            const im = new Image();
            im.onload = () => resolve(im);
            im.onerror = () => resolve(null);
            im.src = objUrl;
          });
          if (img && img.naturalWidth > 0) {
            cachePutImg(src, img, objUrl);
            return img;
          }
          URL.revokeObjectURL(objUrl);
        }
      } catch {}
    }
    return new Promise((resolve) => {
      const img = new Image();
      if (location.protocol === 'http:' || location.protocol === 'https:') {
        img.crossOrigin = 'anonymous';
      }
      img.onload = () => {
        if (img.naturalWidth > 0) {
          cachePutImg(src, img, '');
          resolve(img);
        } else {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function drawCover(ctx, img, x, y, w, h) {
    const iw = img && (img.naturalWidth || img.width);
    const ih = img && (img.naturalHeight || img.height);
    if (!iw || !ih) return;
    const scale = Math.max(w / iw, h / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }

  function drawContain(ctx, img, x, y, w, h) {
    const iw = img && (img.naturalWidth || img.width);
    const ih = img && (img.naturalHeight || img.height);
    if (!iw || !ih) return;
    const scale = Math.min(w / iw, h / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }

  function fillRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
    } else {
      ctx.rect(x, y, w, h);
    }
    ctx.fill();
  }

  const TRAIT_COLORS = {
    havoc: ['#ef4444', '#450a0a'],
    chaos: ['#c084fc', '#3b0764'],
    fort: ['#38bdf8', '#082f49'],
    support: ['#4ade80', '#052e16'],
  };

  function drawCrossedSwordsIcon(ctx, cx, cy, size) {
    const u = size / 24;
    const tx = (vx) => cx + (vx - 12) * u;
    const ty = (vy) => cy + (vy - 12) * u;
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.94)';
    ctx.lineWidth = Math.max(1.8, 2.1 * u);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(0,0,0,0.92)';
    ctx.shadowBlur = 3 * u;
    ctx.shadowOffsetY = 1 * u;
    ctx.beginPath();
    // 左上至右下剑
    ctx.moveTo(tx(14.5), ty(17.5));
    ctx.lineTo(tx(3), ty(6));
    ctx.lineTo(tx(3), ty(3));
    ctx.lineTo(tx(6), ty(3));
    ctx.lineTo(tx(17.5), ty(14.5));
    ctx.moveTo(tx(13), ty(19));
    ctx.lineTo(tx(19), ty(13));
    ctx.moveTo(tx(16), ty(16));
    ctx.lineTo(tx(20), ty(20));
    ctx.moveTo(tx(19), ty(21));
    ctx.lineTo(tx(21), ty(19));
    // 右上至左下剑
    ctx.moveTo(tx(9.5), ty(17.5));
    ctx.lineTo(tx(21), ty(6));
    ctx.lineTo(tx(21), ty(3));
    ctx.lineTo(tx(18), ty(3));
    ctx.lineTo(tx(6.5), ty(14.5));
    ctx.moveTo(tx(11), ty(19));
    ctx.lineTo(tx(5), ty(13));
    ctx.moveTo(tx(8), ty(16));
    ctx.lineTo(tx(4), ty(20));
    ctx.moveTo(tx(5), ty(21));
    ctx.lineTo(tx(3), ty(19));
    ctx.stroke();
    ctx.restore();
  }

  function drawTraitCircle(ctx, cx, cy, radius, traitKey) {
    const [inner, outer] = TRAIT_COLORS[traitKey] || TRAIT_COLORS.havoc;
    const g = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius);
    g.addColorStop(0, inner);
    g.addColorStop(1, outer);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.stroke();
    ctx.restore();
  }

  async function renderSingleRoleCardCanvas(r, SCALE = 2) {
    const W = 306 * SCALE;
    const H = 560 * SCALE;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');

    const m = computeRoleMetrics(r);
    const roleFont = resolveFontFamily(r.fontKey, r.customFont);
    const skinFolder = r.variant === 'full' ? FOLDERS.fullSkins : FOLDERS.halfSkins;
    const showAv = r.showAvatar !== false && Boolean(r.avatar);
    const wInfo = r.showBadges ? resolveWeaponInfo(r) : null;
    const cInfo = r.showBadges ? resolveCoreTraitInfo(r) : null;
    const sInfo = r.showBadges ? resolveSubTraitInfo(r) : null;

    const [bg, skin, avatar, border, weaponImg, coreImg, subImg] = await Promise.all([
      loadImg(assetPath(FOLDERS.characterBackgrounds, r.background)),
      loadImg(assetPath(skinFolder, r.skin)),
      showAv ? loadImg(assetPath(FOLDERS.avatars, r.avatar)) : Promise.resolve(null),
      loadImg(assetPath(FOLDERS.borders, r.border)),
      wInfo?.file ? loadImg(assetPath(FOLDERS.weapons, wInfo.file)) : Promise.resolve(null),
      cInfo?.file ? loadImg(assetPath(FOLDERS.traits, cInfo.file)) : Promise.resolve(null),
      sInfo?.file ? loadImg(assetPath(FOLDERS.traits, sInfo.file)) : Promise.resolve(null),
    ]);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(W * 0.1036, H * 0.1094);
    ctx.lineTo(W * 0.9179, H * 0.0039);
    ctx.lineTo(W * 0.9179, H * 0.8594);
    ctx.lineTo(W * 0.1036, H * 0.9648);
    ctx.closePath();
    ctx.clip();

    if (bg) {
      if (USE_EXTRACTED) ctx.drawImage(bg, 0, 0, W, H);
      else drawCover(ctx, bg, 0, 0, W, H);
    } else {
      ctx.fillStyle = '#141920';
      ctx.fillRect(0, 0, W, H);
    }

    if (skin) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, H * 0.78);
      ctx.clip();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
      ctx.shadowBlur = 12 * SCALE;
      ctx.shadowOffsetY = 6 * SCALE;
      const targetW = W * (m.artWidth / 100);
      const targetH = targetW * (skin.naturalHeight / skin.naturalWidth);
      const cx = W * (m.artX / 100);
      const cy = H * (m.artY / 100);
      ctx.drawImage(skin, cx - targetW / 2, cy - targetH / 2, targetW, targetH);
      ctx.restore();
    }

    if (!border) {
      const barH = H * 0.303;
      const barY = H - barH;
      const grad = ctx.createLinearGradient(0, barY, 0, H);
      grad.addColorStop(0, 'rgba(14,18,23,0.94)');
      grad.addColorStop(1, 'rgba(8,10,14,0.98)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, barY, W, barH);
    }
    ctx.restore();

    if (r.showBadges) {
      const bx = W * 0.142 + 13 * SCALE;
      const by = H * 0.138;
      if (weaponImg) {
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.92)';
        ctx.shadowBlur = 3 * SCALE;
        ctx.shadowOffsetY = 1 * SCALE;
        drawContain(ctx, weaponImg, bx - 9 * SCALE, by + 2 * SCALE, 18 * SCALE, 18 * SCALE);
        ctx.restore();
      } else {
        drawCrossedSwordsIcon(ctx, bx, by + 11 * SCALE, 15 * SCALE);
      }
      if (coreImg) {
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.82)';
        ctx.shadowBlur = 5 * SCALE;
        ctx.shadowOffsetY = 2 * SCALE;
        drawContain(ctx, coreImg, bx - 13 * SCALE, by + 28 * SCALE, 26 * SCALE, 26 * SCALE);
        ctx.restore();
      } else {
        drawTraitCircle(ctx, bx, by + 41 * SCALE, 12.5 * SCALE, cInfo?.group || 'chaos');
      }
      if (subImg) {
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.82)';
        ctx.shadowBlur = 5 * SCALE;
        ctx.shadowOffsetY = 2 * SCALE;
        drawContain(ctx, subImg, bx - 13 * SCALE, by + 60 * SCALE, 26 * SCALE, 26 * SCALE);
        ctx.restore();
      } else {
        drawTraitCircle(ctx, bx, by + 73 * SCALE, 12.5 * SCALE, r.subTrait || 'chaos');
      }
    }

    if (border) {
      if (USE_EXTRACTED) ctx.drawImage(border, 0, 0, W, H);
      else drawContain(ctx, border, 0, 0, W, H);
    }

    if (avatar && showAv) {
      const avSize = W * (m.avatarWidth / 100);
      const avX = W * (m.avatarX / 100) - avSize / 2;
      const avY = H * (m.avatarY / 100) - avSize / 2;
      ctx.fillStyle = '#0f1318';
      ctx.fillRect(avX, avY, avSize, avSize);
      drawCover(ctx, avatar, avX, avY, avSize, avSize);
      ctx.strokeStyle = 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 2;
      ctx.strokeRect(avX + 1, avY + 1, avSize - 2, avSize - 2);
    }

    const textRightX = W * (1 - m.textRight / 100);
    const avRightEdge = showAv ? W * ((m.avatarX + m.avatarWidth / 2) / 100) + 8 * SCALE : W * 0.13;
    const maxRoleTextW = Math.max(76 * SCALE, textRightX - avRightEdge);
    const centerY = H * (m.textY / 100);
    const skinPx = measureFitFontPx(r.skinLabel, maxRoleTextW, r.skinFontSize * SCALE, 10 * SCALE, 700, roleFont);
    const namePx = measureFitFontPx(r.playerName, maxRoleTextW, r.nameFontSize * SCALE, 11 * SCALE, 800, roleFont);
    // 严格按 CSS 行高盒模型 (1.25 + 3px margin + 1.2) 计算双行文字中心 Y，与实时预览 0 像素误差
    const skinLineH = skinPx * 1.25;
    const nameLineH = namePx * 1.2;
    const lineGap = 3 * SCALE;
    const totalTextH = skinLineH + lineGap + nameLineH;
    const blockTop = centerY - totalTextH / 2;

    ctx.save();
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.95)';
    ctx.shadowBlur = 8;
    ctx.font = `700 ${skinPx}px ${roleFont}`;
    ctx.fillStyle = r.skinColor || '#78d9ff';
    ctx.fillText(r.skinLabel || '', textRightX, blockTop + skinLineH / 2);

    ctx.font = `800 ${namePx}px ${roleFont}`;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(r.playerName || '', textRightX, blockTop + skinLineH + lineGap + nameLineH / 2);
    ctx.restore();

    return c;
  }

  async function buildExportCanvas() {
    // 最多等待字体 600ms，防止国内网络访问 Google Fonts 缓慢时卡死导出按钮
    if (document.fonts && document.fonts.ready) {
      await Promise.race([
        document.fonts.ready.catch(() => {}),
        new Promise((r) => setTimeout(r, 600)),
      ]);
    }

    if (state.mode === 'role') {
      return renderSingleRoleCardCanvas(state.role, 2);
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (state.mode === 'squad') {
      const sq = state.squad;
      const activeMembers = sq.members.filter((m) => m.enabled !== false);
      if (!activeMembers.length) {
        showToast('请至少启用 1 名加载连排队员');
        return null;
      }
      const SCALE = 2;
      const hasNum = Boolean(sq.squadNumber);
      const topPad = hasNum ? 52 * SCALE : 0;
      const stepX = squadCardStep(sq) * SCALE;
      canvas.width = ROLE_CARD_WIDTH * SCALE + (activeMembers.length - 1) * stepX;
      canvas.height = 560 * SCALE + topPad;

      if (hasNum) {
        ctx.save();
        ctx.font = `900 ${68 * SCALE}px "Orbitron", "Bahnschrift", "Impact", "Segoe UI", sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        if (sq.highlightMySquad) {
          ctx.fillStyle = '#46b5d1';
          ctx.shadowColor = 'rgba(70, 181, 209, 0.32)';
          ctx.shadowBlur = 14 * SCALE;
          ctx.shadowOffsetY = 3 * SCALE;
        } else {
          ctx.fillStyle = 'rgba(100, 116, 139, 0.42)';
        }
        ctx.fillText(sq.squadNumber, 28 * SCALE, 2 * SCALE);
        ctx.restore();
      }

      const cardCanvases = await Promise.all(activeMembers.map((member) => renderSingleRoleCardCanvas(member, SCALE)));
      cardCanvases.forEach((cardCanvas, idx) => {
        ctx.drawImage(cardCanvas, idx * stepX, topPad);
      });
      return canvas;
    } else {
      const slots = state.teamSlots.filter((s) => s.enabled);
      if (!slots.length) { showToast('请至少启用 1 个队伍槽位'); return null; }
      const teamFont = resolveFontFamily(state.teamFontKey, state.teamCustomFont);
      const SCALE = 1.4;
      const sw = Math.round(282 * SCALE);
      const sh = Math.round(643 * SCALE);
      const gap = 11;
      canvas.width = slots.length * sw + (slots.length - 1) * gap;
      canvas.height = sh;

      for (let i = 0; i < slots.length; i += 1) {
        const s = slots[i];
        const tm = computeTeamMetrics(s);
        const ox = i * (sw + gap);
        const [bg, av] = await Promise.all([
          loadImg(assetPath(FOLDERS.teamBackgrounds, s.background)),
          loadImg(assetPath(FOLDERS.avatars, s.avatar)),
        ]);

        // 槽位实机暗底（保证半透明默认队伍格背景与实机一致）
        ctx.fillStyle = '#12171f';
        ctx.fillRect(ox, 0, sw, sh);

        if (bg) {
          const c = getTeamBgCrop(s.background, bg.naturalWidth, bg.naturalHeight);
          ctx.drawImage(bg, c.x0, c.y0, c.cw, c.ch, ox, 0, sw, sh);
        }

        if (s.statusText) {
          const stColor = s.statusBusy ? '#38bdf8' : '#65f77b';
          const stFontPx = Math.round(11.5 * SCALE);
          const sq = Math.round(6 * SCALE);
          const stX = ox + sw * 0.045;
          const stMidY = sh * 0.034 + stFontPx / 2;
          ctx.save();
          ctx.shadowColor = 'rgba(0,0,0,0.9)';
          ctx.shadowBlur = 3 * SCALE;
          ctx.fillStyle = stColor;
          ctx.fillRect(stX, stMidY - sq / 2, sq, sq);
          ctx.font = `700 ${stFontPx}px ${teamFont}`;
          ctx.textBaseline = 'middle';
          ctx.textAlign = 'left';
          ctx.fillText(s.statusText, stX + sq + Math.round(5 * SCALE), stMidY);
          ctx.restore();
        }

        const avSize = sw * (tm.avWidthPct / 100);
        const cx = ox + sw * (tm.avX / 100);
        const cy = sh * (tm.avY / 100);
        if (av) {
          ctx.save();
          ctx.shadowColor = 'rgba(0, 0, 0, 0.38)';
          ctx.shadowBlur = 12 * SCALE;
          ctx.shadowOffsetY = 3 * SCALE;
          ctx.fillStyle = '#0f1318';
          ctx.fillRect(cx - avSize / 2, cy - avSize / 2, avSize, avSize);
          ctx.restore();
          ctx.save();
          ctx.beginPath();
          ctx.rect(cx - avSize / 2, cy - avSize / 2, avSize, avSize);
          ctx.clip();
          drawCover(ctx, av, cx - avSize / 2, cy - avSize / 2, avSize, avSize);
          ctx.restore();
        }

        const label = s.name || '玩家';
        const padX = Math.round(11 * SCALE);
        const maxBoxW = sw * 0.88;
        const fontPx = measureFitFontPx(label, maxBoxW - padX * 2, Math.round(s.nameFontSize * SCALE), Math.round(10 * SCALE), 700, teamFont);
        ctx.font = `700 ${fontPx}px ${teamFont}`;
        const boxH = Math.max(Math.round(sh * 0.048), Math.round(fontPx + 8 * SCALE));
        const minBoxW = sw * (tm.nameMinWidth / 100);
        const boxW = Math.min(maxBoxW, Math.max(minBoxW, ctx.measureText(label).width + padX * 2));

        const nameCenterY = sh * (tm.nameCenterY / 100);
        const nameCenterX = ox + sw * (tm.nameX / 100);
        const alpha = num(s.nameBgOpacity, TEAM_SLOT_DEFAULTS.nameBgOpacity, 0, 95) / 100;

        ctx.fillStyle = `rgba(16,21,27,${alpha})`;
        fillRoundRect(ctx, nameCenterX - boxW / 2, nameCenterY - boxH / 2, boxW, boxH, Math.round(2 * SCALE));

        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0,0,0,0.88)';
        ctx.shadowBlur = 4;
        ctx.fillText(label, nameCenterX, nameCenterY);
        ctx.restore();
      }
    }
    return canvas;
  }

  function canvasToPngBlob(canvas) {
    return new Promise((resolve, reject) => {
      try {
        canvas.toBlob((blob) => {
          if (blob) {
            resolve(blob);
            return;
          }
          try {
            const dataUrl = canvas.toDataURL('image/png');
            const bin = atob(dataUrl.split(',')[1] || '');
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
            resolve(new Blob([bytes], { type: 'image/png' }));
          } catch (e2) {
            reject(e2);
          }
        }, 'image/png');
      } catch (err) {
        reject(err);
      }
    });
  }

  function handleExportError(err) {
    console.error('Export PNG failed:', err);
    if (location.protocol === 'file:') {
      showToast('浏览器安全策略禁止 file:// 直接导出画布！请使用线上网址 er-plate.pages.dev 或双击「本地启动网页.bat」');
    } else {
      showToast(`导出失败：${err?.message || '请刷新页面后重试'}`);
    }
  }

  async function exportPng() {
    const btn = el('exportButton');
    const origHtml = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.textContent = '合成中…'; }
    try {
      const canvas = await buildExportCanvas();
      if (!canvas) return;
      const blob = await canvasToPngBlob(canvas);
      // 微信 / 手机 QQ 内置浏览器会拦截 <a download>，自动弹出长按保存原图窗口
      if (isInAppWebView()) {
        openRawPngModal(canvas, blob);
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      const modeName = state.mode === 'role' ? '角色铭牌' : state.mode === 'squad' ? '加载连排' : '队伍大厅';
      a.download = `卢米亚铭牌工坊-${modeName}.png`;
      a.href = url;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => a.remove(), 300);
      // 保留 60 秒以兼容开启了“每次下载前询问保存位置”弹窗的浏览器
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      showToast('高清 PNG 已导出');
    } catch (err) {
      handleExportError(err);
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = origHtml; }
    }
  }

  async function copyPng() {
    const btn = el('copyButton');
    const origText = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = '复制中…'; }
    try {
      const canvas = await buildExportCanvas();
      if (!canvas) return;
      const blob = await canvasToPngBlob(canvas);
      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        showToast('已复制高清透明 PNG 到剪贴板，可直接粘贴到 QQ / 微信！');
      } else {
        showToast('当前浏览器不支持剪贴板写入图片，请点击右侧“导出高清 PNG”');
      }
    } catch (err) {
      handleExportError(err);
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = origText; }
    }
  }

  // ==================== 一键生成铭牌搭配分享图（含缩略图与装扮名称清单） ====================
  const TRAIT_LABELS = {
    havoc: '破坏红',
    chaos: '混沌紫',
    fort: '抵抗蓝',
    support: '支援绿',
  };

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
    } else {
      ctx.rect(x, y, w, h);
    }
  }

  function fontDisplayLabel(fontKey, customFont) {
    if (fontKey === 'custom') {
      const cleaned = String(customFont || '').trim();
      return cleaned ? `本机字体（${cleaned}）` : '默认雅黑';
    }
    const hit = FONT_PRESETS.find((f) => f.key === fontKey);
    return hit ? hit.label.replace(/（.+?）$/, '') : '默认雅黑';
  }

  function prettyItemName(file, fallback = '未选择') {
    if (!file) return fallback;
    const zh = rawZhLabel(file);
    return (zh || stripExt(file) || fallback).trim();
  }

  function drawClippedThumb(ctx, img, x, y, w, h, r, fitMode = 'cover', backing = '#141b24', strokeColor = 'rgba(148,163,184,0.28)') {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, r);
    ctx.fillStyle = backing;
    ctx.fill();
    ctx.clip();
    const iw = img && (img.naturalWidth || img.width);
    const ih = img && (img.naturalHeight || img.height);
    if (iw && ih) {
      if (fitMode === 'border') {
        const sy = ih * 0.44;
        const sH = ih * 0.56;
        const scale = Math.min((w - 6) / iw, (h - 6) / sH);
        const dw = iw * scale;
        const dh = sH * scale;
        ctx.drawImage(img, 0, sy, iw, sH, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
      } else if (fitMode === 'contain') {
        drawContain(ctx, img, x + 4, y + 4, w - 8, h - 8);
      } else if (fitMode === 'teamBg') {
        const sx = iw * (8 / 322);
        const sW = iw * (282 / 322);
        const sH = ih * (643 / 684);
        const scale = Math.max(w / sW, h / sH);
        const dw = sW * scale;
        const dh = sH * scale;
        ctx.drawImage(img, sx, 0, sW, sH, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
      } else {
        drawCover(ctx, img, x, y, w, h);
      }
    }
    ctx.restore();
    ctx.save();
    roundRectPath(ctx, x, y, w, h, r);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  function drawFitSingleLine(ctx, text, x, y, maxW, basePx, minPx, weight, family, color, align = 'left') {
    const str = String(text || '');
    ctx.save();
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    let px = basePx;
    ctx.font = `${weight} ${px}px ${family}`;
    while (px > minPx && ctx.measureText(str).width > maxW) {
      px -= 0.5;
      ctx.font = `${weight} ${px}px ${family}`;
    }
    let out = str;
    if (ctx.measureText(out).width > maxW) {
      while (out.length > 1 && ctx.measureText(`${out}…`).width > maxW) {
        out = out.slice(0, -1);
      }
      out = `${out}…`;
    }
    ctx.fillText(out, x, y);
    ctx.restore();
  }

  function drawWrappedLines(ctx, text, x, y, maxW, lineH, maxLines, weight, px, family, color) {
    const chars = Array.from(String(text || ''));
    ctx.save();
    ctx.font = `${weight} ${px}px ${family}`;
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    const lines = [];
    let cur = '';
    for (let i = 0; i < chars.length; i += 1) {
      const next = cur + chars[i];
      if (ctx.measureText(next).width > maxW && cur.length > 0) {
        lines.push(cur);
        cur = chars[i];
        if (lines.length >= maxLines) break;
      } else {
        cur = next;
      }
    }
    if (lines.length < maxLines && cur) {
      lines.push(cur);
    } else if (lines.length === maxLines && cur) {
      let last = lines[maxLines - 1];
      while (last.length > 1 && ctx.measureText(`${last}…`).width > maxW) {
        last = last.slice(0, -1);
      }
      lines[maxLines - 1] = `${last}…`;
    }
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, x, y + idx * lineH);
    });
    ctx.restore();
  }

  function sharePalette(cardTheme) {
    if (cardTheme === 'dark') {
      return {
        bgTop: '#0d131c',
        bgBot: '#131c28',
        glow: 'rgba(20, 184, 166, 0.16)',
        stageFill: 'rgba(255, 255, 255, 0.03)',
        stageStroke: 'rgba(148, 163, 184, 0.14)',
        cardFill: 'rgba(24, 34, 48, 0.88)',
        cardStroke: 'rgba(148, 163, 184, 0.16)',
        pillFill: 'rgba(20, 184, 166, 0.16)',
        pillText: '#2dd4bf',
        stripFill: 'rgba(15, 23, 34, 0.78)',
        title: '#f8fafc',
        sub: '#94a3b8',
        dim: '#64748b',
        accent: '#2dd4bf',
        thumbBack: '#0b1017',
        thumbStroke: 'rgba(148, 163, 184, 0.28)',
      };
    }
    return {
      bgTop: '#f6f9fc',
      bgBot: '#eaf0f7',
      glow: 'rgba(13, 148, 136, 0.12)',
      stageFill: 'rgba(255, 255, 255, 0.72)',
      stageStroke: 'rgba(15, 23, 42, 0.08)',
      cardFill: '#ffffff',
      cardStroke: 'rgba(15, 23, 42, 0.08)',
      pillFill: 'rgba(13, 148, 136, 0.11)',
      pillText: '#0f766e',
      stripFill: 'rgba(255, 255, 255, 0.82)',
      title: '#0f172a',
      sub: '#475569',
      dim: '#64748b',
      accent: '#0d9488',
      thumbBack: '#161f2c',
      thumbStroke: 'rgba(15, 23, 42, 0.12)',
    };
  }

  async function buildShareCardCanvas(cardTheme = state.theme) {
    const plateCanvas = await buildExportCanvas();
    if (!plateCanvas) return null;

    const uiFont = '"Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
    const pal = sharePalette(cardTheme);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (state.mode === 'role') {
      const W = 1360;
      const H = 860;
      canvas.width = W;
      canvas.height = H;

      // 背景渐变 + 柔和光晕 + 细网格装饰
      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      bgGrad.addColorStop(0, pal.bgTop);
      bgGrad.addColorStop(1, pal.bgBot);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      const radGlow = ctx.createRadialGradient(275, 420, 30, 275, 420, 360);
      radGlow.addColorStop(0, pal.glow);
      radGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = radGlow;
      ctx.fillRect(0, 0, 620, H);

      // 左侧成品展示台背板
      ctx.save();
      roundRectPath(ctx, 48, 46, 454, 768, 22);
      ctx.fillStyle = pal.stageFill;
      ctx.fill();
      ctx.strokeStyle = pal.stageStroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      // 绘制左侧 1:1 成品角色铭牌
      ctx.save();
      ctx.shadowColor = cardTheme === 'dark' ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,0.24)';
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 12;
      drawContain(ctx, plateCanvas, 74, 72, 402, 716);
      ctx.restore();

      // 加载右侧清单缩略图
      const r = state.role;
      const [charThumb, borderThumb, bgThumb, avThumb] = await Promise.all([
        loadImg(assetPath(FOLDERS.characterPortraits, r.character)),
        loadImg(assetPath(FOLDERS.borders, r.border)),
        loadImg(assetPath(FOLDERS.characterBackgrounds, r.background)),
        loadImg(assetPath(FOLDERS.avatars, r.avatar)),
      ]);

      const rx = 536;
      const rw = 776;
      const charZh = characterDisplayName(r.characterKey) || '未知实验体';
      const skinPure = isDefaultSkinFile(r.skin)
        ? '默认原皮'
        : cleanDisplayLabel(r.skin, 'skin') || charZh;
      const variantLabel = r.variant === 'full' ? '全身立绘' : '半身立绘';
      const fontLabel = fontDisplayLabel(r.fontKey, r.customFont);

      // 顶部标签胶囊
      ctx.save();
      roundRectPath(ctx, rx, 52, 232, 32, 8);
      ctx.fillStyle = pal.pillFill;
      ctx.fill();
      ctx.font = `800 14px ${uiFont}`;
      ctx.fillStyle = pal.pillText;
      ctx.textBaseline = 'middle';
      ctx.fillText('永恒轮回 · 角色铭牌搭配单', rx + 14, 68);
      ctx.restore();

      // 主标题 & 副信息
      drawFitSingleLine(
        ctx,
        `${charZh} · ${skinPure}（${variantLabel}）`,
        rx,
        118,
        rw,
        32,
        20,
        800,
        uiFont,
        pal.title
      );
      drawFitSingleLine(
        ctx,
        `玩家昵称：${r.playerName || '—'}   ｜   铭牌头衔：${r.skinLabel || charZh}   ｜   字体：${fontLabel}`,
        rx,
        156,
        rw,
        16.5,
        13,
        600,
        uiFont,
        pal.sub
      );

      // 四大装扮条目卡片
      const items = [
        {
          tag: '实验体与立绘皮肤',
          name: `${charZh} — ${skinPure}`,
          desc: `模式：${variantLabel}`,
          img: charThumb,
          fit: 'cover',
        },
        {
          tag: '铭牌边框',
          name: prettyItemName(r.border, '默认无边框'),
          desc: '加载界面外框装饰',
          img: borderThumb,
          fit: 'border',
        },
        {
          tag: '人物背景板',
          name: prettyItemName(r.background, '默认底板'),
          desc: '加载界面角色底图',
          img: bgThumb,
          fit: 'cover',
        },
        {
          tag: '左下玩家头像',
          name: r.showAvatar === false ? `${prettyItemName(r.avatar, '未选择头像')}（当前已隐藏）` : prettyItemName(r.avatar, '未选择头像'),
          desc: r.showAvatar === false ? '已在铭牌上关闭左下角头像显示' : '铭牌左下角佩戴头像',
          img: avThumb,
          fit: 'cover',
        },
      ];

      items.forEach((it, idx) => {
        const cy = 186 + idx * 120;
        const ch = 106;
        ctx.save();
        ctx.shadowColor = cardTheme === 'dark' ? 'rgba(0,0,0,0.25)' : 'rgba(15,23,42,0.05)';
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 3;
        roundRectPath(ctx, rx, cy, rw, ch, 14);
        ctx.fillStyle = pal.cardFill;
        ctx.fill();
        ctx.restore();

        ctx.save();
        roundRectPath(ctx, rx, cy, rw, ch, 14);
        ctx.strokeStyle = pal.cardStroke;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();

        drawClippedThumb(ctx, it.img, rx + 14, cy + 12, 82, 82, 10, it.fit, pal.thumbBack, pal.thumbStroke);

        ctx.save();
        ctx.font = `800 13.5px ${uiFont}`;
        ctx.fillStyle = pal.accent;
        ctx.textBaseline = 'middle';
        ctx.fillText(it.tag, rx + 114, cy + 30);
        ctx.restore();

        drawFitSingleLine(ctx, it.name, rx + 114, cy + 60, rw - 134, 23, 15, 800, uiFont, pal.title);
        drawFitSingleLine(ctx, it.desc, rx + 114, cy + 86, rw - 134, 13.5, 12, 600, uiFont, pal.dim);
      });

      // 底部细节参数条
      const tf = currentArtTransform(r);
      const tfMoved = tf.x !== 0 || tf.y !== 0 || tf.scale !== 100;
      const tfDesc = tfMoved
        ? `缩放 ${tf.scale}% · X ${fmtSigned(tf.x)} · Y ${fmtSigned(tf.y)}`
        : '默认校准原点';
      const wInfo = resolveWeaponInfo(r);
      const cInfo = resolveCoreTraitInfo(r);
      const sInfo = resolveSubTraitInfo(r);
      const badgeDesc = r.showBadges
        ? `${wInfo?.name || '默认武器'} · ${cInfo?.name || '核心'} + ${sInfo?.name || '副系'}`
        : '隐藏';

      ctx.save();
      roundRectPath(ctx, rx, 674, rw, 52, 12);
      ctx.fillStyle = pal.stripFill;
      ctx.fill();
      ctx.strokeStyle = pal.cardStroke;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      drawFitSingleLine(
        ctx,
        `武器与潜能：${badgeDesc}   ｜   立绘坐标：${tfDesc}   ｜   字号：${r.nameFontSize}/${r.skinFontSize}px`,
        rx + 18,
        700,
        rw - 36,
        14.5,
        12,
        600,
        uiFont,
        pal.sub
      );

      // 底部品牌水印栏
      ctx.save();
      ctx.strokeStyle = pal.cardStroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(rx, 756);
      ctx.lineTo(rx + rw, 756);
      ctx.stroke();

      ctx.font = `800 16px ${uiFont}`;
      ctx.fillStyle = pal.title;
      ctx.textBaseline = 'middle';
      ctx.fillText('卢米亚铭牌工坊', rx, 788);

      ctx.font = `600 14px ${uiFont}`;
      ctx.fillStyle = pal.dim;
      ctx.fillText('· 永恒轮回铭牌与大厅搭配工具', rx + 122, 788);

      ctx.textAlign = 'right';
      ctx.font = `700 15px ${uiFont}`;
      ctx.fillStyle = pal.accent;
      ctx.fillText('er-plate.pages.dev', rx + rw, 788);
      ctx.restore();
    } else if (state.mode === 'squad') {
      // 加载连排搭配分享图
      const sq = state.squad;
      const members = sq.members
        .map((member, slotIndex) => ({ member, slotIndex }))
        .filter(({ member }) => member.enabled !== false);
      const W = 1440;
      const H = 1120;
      canvas.width = W;
      canvas.height = H;

      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      bgGrad.addColorStop(0, pal.bgTop);
      bgGrad.addColorStop(1, pal.bgBot);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      const radGlow = ctx.createRadialGradient(W / 2, 380, 40, W / 2, 380, 540);
      radGlow.addColorStop(0, pal.glow);
      radGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = radGlow;
      ctx.fillRect(0, 0, W, 720);

      const padX = 52;
      const contentW = W - padX * 2;

      ctx.save();
      roundRectPath(ctx, padX, 40, 256, 30, 8);
      ctx.fillStyle = pal.pillFill;
      ctx.fill();
      ctx.font = `800 13.5px ${uiFont}`;
      ctx.fillStyle = pal.pillText;
      ctx.textBaseline = 'middle';
      ctx.fillText('永恒轮回 · 加载连排搭配单', padX + 14, 55);
      ctx.restore();

      const sqTitle = sq.squadNumber ? `小队 #${sq.squadNumber} · ${members.length} 人加载界面铭牌连排` : `${members.length} 人加载界面铭牌连排搭配清单`;
      drawFitSingleLine(ctx, sqTitle, padX, 98, contentW * 0.68, 28, 20, 800, uiFont, pal.title);
      drawFitSingleLine(ctx, `卡片间距：${sq.cardGap}px`, W - padX, 98, contentW * 0.3, 15.5, 12.5, 600, uiFont, pal.sub, 'right');

      ctx.save();
      roundRectPath(ctx, padX, 128, contentW, 560, 20);
      ctx.fillStyle = pal.stageFill;
      ctx.fill();
      ctx.strokeStyle = pal.stageStroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.shadowColor = cardTheme === 'dark' ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,0.22)';
      ctx.shadowBlur = 28;
      ctx.shadowOffsetY = 10;
      drawContain(ctx, plateCanvas, padX + 24, 144, contentW - 48, 528);
      ctx.restore();

      const gap = 18;
      const rawCardW = (contentW - gap * (members.length - 1)) / members.length;
      const cardW = Math.min(440, rawCardW);
      const totalW = cardW * members.length + gap * (members.length - 1);
      const startX = (W - totalW) / 2;
      const cardY = 710;
      const cardH = 336;

      const memberThumbs = await Promise.all(
        members.map(({ member: m }) =>
          Promise.all([
            loadImg(assetPath(FOLDERS.characterPortraits, m.character)),
            loadImg(assetPath(FOLDERS.borders, m.border)),
            loadImg(assetPath(FOLDERS.characterBackgrounds, m.background)),
            loadImg(assetPath(FOLDERS.avatars, m.avatar)),
          ])
        )
      );

      members.forEach(({ member: m, slotIndex }, idx) => {
        const cx = startX + idx * (cardW + gap);
        const [charImg, bdImg, bgImg, avImg] = memberThumbs[idx];
        const cZh = characterDisplayName(m.characterKey) || '实验体';
        const sPure = isDefaultSkinFile(m.skin) ? '原皮' : cleanDisplayLabel(m.skin, 'skin') || cZh;
        const wInf = resolveWeaponInfo(m);
        const cInf = resolveCoreTraitInfo(m);
        const sInf = resolveSubTraitInfo(m);

        ctx.save();
        roundRectPath(ctx, cx, cardY, cardW, cardH, 16);
        ctx.fillStyle = pal.cardFill;
        ctx.fill();
        ctx.strokeStyle = pal.cardStroke;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();

        ctx.save();
        roundRectPath(ctx, cx + 16, cardY + 14, 68, 25, 6);
        ctx.fillStyle = pal.pillFill;
        ctx.fill();
        ctx.font = `800 12px ${uiFont}`;
        ctx.fillStyle = pal.pillText;
        ctx.textBaseline = 'middle';
        ctx.fillText(`队员 0${slotIndex + 1}`, cx + 25, cardY + 26.5);
        ctx.restore();

        drawFitSingleLine(ctx, `${m.playerName || '玩家'} · ${cZh}`, cx + 92, cardY + 26.5, cardW - 108, 17, 13, 800, uiFont, pal.title);

        const rows = [
          { tag: '皮肤', val: `${cZh} — ${sPure}`, img: charImg, fit: 'cover' },
          { tag: '边框', val: prettyItemName(m.border, '默认无边框'), img: bdImg, fit: 'border' },
          { tag: '背景', val: prettyItemName(m.background, '默认底板'), img: bgImg, fit: 'cover' },
          { tag: '头像', val: m.showAvatar === false ? '已隐藏' : prettyItemName(m.avatar, '未选择'), img: avImg, fit: 'cover' },
        ];
        rows.forEach((rwItem, rIdx) => {
          const ry = cardY + 52 + rIdx * 60;
          drawClippedThumb(ctx, rwItem.img, cx + 16, ry, 48, 48, 8, rwItem.fit, pal.thumbBack, pal.thumbStroke);
          ctx.save();
          ctx.font = `800 11.5px ${uiFont}`;
          ctx.fillStyle = pal.accent;
          ctx.textBaseline = 'middle';
          ctx.fillText(rwItem.tag, cx + 74, ry + 14);
          ctx.restore();
          drawFitSingleLine(ctx, rwItem.val, cx + 74, ry + 34, cardW - 90, 14.5, 11.5, 700, uiFont, pal.title);
        });

        const badgeLine = m.showBadges
          ? `武器：${wInf?.name || '—'}  ｜  潜能：${cInf?.name || '—'} + ${sInf?.name || '—'}`
          : '左上角武器与潜能图标：已隐藏';
        drawFitSingleLine(ctx, badgeLine, cx + 16, cardY + 312, cardW - 32, 12, 10.5, 600, uiFont, pal.dim);
      });

      ctx.save();
      ctx.font = `800 16px ${uiFont}`;
      ctx.fillStyle = pal.title;
      ctx.textBaseline = 'middle';
      ctx.fillText('卢米亚铭牌工坊', padX, 1082);
      ctx.font = `600 14px ${uiFont}`;
      ctx.fillStyle = pal.dim;
      ctx.fillText('· 永恒轮回铭牌与大厅搭配工具', padX + 122, 1082);
      ctx.textAlign = 'right';
      ctx.font = `700 15px ${uiFont}`;
      ctx.fillStyle = pal.accent;
      ctx.fillText('er-plate.pages.dev', W - padX, 1082);
      ctx.restore();
    } else {
      // 队伍大厅搭配分享图
      const slots = state.teamSlots.filter((s) => s.enabled);
      const W = 1400;
      const H = 1080;
      canvas.width = W;
      canvas.height = H;

      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      bgGrad.addColorStop(0, pal.bgTop);
      bgGrad.addColorStop(1, pal.bgBot);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      const radGlow = ctx.createRadialGradient(W / 2, 390, 40, W / 2, 390, 520);
      radGlow.addColorStop(0, pal.glow);
      radGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = radGlow;
      ctx.fillRect(0, 0, W, 720);

      const padX = 56;
      const contentW = W - padX * 2;
      const teamFontLabel = fontDisplayLabel(state.teamFontKey, state.teamCustomFont);

      // 顶部标题栏
      ctx.save();
      roundRectPath(ctx, padX, 42, 236, 30, 8);
      ctx.fillStyle = pal.pillFill;
      ctx.fill();
      ctx.font = `800 13.5px ${uiFont}`;
      ctx.fillStyle = pal.pillText;
      ctx.textBaseline = 'middle';
      ctx.fillText('永恒轮回 · 队伍大厅搭配单', padX + 14, 57);
      ctx.restore();

      drawFitSingleLine(
        ctx,
        `组队准备大厅 · ${slots.length} 人小队搭配清单`,
        padX,
        102,
        contentW * 0.65,
        28,
        20,
        800,
        uiFont,
        pal.title
      );
      drawFitSingleLine(
        ctx,
        `全队统一名字牌字体：${teamFontLabel}`,
        W - padX,
        102,
        contentW * 0.34,
        16,
        13,
        600,
        uiFont,
        pal.sub,
        'right'
      );

      // 上半部分大厅实机预览区
      ctx.save();
      roundRectPath(ctx, padX, 132, contentW, 536, 20);
      ctx.fillStyle = pal.stageFill;
      ctx.fill();
      ctx.strokeStyle = pal.stageStroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.shadowColor = cardTheme === 'dark' ? 'rgba(0,0,0,0.6)' : 'rgba(15,23,42,0.22)';
      ctx.shadowBlur = 28;
      ctx.shadowOffsetY = 10;
      drawContain(ctx, plateCanvas, padX + 24, 152, contentW - 48, 496);
      ctx.restore();

      // 下半部分各槽位装扮明细卡
      const gap = 16;
      const maxCardW = 390;
      const rawCardW = (contentW - gap * (slots.length - 1)) / slots.length;
      const cardW = Math.min(maxCardW, rawCardW);
      const totalCardsW = cardW * slots.length + gap * (slots.length - 1);
      const startX = (W - totalCardsW) / 2;
      const cardY = 692;
      const cardH = 308;

      const slotThumbs = await Promise.all(
        slots.map((s) =>
          Promise.all([
            loadImg(assetPath(FOLDERS.avatars, s.avatar)),
            loadImg(assetPath(FOLDERS.teamBackgrounds, s.background)),
          ])
        )
      );

      slots.forEach((s, i) => {
        const cx = startX + i * (cardW + gap);
        const [avImg, bgImg] = slotThumbs[i];

        ctx.save();
        roundRectPath(ctx, cx, cardY, cardW, cardH, 16);
        ctx.fillStyle = pal.cardFill;
        ctx.fill();
        ctx.strokeStyle = pal.cardStroke;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();

        // 槽位头栏
        ctx.save();
        roundRectPath(ctx, cx + 16, cardY + 16, 68, 26, 6);
        ctx.fillStyle = pal.pillFill;
        ctx.fill();
        ctx.font = `800 12.5px ${uiFont}`;
        ctx.fillStyle = pal.pillText;
        ctx.textBaseline = 'middle';
        ctx.fillText(`0${i + 1} 号位`, cx + 26, cardY + 29);
        ctx.restore();

        drawFitSingleLine(ctx, s.name || `玩家 0${i + 1}`, cx + 94, cardY + 29, cardW - 110, 18, 14, 800, uiFont, pal.title);

        ctx.save();
        ctx.strokeStyle = pal.cardStroke;
        ctx.beginPath();
        ctx.moveTo(cx + 16, cardY + 54);
        ctx.lineTo(cx + cardW - 16, cardY + 54);
        ctx.stroke();
        ctx.restore();

        // 1. 玩家头像行
        const r1Y = cardY + 72;
        drawClippedThumb(ctx, avImg, cx + 16, r1Y, 64, 64, 10, 'cover', pal.thumbBack, pal.thumbStroke);
        ctx.save();
        ctx.font = `800 12.5px ${uiFont}`;
        ctx.fillStyle = pal.accent;
        ctx.textBaseline = 'top';
        ctx.fillText('玩家头像', cx + 92, r1Y + 2);
        ctx.restore();
        drawWrappedLines(ctx, prettyItemName(s.avatar, '未选择头像'), cx + 92, r1Y + 22, cardW - 108, 21, 2, 700, 15.5, uiFont, pal.title);

        // 2. 队伍格背景行
        const r2Y = cardY + 162;
        drawClippedThumb(ctx, bgImg, cx + 16, r2Y, 64, 88, 10, 'teamBg', pal.thumbBack, pal.thumbStroke);
        ctx.save();
        ctx.font = `800 12.5px ${uiFont}`;
        ctx.fillStyle = pal.accent;
        ctx.textBaseline = 'top';
        ctx.fillText('队伍格背景', cx + 92, r2Y + 4);
        ctx.restore();
        drawWrappedLines(ctx, prettyItemName(s.background, '默认队伍格背景'), cx + 92, r2Y + 26, cardW - 108, 21, 3, 700, 15.5, uiFont, pal.title);

        // 字号小标
        drawFitSingleLine(ctx, `字号 ${s.nameFontSize}px · 底框透 ${s.nameBgOpacity}%`, cx + 16, cardY + 280, cardW - 32, 12.5, 11, 600, uiFont, pal.dim);
      });

      // 底部水印栏
      ctx.save();
      ctx.font = `800 16px ${uiFont}`;
      ctx.fillStyle = pal.title;
      ctx.textBaseline = 'middle';
      ctx.fillText('卢米亚铭牌工坊', padX, 1040);

      ctx.font = `600 14px ${uiFont}`;
      ctx.fillStyle = pal.dim;
      ctx.fillText('· 永恒轮回铭牌与大厅搭配工具', padX + 122, 1040);

      ctx.textAlign = 'right';
      ctx.font = `700 15px ${uiFont}`;
      ctx.fillStyle = pal.accent;
      ctx.fillText('er-plate.pages.dev', W - padX, 1040);
      ctx.restore();
    }

    return canvas;
  }

  let shareCardTheme = null;
  let currentShareBlob = null;
  let currentShareUrl = '';
  let shareModalIsRaw = false;

  function syncShareThemeButtons() {
    document.querySelectorAll('[data-share-theme]').forEach((b) => {
      b.classList.toggle('active', b.dataset.shareTheme === shareCardTheme);
    });
  }

  function applyPreviewImageSrc(imgEl, canvas, blob) {
    if (currentShareUrl) {
      URL.revokeObjectURL(currentShareUrl);
      currentShareUrl = '';
    }
    if (isTouchPrimary() || isInAppWebView()) {
      // 手机端与微信/QQ 内置浏览器使用 DataURL，确保长按图片原生菜单可 100% 识别保存或转发
      imgEl.src = canvas.toDataURL('image/png');
    } else {
      currentShareUrl = URL.createObjectURL(blob);
      imgEl.src = currentShareUrl;
    }
  }

  async function refreshShareModalPreview() {
    const loadingEl = el('shareLoading');
    const imgEl = el('sharePreviewImg');
    const copyBtn = el('shareCopyBtn');
    const dlBtn = el('shareDownloadBtn');
    if (loadingEl) { loadingEl.hidden = false; loadingEl.textContent = '正在合成高清搭配清单图…'; }
    if (imgEl) imgEl.hidden = true;
    if (copyBtn) copyBtn.disabled = true;
    if (dlBtn) dlBtn.disabled = true;

    try {
      const canvas = await buildShareCardCanvas(shareCardTheme || state.theme);
      if (!canvas) {
        if (el('shareBackdrop')) el('shareBackdrop').hidden = true;
        return;
      }
      const blob = await canvasToPngBlob(canvas);
      currentShareBlob = blob;
      if (imgEl) {
        applyPreviewImageSrc(imgEl, canvas, blob);
        imgEl.hidden = false;
      }
      if (loadingEl) loadingEl.hidden = true;
      if (copyBtn) copyBtn.disabled = false;
      if (dlBtn) dlBtn.disabled = false;
    } catch (err) {
      if (loadingEl) loadingEl.textContent = '合成失败，请刷新页面后重试';
      handleExportError(err);
    }
  }

  function openShareModal() {
    shareModalIsRaw = false;
    if (!shareCardTheme) shareCardTheme = state.theme;
    syncShareThemeButtons();
    const titleEl = el('shareModalTitle');
    const hintEl = el('shareFootHint');
    const switchEl = document.querySelector('.share-theme-switch');
    if (titleEl) titleEl.textContent = '铭牌搭配分享图预览';
    if (hintEl) hintEl.textContent = '自动附上当前实验体、皮肤、边框、背景与头像官方名称（手机端可直接长按上方图片保存）';
    if (switchEl) switchEl.hidden = false;
    if (el('shareBackdrop')) el('shareBackdrop').hidden = false;
    refreshShareModalPreview();
  }

  function openRawPngModal(canvas, blob) {
    shareModalIsRaw = true;
    currentShareBlob = blob;
    const titleEl = el('shareModalTitle');
    const hintEl = el('shareFootHint');
    const switchEl = document.querySelector('.share-theme-switch');
    const loadingEl = el('shareLoading');
    const imgEl = el('sharePreviewImg');
    const copyBtn = el('shareCopyBtn');
    const dlBtn = el('shareDownloadBtn');
    if (titleEl) titleEl.textContent = '高清透明原图（长按图片保存）';
    if (hintEl) hintEl.textContent = '检测到微信/QQ内置浏览器，请直接长按上方高清透明 PNG 保存到手机相册或发送好友';
    if (switchEl) switchEl.hidden = true;
    if (loadingEl) loadingEl.hidden = true;
    if (imgEl) {
      applyPreviewImageSrc(imgEl, canvas, blob);
      imgEl.hidden = false;
    }
    if (copyBtn) copyBtn.disabled = false;
    if (dlBtn) dlBtn.disabled = false;
    if (el('shareBackdrop')) el('shareBackdrop').hidden = false;
  }

  function syncThemeBtn() {
    const btn = el('themeToggle');
    if (!btn) return;
    btn.textContent = state.theme === 'light' ? '☾' : '☀';
    btn.title = state.theme === 'light' ? '切换为夜间深色界面' : '切换为日间浅色界面';
  }

  document.querySelectorAll('.mode-tab').forEach((b) =>
    b.addEventListener('click', () => {
      if (state.mode !== b.dataset.mode) {
        setArtEditing(false);
        showSquadSelection = false;
      }
      state.mode = b.dataset.mode;
      renderControls();
      renderPreview();
    })
  );
  el('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.body.dataset.theme = state.theme;
    localStorage.setItem(THEME_KEY, state.theme);
    syncThemeBtn();
  });


  document.querySelectorAll('[data-stage-bg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.stageBg || 'auto';
      if (el('previewArea')) el('previewArea').dataset.stageBg = mode;
      document.querySelectorAll('[data-stage-bg]').forEach((b) => {
        b.classList.toggle('active', b.dataset.stageBg === mode);
      });
    });
  });

  function randomizeCurrent() {
    const isTeam = state.mode === 'team';
    const target = isTeam ? state.teamSlots[state.selectedTeamSlot] : activeRole();
    const locks = currentLocks();
    const pools = isTeam
      ? { background: ASSET.teamBackgrounds, avatar: ASSET.avatars }
      : { skin: skinsFor(target.characterKey, target.variant), border: ASSET.borders,
          roleBackground: ASSET.characterBackgrounds, avatar: ASSET.avatars };
    let changed = false;
    for (const kind of randomFields()) {
      if (locks[kind]) continue;
      const field = kind === 'roleBackground' ? 'background' : kind;
      const choices = pools[kind].filter((file) => file !== target[field]);
      if (!choices.length) continue;
      target[field] = choices[Math.floor(Math.random() * choices.length)];
      if (kind === 'skin') {
        target[target.variant === 'full' ? 'fullSkin' : 'halfSkin'] = target.skin;
        target.skinLabel = displaySkinTitle(target.characterKey, target.skin, target.variant);
      }
      changed = true;
    }
    if (!changed) return;
    if (isTeam) target.enabled = true;
    renderControls();
    renderPreview();
    showToast('已随机搭配，可撤销');
  }
  el('randomRoleBtn').addEventListener('click', randomizeCurrent);
  el('randomTeamBtn').addEventListener('click', randomizeCurrent);

  el('resetButton').addEventListener('click', () => {
    if (state.mode === 'role') state.role = makeRoleConfig();
    else if (state.mode === 'squad') state.squad = { ...makeDefaultSquad(), selectedSlot: state.squad.selectedSlot };
    else state.teamSlots = [makeTeamSlot(true, 0), makeTeamSlot(true, 1), makeTeamSlot(true, 2), makeTeamSlot(false, 3)];
    renderControls();
    renderPreview();
    showToast('已恢复默认校准参数');
  });
  el('exportButton').addEventListener('click', exportPng);
  if (el('copyButton')) el('copyButton').addEventListener('click', copyPng);
  if (el('shareButton')) el('shareButton').addEventListener('click', openShareModal);
  if (el('shareBackdrop')) {
    el('shareClose')?.addEventListener('click', () => { el('shareBackdrop').hidden = true; });
    el('shareBackdrop').addEventListener('click', (e) => {
      if (e.target === el('shareBackdrop')) el('shareBackdrop').hidden = true;
    });
    document.querySelectorAll('[data-share-theme]').forEach((b) => {
      b.addEventListener('click', () => {
        shareCardTheme = b.dataset.shareTheme;
        syncShareThemeButtons();
        refreshShareModalPreview();
      });
    });
    el('shareCopyBtn')?.addEventListener('click', async () => {
      if (!currentShareBlob) return;
      try {
        if (navigator.clipboard && window.ClipboardItem) {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': currentShareBlob })]);
          showToast('已复制图片到剪贴板，可直接粘贴到 QQ / 微信！');
        } else {
          showToast('当前浏览器不支持剪贴板写入图片，请长按上方图片或点击“保存 PNG”');
        }
      } catch (err) {
        showToast('当前浏览器限制剪贴板写入，请长按上方图片或点击“保存 PNG”');
      }
    });
    el('shareDownloadBtn')?.addEventListener('click', () => {
      if (!currentShareBlob) return;
      if (isInAppWebView()) {
        showToast('请直接长按上方预览图片，选择“保存到手机”或“发送给朋友”');
        return;
      }
      const dlUrl = URL.createObjectURL(currentShareBlob);
      const a = document.createElement('a');
      a.style.display = 'none';
      const rawName = state.mode === 'role' ? '角色铭牌' : state.mode === 'squad' ? '加载连排' : '队伍大厅';
      const shareName = state.mode === 'role'
        ? `${characterDisplayName(state.role.characterKey) || '角色'}搭配单`
        : state.mode === 'squad'
          ? '加载连排搭配单'
          : '队伍大厅搭配单';
      const suffix = shareModalIsRaw ? rawName : shareName;
      a.download = `卢米亚铭牌工坊-${suffix}.png`;
      a.href = dlUrl;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => a.remove(), 300);
      setTimeout(() => URL.revokeObjectURL(dlUrl), 60000);
      showToast('高清 PNG 已保存');
    });
  }

  if (el('mobilePreviewToggle') && el('workspaceMain')) {
    el('mobilePreviewToggle').addEventListener('click', () => {
      const ws = el('workspaceMain');
      const expanded = ws.classList.toggle('is-mobile-expanded');
      el('mobilePreviewToggle').textContent = expanded ? '恢复分屏' : '放大预览';
      updateStageScaleOnly();
    });
  }

  if (window.ResizeObserver && el('previewStage')) {
    const ro = new ResizeObserver(() => updateStageScaleOnly());
    ro.observe(el('previewStage'));
  }
  window.addEventListener('resize', () => updateStageScaleOnly());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (el('shareBackdrop') && !el('shareBackdrop').hidden) {
        el('shareBackdrop').hidden = true;
        return;
      }
      if (el('changelogBackdrop') && !el('changelogBackdrop').hidden) {
        el('changelogBackdrop').hidden = true;
        return;
      }
      if (artEditing) setArtEditing(false);
    }
    if (isTextEditor(e.target)) {
      if (e.key === 'Enter' && e.target === editGroup?.key && !e.isComposing) finishEditGroup();
      return;
    }
    const key = e.key.toLowerCase();
    if (!e.altKey && (e.ctrlKey || e.metaKey) && (key === 'z' || (key === 'y' && e.ctrlKey && !e.metaKey))) {
      e.preventDefault();
      traverseHistory(key === 'y' || e.shiftKey);
      return;
    }
    if (e.target.matches('input, select') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (['1', '2', '3'].includes(e.key)) {
      setArtEditing(false);
      showSquadSelection = false;
    }
    if (e.key === '1') { state.mode = 'role'; renderControls(); renderPreview(); }
    if (e.key === '2') { state.mode = 'squad'; renderControls(); renderPreview(); }
    if (e.key === '3') { state.mode = 'team'; renderControls(); renderPreview(); }
  });

  // ==================== 更新日志弹窗 & 免手动清缓存自动热刷新机制 ====================
  let cachedChangelog = FALLBACK_CHANGELOG;
  let knownBuildStamp = null;

  function renderChangelogModal(entries) {
    const body = el('changelogBody');
    if (!body) return;
    body.innerHTML = (entries || FALLBACK_CHANGELOG)
      .map(
        (ent) => `<div class="changelog-entry">
          <div class="changelog-meta">
            <span class="changelog-ver">v${esc(ent.version)}</span>
            <span class="changelog-date">${esc(ent.date || '')}</span>
          </div>
          <ul>${(ent.items || []).map((it) => `<li>${esc(it)}</li>`).join('')}</ul>
        </div>`
      )
      .join('');
  }

  async function checkRemoteVersion(isInitial = false) {
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    try {
      const resp = await fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!resp.ok) return;
      const data = await resp.json();
      if (Array.isArray(data.changelog) && data.changelog.length) {
        cachedChangelog = data.changelog;
        renderChangelogModal(cachedChangelog);
      }
      const remoteVer = String(data.version || '').trim();
      const remoteStamp = `${remoteVer}_${data.buildId || data.updatedAt || ''}`;
      if (isInitial && !knownBuildStamp) {
        knownBuildStamp = remoteStamp;
      }
      const versionChanged = remoteVer && remoteVer !== APP_VERSION;
      const buildChanged = knownBuildStamp && remoteStamp !== knownBuildStamp;
      if (versionChanged || buildChanged) {
        const guardKey = 'er_plate_autoreload_stamp';
        if (sessionStorage.getItem(guardKey) === remoteStamp) return;
        sessionStorage.setItem(guardKey, remoteStamp);
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
        showToast(`检测到新版本 v${remoteVer}，正在自动刷新至最新版…`);
        setTimeout(() => {
          const u = new URL(location.href);
          u.searchParams.set('_v', remoteStamp);
          location.replace(u.toString());
        }, 550);
      }
    } catch {}
  }

  if (el('versionLabel')) el('versionLabel').textContent = `v${APP_VERSION}`;
  renderChangelogModal(cachedChangelog);

  if (el('changelogButton') && el('changelogBackdrop')) {
    el('changelogButton').addEventListener('click', () => {
      renderChangelogModal(cachedChangelog);
      el('changelogBackdrop').hidden = false;
    });
    el('changelogClose')?.addEventListener('click', () => {
      el('changelogBackdrop').hidden = true;
    });
    el('changelogBackdrop').addEventListener('click', (e) => {
      if (e.target === el('changelogBackdrop')) el('changelogBackdrop').hidden = true;
    });
  }

  checkRemoteVersion(true);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkRemoteVersion(false);
  });
  setInterval(() => checkRemoteVersion(false), 180000);

  document.body.dataset.theme = state.theme;
  syncThemeBtn();
  renderControls();
  renderPreview();
})();
