// PreToolUse hook: block file edits outside docs/. Exit 2 = deny; any error also denies.
// ponytail: lexical path check, does not resolve symlinks inside docs/; use fs.realpath if that matters.
const path = require('path');

try {
  const { tool_input: input } = JSON.parse(require('fs').readFileSync(0, 'utf8'));
  const root = path.resolve(__dirname, '..', '..');
  const target = path.resolve(root, input.file_path || input.notebook_path);
  const rel = path.relative(path.join(root, 'docs'), target);
  if (!rel || rel.split(path.sep)[0] === '..' || path.isAbsolute(rel)) {
    throw new Error(`${target} is outside docs/`);
  }
} catch (err) {
  console.error(`Blocked: only docs/ is editable in this project. ${err.message}`);
  process.exit(2);
}
