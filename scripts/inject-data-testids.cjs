#!/usr/bin/env node
/**
 * Deterministic data-testid injector for QA automation.
 *
 * Usage:
 *   npm run testids              # write missing data-testid attrs
 *   npm run testids:check        # dry-run; exit 1 if any would be added
 *   npm run testids -- --no-aria # skip role / aria-* targeting
 *   node scripts/inject-data-testids.cjs --path src/modules/auth
 *
 * Convention (stable across re-runs; never overwrites existing):
 *   {fileSlug}--{elementName}--{discriminator}
 *
 * Targets:
 *   1. Interactive HTML tags
 *   2. All components imported from @hlt/react-component-library (auto-detected)
 *      + static HLT fallback allowlist
 *   3. Elements with role=... or any aria-* attribute (on by default; --no-aria to disable)
 *   4. Elements with name / id / htmlFor / onClick / label / placeholder / …
 *
 * Future libraries:
 *   Add the package name to LIBRARY_PACKAGES below — no per-component edits needed
 *   as long as the app imports named exports from that package.
 *
 * Existing data-testid / data-testId values are left untouched (QA-safe).
 */

const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');

const CHECK = process.argv.includes('--check');
const WRITE = !CHECK;
const WITH_ARIA = !process.argv.includes('--no-aria');
const pathArgIdx = process.argv.indexOf('--path');
const PATH_FILTER =
  pathArgIdx >= 0 ? path.resolve(ROOT, process.argv[pathArgIdx + 1]) : SRC;

/**
 * Packages whose named imports are always treated as UI targets.
 * Add new design-system / UI library package names here when adopted.
 */
const LIBRARY_PACKAGES = new Set([
  '@hlt/react-component-library',
]);

/**
 * Static fallback for HLT components (covers usage even if import scan misses a file).
 * Keep in sync with @hlt/react-component-library public exports when the package grows.
 */
const HLT_COMPONENTS = new Set([
  'Button',
  'CTA',
  'Input',
  'Tabs',
  'Tab',
  'TreeView',
  'Table',
  'RichTextEditor',
  'RichTextViewer',
  'Modal',
  'Dialog',
  'Drawer',
  'Sidebar',
  'Select',
  'Checkbox',
  'Radio',
  'Switch',
  'Toggle',
  'Tooltip',
  'Popover',
  'Dropdown',
  'Menu',
  'MenuItem',
  'Badge',
  'Chip',
  'Card',
  'Alert',
  'Toast',
  'Spinner',
  'Loader',
  'Avatar',
  'IconButton',
  'TextArea',
  'Textarea',
  'DatePicker',
  'TimePicker',
  'Pagination',
  'Breadcrumb',
  'Breadcrumbs',
  'Accordion',
  'AccordionItem',
  'Stepper',
  'Progress',
  'Slider',
  'Search',
  'SearchBar',
  'Tag',
  'EmptyState',
  'FileUpload',
  'Upload',
]);

/** Non-HLT components we still want tagged. */
const EXTRA_UI_COMPONENTS = new Set([
  'Link',
  'Image',
  'Sidebar',
]);

const INTERACTIVE_TAGS = new Set([
  'a',
  'button',
  'input',
  'select',
  'textarea',
  'form',
  'label',
  'option',
  'nav',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
  'ul',
  'ol',
  'li',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'img',
]);

const SKIP_COMPONENTS = new Set([
  'Fragment',
  'React.Fragment',
  'Controller',
  'FormProvider',
  'Suspense',
  'HydrateClient',
  'QueryClientProvider',
  'SessionProvider',
  'QueryProvider',
  'ErrorBoundary',
]);

const INTERESTING_ATTRS = new Set([
  'name',
  'id',
  'htmlFor',
  'aria-label',
  'role',
  'type',
  'label',
  'placeholder',
  'title',
  'href',
  'onClick',
]);

function walkFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.next') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else if (/\.(tsx|jsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

function collectFiles() {
  const resolved = path.resolve(PATH_FILTER);
  if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
    return [resolved];
  }
  const dir =
    fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()
      ? resolved
      : SRC;
  return walkFiles(dir);
}

function fileSlug(filePath) {
  const rel = path.relative(SRC, filePath).replace(/\\/g, '/');
  return rel
    .replace(/\.(tsx|jsx)$/, '')
    .replace(/\/index$/i, '')
    .split('/')
    .map((part) =>
      part
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .toLowerCase(),
    )
    .filter(Boolean)
    .join('-');
}

