#!/usr/bin/env node
/* 检查投稿表单的「所属课程」下拉是否覆盖了所有「在架且有题」的课程
 *
 * 背景：GitHub Issue 表单是静态 YAML，新增课程时容易忘了补下拉，
 * 同学投稿只能选「其它」再手填 id。这里把「数据里的课程」和「表单下拉」对一遍。
 *
 * 规则：
 *   - 在架且题量 > 0 的课程：两份表单（batch.yml / new-question.yml）必须列出「标题（id）」
 *   - 已下架或 0 题的课程：缺失只告警，不阻断
 *
 * 用法：node scripts/check-forms.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const dataDir = path.join(ROOT, 'data');
const tplDir = path.join(ROOT, '.github', 'ISSUE_TEMPLATE');

let STATUS = { courses: {} };
const statusFile = path.join(dataDir, '_status.js');
if (fs.existsSync(statusFile)) {
  try {
    const win = {};
    new Function('window', fs.readFileSync(statusFile, 'utf8'))(win);
    STATUS = win.OC_STATUS || STATUS;
  } catch (e) {
    console.error('✗ _status.js 解析失败：' + e.message);
    process.exit(1);
  }
}
const hidden = id => !!(STATUS.courses && STATUS.courses[id] && STATUS.courses[id].status === 'hidden');

const courses = [];
fs.readdirSync(dataDir)
  .filter(f => f.endsWith('.js') && f !== 'courses.js' && f !== '_status.js')
  .forEach(f => {
    try {
      const win = {};
      new Function('window', fs.readFileSync(path.join(dataDir, f), 'utf8'))(win);
      if (win.OC && win.OC.course) {
        courses.push({
          id: win.OC.course.id,
          title: win.OC.course.title,
          n: (win.OC.questions || []).length
        });
      }
    } catch (e) {
      console.error('✗ 解析失败：' + f + ' —— ' + e.message);
      process.exit(1);
    }
  });

const forms = ['batch.yml', 'new-question.yml'].map(f => ({
  f,
  s: fs.readFileSync(path.join(tplDir, f), 'utf8')
}));

let errors = 0;
courses.forEach(c => {
  const must = !hidden(c.id) && c.n > 0;
  forms.forEach(({ f, s }) => {
    const entry = c.title + '（' + c.id + '）';
    if (s.includes(entry)) return;
    if (must) {
      console.error('✗ ' + f + ' 的课程下拉缺少「' + entry + '」');
      errors++;
    } else {
      console.log('  ⚠ ' + f + ' 未列出 ' + c.id + '（' + (hidden(c.id) ? '已下架' : '0 题') + '，仅提示）');
    }
  });
});

if (errors) {
  console.error('\n✗ 投稿表单课程下拉缺失 ' + errors + ' 处');
  process.exit(1);
}
console.log('✓ 投稿表单课程下拉与在架有题课程一致（' +
  courses.filter(c => !hidden(c.id) && c.n > 0).map(c => c.id).join('、') + '）');
