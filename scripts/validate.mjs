// Checks every file in roadmaps/ against docs/format.md. Needs Node.js 20 or later and nothing else.
//   node scripts/validate.mjs                 every file
//   node scripts/validate.mjs --links a.json  also opens the links of the files named
import fs from "node:fs";
import path from "node:path";

const DIR = path.join(import.meta.dirname, "..", "roadmaps");
const LEVELS = ["Beginner", "Intermediate", "Advanced"];
const ICONS = fs.readFileSync(path.join(import.meta.dirname, "icons.txt"), "utf8").split(/\s+/).filter(Boolean);
const FIELDS = {
    roadmap: ["title", "description", "level", "icon", "capstone", "stages"],
    stage: ["title", "days", "review", "objective", "skipIf", "learn", "build", "practice", "questions", "milestone", "links"],
    topic: ["title", "links"],
    link: ["title", "url"],
    build: ["title", "deliverable", "doneWhen", "need", "result", "watchOutFor", "keepTo"],
};

function check(name, file) {
    const errors = [];
    const fail = (where, message) => errors.push(`${where}: ${message}`);
    const known = (where, value, kind) => {
        if (!value || typeof value !== "object" || Array.isArray(value)) return fail(where, "should be an object { }"), false;
        for (const key of Object.keys(value)) if (!FIELDS[kind].includes(key)) fail(where, `"${key}" isn't a field. Use: ${FIELDS[kind].join(", ")}`);
        return true;
    };
    const text = (where, value, max, required) => {
        if (value === undefined && !required) return;
        if (typeof value !== "string" || !value.trim()) return fail(where, "is empty or missing");
        if (value.length > max) fail(where, `is ${value.length} characters long; the limit is ${max}`);
    };
    const list = (where, value, max, each) => {
        if (value === undefined) return;
        if (!Array.isArray(value)) return fail(where, "should be a list [ ]");
        if (value.length > max) fail(where, `has ${value.length} items; the limit is ${max}`);
        value.forEach((item, i) => each(`${where} ${i + 1}`, item));
    };
    const texts = (where, value, max, length = 300) => list(where, value, max, (w, v) => text(w, v, length, true));
    const links = (where, value) =>
        list(where, value, 12, (w, link) => {
            if (!known(w, link, "link")) return;
            text(`${w} title`, link.title, 140, true);
            const url = URL.canParse(link.url) ? new URL(link.url) : null;
            if (!url || !/^https?:$/.test(url.protocol)) fail(`${w} url`, "should be a full web address starting with https://");
        });

    if (!/^[a-z0-9]+(-[a-z0-9]+)*\.json$/.test(name)) fail("file name", "use small letters, numbers and hyphens, ending in .json");
    if (!known("roadmap", file, "roadmap")) return errors;
    text("title", file.title, 120, true);
    text("description", file.description, 300, true);
    text("capstone", file.capstone, 300);
    if (!LEVELS.includes(file.level)) fail("level", `should be ${LEVELS.join(", ")}`);
    if (file.icon !== undefined && !ICONS.includes(file.icon)) fail("icon", `"${file.icon}" isn't in the list in docs/format.md`);
    if (!Array.isArray(file.stages) || !file.stages.length) fail("stages", "a roadmap needs at least one stage");
    else
        list("stage", file.stages, 20, (where, stage) => {
            if (!known(where, stage, "stage")) return;
            text(`${where} title`, stage.title, 120, true);
            if (!Number.isInteger(stage.days) || stage.days < 1 || stage.days > 365) fail(`${where} days`, "should be a whole number from 1 to 365");
            text(`${where} objective`, stage.objective, 600, true);
            text(`${where} skipIf`, stage.skipIf, 300);
            text(`${where} milestone`, stage.milestone, 400);
            if (stage.review !== undefined && typeof stage.review !== "boolean") fail(`${where} review`, "should be true or false");
            list(`${where} learn`, stage.learn, 20, (w, topic) => {
                if (!known(w, topic, "topic")) return;
                text(`${w} title`, topic.title, 200, true);
                links(`${w} link`, topic.links);
            });
            if (stage.build !== undefined && known(`${where} build`, stage.build, "build")) {
                text(`${where} build title`, stage.build.title, 120, true);
                text(`${where} build deliverable`, stage.build.deliverable, 600);
                for (const key of FIELDS.build.slice(2)) texts(`${where} build ${key}`, stage.build[key], 10);
            }
            texts(`${where} practice`, stage.practice, 20);
            texts(`${where} question`, stage.questions, 10);
            links(`${where} link`, stage.links);
        });
    return errors;
}

async function openLinks(file) {
    const urls = [...new Set(file.stages.flatMap((s) => [...(s.learn ?? []).flatMap((t) => t.links ?? []), ...(s.links ?? [])]).map((l) => l.url))];
    const results = await Promise.all(
        urls.map(async (url) => {
            try {
                const res = await fetch(url, { signal: AbortSignal.timeout(20_000), headers: { "user-agent": "Mozilla/5.0 (compatible; link check)" } });
                return { url, status: res.status };
            } catch {
                return { url, status: 0 };
            }
        })
    );
    // Many sites refuse automated visits (403, 429...), so only "not found" counts as broken
    return { broken: results.filter((r) => r.status === 404 || r.status === 410), unsure: results.filter((r) => r.status === 0 || (r.status >= 400 && ![404, 410].includes(r.status))) };
}

const args = process.argv.slice(2);
const withLinks = args[0] === "--links" ? args.slice(1).map((f) => path.basename(f)) : [];
let failed = 0;
const files = fs.readdirSync(DIR);
for (const name of files) {
    let file;
    try {
        file = JSON.parse(fs.readFileSync(path.join(DIR, name), "utf8"));
    } catch (err) {
        console.log(`\n✗ roadmaps/${name}\n  This isn't valid JSON: ${err.message}. A missing or extra comma is the usual reason.`);
        failed++;
        continue;
    }
    const errors = check(name, file);
    if (!errors.length && withLinks.includes(name)) {
        const { broken, unsure } = await openLinks(file);
        for (const { url, status } of broken) errors.push(`link not found (${status}): ${url}`);
        if (unsure.length) console.log(`\nPlease open these links of roadmaps/${name} yourself; the check couldn't:\n${unsure.map((u) => `  ${u.url}`).join("\n")}`);
    }
    if (errors.length) {
        console.log(`\n✗ roadmaps/${name}\n${errors.map((e) => `  ${e}`).join("\n")}`);
        failed++;
    }
}
console.log(failed ? `\n${failed} of ${files.length} files need a fix. The format is explained in docs/format.md.` : `\nAll ${files.length} roadmaps are fine.`);
process.exit(failed ? 1 : 0);
