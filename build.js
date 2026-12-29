const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');
const { buildDescriptions } = require('./scripts/build-description.cjs');
const { prepareUserscript } = require('./scripts/userscript-version.cjs');
const { auditStatTemplates } = require('./scripts/stat-template-tools.cjs');

// 1. 读取 UserScript 元数据 Header
const indexTsPath = path.join(__dirname, 'src', 'index.ts');
if (!fs.existsSync(indexTsPath)) {
    console.error(`[ERROR] 找不到入口文件: ${indexTsPath}`);
    process.exit(1);
}

const indexContent = fs.readFileSync(indexTsPath, 'utf8');
const headerMatch = indexContent.match(/(\/\/ ==UserScript==[\s\S]*?\/\/ ==\/UserScript==)/);
if (!headerMatch) throw new Error('src/index.ts 缺少油猴脚本头');
const userScriptHeader = headerMatch[1];
const pkg = require('./package.json');

console.log('🚀 [esbuild] 正在启动 TypeScript 模块化工程构建...');

// 2. 针对 src 目录下 JSON 字典启用深度精简插件 (剔除无用冗余元数据与长 URL，确保产物体积严格低于 Greasy Fork 2,097,152 字符限制)
function cleanStats(data) {
    if (!data || !Array.isArray(data.result)) return data;
    return {
        result: data.result.map(cat => ({
            id: cat.id,
            label: cat.label,
            ...(cat.zh_tw?.label ? { zh_tw: { label: cat.zh_tw.label } } : {}),
            entries: (cat.entries || []).map(e => {
                const item = { id: e.id, text: e.text };
                if (e.zh_tw && e.zh_tw.text) {
                    item.zh_tw = { text: e.zh_tw.text };
                    if (e.zh_tw.template) item.zh_tw.template = e.zh_tw.template;
                }
                if (e.option && Array.isArray(e.option.options)) {
                    item.option = {
                        options: e.option.options.map(o => {
                            const opt = { id: o.id, text: o.text };
                            if (o.zh_tw && o.zh_tw.text) {
                                opt.zh_tw = { text: o.zh_tw.text };
                            }
                            return opt;
                        })
                    };
                }
                return item;
            })
        }))
    };
}

function cleanStatic(data) {
    if (!data || !Array.isArray(data.result)) return data;
    return {
        result: data.result.map(cat => ({
            id: cat.id,
            label: cat.label,
            ...(cat.zh_tw?.label ? { zh_tw: { label: cat.zh_tw.label } } : {}),
            entries: (cat.entries || []).map(e => {
                const item = { id: e.id, text: e.text };
                if (e.zh_tw && e.zh_tw.text) {
                    item.zh_tw = { text: e.zh_tw.text };
                }
                return item;
            })
        }))
    };
}

function cleanItems(data) {
    if (!Array.isArray(data)) return data;
    return data.map(group => ({
        id: group.id,
        label: group.label,
        ...(group.zh_tw?.label ? { zh_tw: { label: group.zh_tw.label } } : {}),
        entries: (group.entries || []).map(entry => {
            const clean = {};
            if (entry.type) clean.type = entry.type;
            if (entry.name) clean.name = entry.name;
            if (entry.text) clean.text = entry.text;
            if (entry.zh_tw) {
                clean.zh_tw = {};
                if (entry.zh_tw.type) clean.zh_tw.type = entry.zh_tw.type;
                if (entry.zh_tw.name) clean.zh_tw.name = entry.zh_tw.name;
                if (entry.zh_tw.text) clean.zh_tw.text = entry.zh_tw.text;
            }
            return clean;
        })
    }));
}

