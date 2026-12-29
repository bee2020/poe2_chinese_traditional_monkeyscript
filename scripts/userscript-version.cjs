const versionLine = /^(\/\/[ \t]*@version[ \t]+)(\S+)[ \t]*$/m;
const header = /^\/\/ ==UserScript==\n[\s\S]*?^\/\/ ==\/UserScript==$/m;

function parseScript(content) {
    const script = content.replace(/\r\n/g, '\n');
    const meta = script.match(header)?.[0];
    const version = meta?.match(versionLine)?.[2];
    if (!version) throw new Error('油猴脚本缺少有效的元数据或 @version');
    return { script, version, meta };
}

function nextVersion(previous, current, base, now) {
    if (!/^\d+\.\d+\.\d+$/.test(base)) throw new Error('package.json 版本必须为数字三段式');
    if (!previous) return base;

    const match = previous.version.match(/^(\d+\.\d+\.\d+)(?:\.(\d{8})(?:\.(\d+))?)?$/);
    if (!match) throw new Error('无法识别已有油猴版本 ' + previous.version);
    const [, priorBase, date = '', revision = '0'] = match;
    const prior = priorBase.split('.').map(Number);
    for (const [i, part] of base.split('.').map(Number).entries()) {
        if (part > prior[i]) return base;
        if (part < prior[i]) throw new Error('禁止从 ' + previous.version + ' 降级到 ' + base);
    }

    // 只比较实际分发的代码和内嵌字典，忽略版本行和 Windows 换行差异。
    if (previous.script.replace(versionLine, '') === current.script.replace(versionLine, '')) {
        return previous.version;
    }

    const today = new Date(now.getTime() + 8 * 3600000).toISOString().slice(0, 10).replace(/-/g, '');
    // 北京时间同日再次构建有变化，或系统时钟回退时，保持版本递增。
    return today > date ? base + '.' + today : base + '.' + date + '.' + (Number(revision) + 1);
}

function prepareUserscript(previousContent, content, base, now = new Date()) {
    const previous = previousContent == null ? null : parseScript(previousContent);
    const current = parseScript(content);
    const version = nextVersion(previous, current, base, now);
    const inject = text => text.replace(versionLine, (_, prefix) => prefix + version);
    return { version, script: inject(current.script), meta: inject(current.meta) + '\n' };
}

module.exports = { prepareUserscript };
