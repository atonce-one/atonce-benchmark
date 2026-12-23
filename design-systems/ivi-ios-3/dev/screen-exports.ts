const DECLARATION_KEYWORDS = ['const ', 'function ', 'class '];
const DEFAULT_EXPORT = 'export default ';
const EXPORT = 'export ';
const GENERATIONS_FOLDER = 'generations';
// why: mirrors GENERATED_PAGE_DEPTH in base-backend's file_source_gate.py; deeper files under a
// generation, such as its components/ folder, are modules a screen imports, not screens
const GENERATED_SCREEN_DEPTH = 3;
const SCREEN_SUFFIX = '.tsx';
const TEST_SUFFIX = '.test.tsx';

const isIdentifierCharacter = (character: string) =>
    (character >= 'a' && character <= 'z') ||
    (character >= 'A' && character <= 'Z') ||
    (character >= '0' && character <= '9') ||
    character === '_' ||
    character === '$';

const identifierAt = (source: string, start: number) => {
    let end = start;
    while (end < source.length && isIdentifierCharacter(source[end])) end += 1;
    return source.slice(start, end);
};

const lastDeclaredName = (source: string, keyword: string) => {
    let lastName: string | undefined;
    for (let index = source.indexOf(keyword); index >= 0; index = source.indexOf(keyword, index + 1)) {
        const name = identifierAt(source, index + keyword.length);
        if (name.charAt(0) >= 'A' && name.charAt(0) <= 'Z') lastName = name;
    }
    return lastName;
};

const DECLARING_KEYWORDS = [...DECLARATION_KEYWORDS, 'let ', 'var '];

const declarationIndexOf = (source: string, keyword: string, name: string) => {
    const needle = `${keyword}${name}`;
    for (let index = source.indexOf(needle); index >= 0; index = source.indexOf(needle, index + 1)) {
        if (!isIdentifierCharacter(source.charAt(index + needle.length))) return index;
    }
    return Number.POSITIVE_INFINITY;
};

export const declarationIndex = (source: string, name: string) =>
    Math.min(...DECLARING_KEYWORDS.map((keyword) => declarationIndexOf(source, keyword, name)));

const isGeneratedScreenPath = (relativePath: string) => {
    const parts = relativePath.split('/');
    return parts.length === GENERATED_SCREEN_DEPTH && parts[0] === GENERATIONS_FOLDER;
};

export const isScreenFile = (relativePath: string) =>
    relativePath.endsWith(SCREEN_SUFFIX) &&
    !relativePath.endsWith(TEST_SUFFIX) &&
    (!relativePath.includes('/') || isGeneratedScreenPath(relativePath));

// why: mirrors _ensure_preview_page_export in base-backend's source_analysis.py, which gives a screen
// that exports nothing a default export of its last declared component before the preview mounts it
export const withScreenExport = (source: string) => {
    if (source.includes(EXPORT)) return source;
    const name = DECLARATION_KEYWORDS.map((keyword) => lastDeclaredName(source, keyword)).find(Boolean);
    if (!name) return source;
    return `${source}${source.endsWith('\n') ? '\n' : '\n\n'}${DEFAULT_EXPORT}${name};\n`;
};