function slugToken(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function getAttrName(attr) {
  if (!t.isJSXAttribute(attr) || !t.isJSXIdentifier(attr.name)) return null;
  return attr.name.name;
}

function getStaticAttrValue(attr) {
  if (!attr?.value) return null;
  if (t.isStringLiteral(attr.value)) return attr.value.value;
  if (
    t.isJSXExpressionContainer(attr.value) &&
    t.isStringLiteral(attr.value.expression)
  ) {
    return attr.value.expression.value;
  }
  if (
    t.isJSXExpressionContainer(attr.value) &&
    t.isTemplateLiteral(attr.value.expression) &&
    attr.value.expression.expressions.length === 0
  ) {
    return attr.value.expression.quasis.map((q) => q.value.cooked).join('');
  }
  return null;
}

function hasTestId(attributes) {
  return attributes.some((attr) => {
    const name = getAttrName(attr);
    return name === 'data-testid' || name === 'data-testId';
  });
}

function hasRoleOrAria(attributes) {
  return attributes.some((attr) => {
    const name = getAttrName(attr);
    if (!name) return false;
    return name === 'role' || name.startsWith('aria-');
  });
}

function elementName(opening) {
  const n = opening.name;
  if (t.isJSXIdentifier(n)) return n.name;
  if (t.isJSXMemberExpression(n)) {
    const parts = [];
    let cur = n;
    while (t.isJSXMemberExpression(cur)) {
      if (t.isJSXIdentifier(cur.property)) parts.unshift(cur.property.name);
      cur = cur.object;
    }
    if (t.isJSXIdentifier(cur)) parts.unshift(cur.name);
    return parts.join('.');
  }
  return 'element';
}

/**
 * Collect local binding names imported from configured UI libraries.
 * e.g. `import { Button as Btn, CTA } from '@hlt/react-component-library'`
 *   → Set { 'Btn', 'CTA' }
 */
function collectLibraryImportNames(ast) {
  const names = new Set();
  for (const node of ast.program.body) {
    if (!t.isImportDeclaration(node)) continue;
    if (!LIBRARY_PACKAGES.has(node.source.value)) continue;
    for (const spec of node.specifiers) {
      if (t.isImportSpecifier(spec) && t.isIdentifier(spec.local)) {
        names.add(spec.local.name);
      } else if (t.isImportDefaultSpecifier(spec) && t.isIdentifier(spec.local)) {
        names.add(spec.local.name);
      }
    }
  }
  return names;
}

function shouldTarget(name, attributes, libraryLocals) {
  const base = name.split('.').pop();
  if (SKIP_COMPONENTS.has(name) || SKIP_COMPONENTS.has(base)) return false;

  if (INTERACTIVE_TAGS.has(name)) return true;
  if (HLT_COMPONENTS.has(base) || EXTRA_UI_COMPONENTS.has(base)) return true;
  if (libraryLocals.has(name) || libraryLocals.has(base)) return true;

  if (WITH_ARIA && hasRoleOrAria(attributes)) return true;

  return attributes.some((attr) =>
    INTERESTING_ATTRS.has(getAttrName(attr) || ''),
  );
}

function pickDiscriminator(attributes, fallbackIndex) {
  const order = [
    'name',
    'id',
    'htmlFor',
    'aria-label',
    'aria-labelledby',
    'label',
    'placeholder',
    'role',
    'type',
    'title',
    'href',
  ];
  for (const key of order) {
    const attr = attributes.find((a) => getAttrName(a) === key);
    const val = getStaticAttrValue(attr);
    if (val) return slugToken(val);
  }
  // Prefer any static aria-* value as discriminator
  for (const attr of attributes) {
    const key = getAttrName(attr);
    if (key && key.startsWith('aria-')) {
      const val = getStaticAttrValue(attr);
      if (val) return slugToken(`${key}-${val}`);
    }
  }
  return `i${fallbackIndex}`;
}

function processFile(filePath) {
  const source = fs.readFileSync(filePath, 'utf8');
  let ast;
  try {
    ast = parser.parse(source, {
      sourceType: 'module',
      plugins: ['typescript', 'jsx', 'decorators-legacy', 'classProperties'],
      errorRecovery: true,
    });
  } catch (err) {
    console.warn(
      `[testids] skip parse error: ${path.relative(ROOT, filePath)}`,
      err.message,
    );
    return { changed: false, added: 0, libraryImports: 0 };
  }

  const libraryLocals = collectLibraryImportNames(ast);
  const slug = fileSlug(filePath);
  const counters = new Map();
  let added = 0;
  let mutated = false;

  traverse(ast, {
    JSXOpeningElement(nodePath) {
      const opening = nodePath.node;
      const name = elementName(opening);
      if (name === 'Fragment' || name === 'React.Fragment') return;
      if (!shouldTarget(name, opening.attributes, libraryLocals)) return;
      if (hasTestId(opening.attributes)) return;

      const next = (counters.get(name) || 0) + 1;
      counters.set(name, next);

      const discriminator = pickDiscriminator(opening.attributes, next);
      const testId = `${slug}--${slugToken(name)}--${discriminator}`;

      opening.attributes.unshift(
        t.jsxAttribute(
          t.jsxIdentifier('data-testid'),
          t.stringLiteral(testId),
        ),
      );
      added += 1;
      mutated = true;
    },
  });

  if (!mutated) {
    return { changed: false, added: 0, libraryImports: libraryLocals.size };
  }

  if (WRITE) {
    const output = generate(
      ast,
      {
        retainLines: true,
        compact: false,
        jsescOption: { minimal: true },
      },
      source,
    ).code;
    fs.writeFileSync(filePath, output, 'utf8');
  }

  return { changed: true, added, libraryImports: libraryLocals.size };
}

function main() {
  const files = collectFiles();
  let totalAdded = 0;
  let filesTouched = 0;
  let libraryImportHits = 0;

  console.log(
    `[testids] mode=${CHECK ? 'check' : 'write'} aria=${WITH_ARIA ? 'on' : 'off'} libraries=[${[...LIBRARY_PACKAGES].join(', ')}]`,
  );

  for (const file of files) {
    const result = processFile(file);
    libraryImportHits += result.libraryImports || 0;
    if (result.added > 0) {
      filesTouched += 1;
      totalAdded += result.added;
      console.log(
        `${CHECK ? '[check]' : '[write]'} ${path.relative(ROOT, file)} (+${result.added})`,
      );
    }
  }

  console.log(
    `\n${CHECK ? 'Would add' : 'Added'} ${totalAdded} data-testid(s) across ${filesTouched} file(s).`,
  );
  console.log(
    `Detected ${libraryImportHits} HLT/library import binding(s) across scanned files.`,
  );

  if (CHECK && totalAdded > 0) {
    console.error(
      '\nMissing data-testid attributes detected. Run: npm run testids',
    );
    process.exit(1);
  }
}

main();
