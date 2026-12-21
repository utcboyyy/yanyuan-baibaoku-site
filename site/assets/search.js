/* 查询、索引与排序纯函数。浏览器和本地测试使用同一份代码。 */
const YY = (function (db) {
  'use strict';
  const { names, records, lex, scenes, tree } = db;
  const cats = Object.keys(tree);
  const byId = Object.fromEntries(records.map(r => [r.id, r]));
  const byScene = Object.fromEntries(scenes.map(s => [s.id, s]));
  const norm = s => String(s || '').normalize('NFKC').toLowerCase().replace(/[\s\-_.·｜|，,。？?]/gu, '');
  const index = records.map(r => {
    const m = r.meta;
    const terms = lex.filter(t => t.refs.includes(r.id))
      .flatMap(t => [t.term, ...t.aliases].map((word, i) =>
        ({ word: norm(word), label: (i ? '别名 · ' : '标记词 · ') + word })));
    return { r, title: norm(m.内容标题), tags: terms, fields: [
      ['资源领域', r.group], ['内容摘要', m.内容摘要], ['内容导览', m.内容导览],
      ['来源', r.publisher], ['一级分类', names[r.cat]],
      ...r.scenes.map(s => ['使用场景', byScene[s].name])
    ].map(([field, value]) => [field, norm(value)]) };
  });
  function score(e, query) {
    if (!query) return [1, ''];
    const { r, title, tags, fields } = e;
    if (norm(r.id) === query) return [120, '内容编号'];
    if (title === query) return [115, '内容标题'];
    const q = query.replace(/^(?:我想要|我想|我需要|我要|想要|哪里可以|去哪儿|怎么|如何|借用|租借|借|查找|找|下载|预约|使用|申请)+(?=.{2})/u,'') || query;
    if (title.includes(q)) return [90, '内容标题'];
    const exact = tags.find(t => t.word === q);
    if (exact) return [80, exact.label];
    const partial = tags.find(t => t.word.includes(q));
    if (partial) return [65, partial.label];
    const i = fields.findIndex(([_, v]) => v.includes(q));
    if (i >= 0) return [45 - i, fields[i][0]];
    return [0, ''];
  }
  const services = {
    C009: ['图书馆自助文印设备','开放时间待确认','按系统或现场计费','在线提交，校园卡取印'],
    C010: ['图书馆自助文印设备','开放时间待确认','费用待确认','凭校园卡自助扫描'],
    C011: ['图书馆西区104室','开放时间待确认','符合条件可免费','本人设计的模型，向馆方确认预约'],
    C023: ['图书馆自助文印设备','开放时间待确认','按系统或现场计费','到馆后按自助设备提示操作'],
    C024: ['计算中心公共机房','按机房安排开放','费用待确认','课程优先，非授课时段请查机房安排'],
    C026: ['图书馆研讨室','按预约系统时段','费用待确认','预约系统登记三位预约人'],
    C029: ['线上服务','按会议安排','费用待确认','校内身份登录，按需申请或预约']
  };
  const permissions = { C025: '按项目申请', C027: '校内身份及资源权限', C028: '校内身份及资源权限' };
  const facets = {
    P02: [['group','工具领域'],['scene','使用场景'],['format','内容类型'],['origin','来源性质']],
    P03: [['group','设备类型'],['status','可用状态与预约'],['place','办理地点'],['fee','费用']],
    P04: [['group','服务领域'],['place','服务地点'],['when','开放时间'],['fee','费用'],['status','可用状态与预约']],
    P05: [['group','资源领域'],['permission','访问与申请'],['scene','使用场景'],['format','内容类型']],
    P06: [['group','资源领域'],['topic','主题标签'],['scene','使用场景'],['format','内容类型']],
    P07: [['cat','一级分类'],['format','内容类型'],['scene','使用场景'],['status','可用状态']]
  };
  function status(r) {
    if (r.cat === 'P03' || r.id === 'C026') return ['时段待确认','需预约'];
    if (r.id === 'C011') return ['预约待确认'];
    if (r.cat === 'P04' && r.id !== 'C029') return ['开放情况以提供方为准'];
    return ['按来源访问'];
  }
  function values(r, k) {
    const sv = services[r.id], borrow = r.cat === 'P03';
    switch (k) {
      case 'cat': return [r.cat];
      case 'group': return [r.group];
      case 'format': return [r.meta.内容类型];
      case 'scene': return r.scenes;
      case 'status': return status(r);
      case 'topic': return r.terms;
      case 'place': return sv ? [sv[0]] : borrow ? ['新闻与传播学院430办公室'] : [];
      case 'when': return sv ? [sv[1]] : [];
      case 'fee': return sv ? [sv[2]] : borrow ? ['费用待确认'] : [];
      case 'permission': return permissions[r.id] ? [permissions[r.id]] : [];
      case 'origin': return [r.sourceKind];
      default: return [];
    }
  }
  function lookup(p, opts = {}, saved = []) {
    const q = norm(opts.q);
    return index.filter(e => (p === 'P07' || e.r.cat === p) && (opts.saved !== '1' || saved.includes(e.r.id)))
      .map(e => {
        const [weight, field] = score(e, q);
        return {r: e.r, weight, field};
      }).filter(hit => hit.weight > 0);
  }
  function pass(r, p, opts, except) {
    return facets[p].every(([k]) => k === except || !opts[k] || values(r,k).includes(opts[k]));
  }
  function order(base, p, opts) {
    return base.filter(h => pass(h.r,p,opts)).sort((x,y) => {
      const a=x.r, b=y.r;
      if (opts.sort === 'title') return a.meta.内容标题.localeCompare(b.meta.内容标题,'zh-Hans-CN');
      const d = opts.sort === 'recent' ? b.meta.最近核验日期.localeCompare(a.meta.最近核验日期) : y.weight - x.weight;
      return d || a.id.localeCompare(b.id);
    });
  }
  return {cats, byId, byScene, norm, services, permissions, facets, status, values, lookup, pass, order};
})(YY_DATA);