function cleanFilters(data) {
    if (!data || !Array.isArray(data.result)) return data;
    return {
        result: data.result.map(type => ({
            id: type.id,
            title: type.title,
            ...(type.zh_tw?.title ? { zh_tw: { title: type.zh_tw.title } } : {}),
            filters: (type.filters || []).map(f => {
                const item = { id: f.id, text: f.text, title: f.title };
                if (f.zh_tw?.text) {
                    item.zh_tw = { text: f.zh_tw.text };
                }
                if (f.option && Array.isArray(f.option.options)) {
                    item.option = {
                        options: f.option.options.map(o => {
                            const opt = { id: o.id, text: o.text };
                            if (o.zh_tw?.text) {
                                opt.zh_tw = { text: o.zh_tw.text };
                            }
                            return opt;
                        })
                    };
                }
                return item;
            })
        }))
    };
}

const minifyDictPlugin = {
    name: 'minify-dict-json',
    setup(build) {
        build.onLoad({ filter: /[\\/]src[\\/].*\.json$/ }, async (args) => {
            const jsonText = await fs.promises.readFile(args.path, 'utf8');
            let parsed = JSON.parse(jsonText);
            const baseName = path.basename(args.path);

            if (baseName === 'stats.json') {
                parsed = cleanStats(parsed);
            } else if (baseName === 'static.json') {
                parsed = cleanStatic(parsed);
            } else if (baseName === 'items.json') {
                parsed = cleanItems(parsed);
            } else if (baseName === 'filters.json') {
                parsed = cleanFilters(parsed);
            } else if (baseName === 'passives.json') {
                parsed = { entries: parsed.entries.map(({ id, enName, twName, en, tw }) => ({ id, enName, twName, en, tw })) };
            }

            const minified = JSON.stringify(parsed);
            return {
                contents: `export default ${minified};`,
                loader: 'js'
            };
        });
    }
};

async function buildProject() {
    try {
        const audit = auditStatTemplates(JSON.parse(fs.readFileSync(path.join(__dirname, 'src/dict/stats.json'), 'utf8')));
        buildDescriptions({ audit });
        const auditDir = path.join(__dirname, 'temp');
        fs.mkdirSync(auditDir, { recursive: true });
        fs.writeFileSync(path.join(auditDir, 'stat-template-audit.json'), JSON.stringify(audit, null, 2), 'utf8');
        console.log(`[模板校验] 可用 ${audit.usable}，不安全 ${audit.unsafe}，缺失 ${audit.missing}；异常条目保留英文，详见 temp/stat-template-audit.json`);
        const outDir = path.join(__dirname, 'dist');
        if (!fs.existsSync(outDir)) {
            fs.mkdirSync(outDir, { recursive: true });
        }

        const outfile = path.join(outDir, 'poe_trade.user.js');

        const result = await esbuild.build({
            write: false,
            entryPoints: [indexTsPath],
            bundle: true,
            minify: false, // 业务逻辑代码保持清晰多行排版
            format: 'iife',
            target: 'es2020',
            plugins: [minifyDictPlugin],
            banner: {
                js: userScriptHeader + '\n'
            },
            outfile: outfile,
            charset: 'utf8',
            legalComments: 'inline'
        });

        const previous = fs.existsSync(outfile) ? fs.readFileSync(outfile, 'utf8') : null;
        const { version, script, meta } = prepareUserscript(previous, result.outputFiles[0].text, pkg.version);
        const metaFile = path.join(outDir, 'poe_trade.meta.js');
        if (previous !== script) fs.writeFileSync(outfile, script, 'utf8');
        if (!fs.existsSync(metaFile) || fs.readFileSync(metaFile, 'utf8') !== meta) {
            fs.writeFileSync(metaFile, meta, 'utf8');
        }
        console.log('   - 油猴版本: ' + version);
        const outputStat = fs.statSync(outfile);
        const distLines = script.split('\n').length;
        console.log(`\n🎉 [BUILD SUCCESS] 编译成功！产物已输出至: dist/poe_trade.user.js`);
        console.log(`   - 产物体积: ${(outputStat.size / 1024 / 1024).toFixed(2)} MB (${outputStat.size} 字节)`);
        console.log(`   - 产物行数: ${distLines} 行 (业务代码保持清晰，4 大官方字典紧凑内嵌)\n`);
    } catch (error) {
        console.error('❌ [BUILD ERROR] 编译失败:', error);
        process.exit(1);
    }
}

buildProject();
