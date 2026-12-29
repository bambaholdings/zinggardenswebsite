// `npm run typecheck`: TypeScript over the project, each file checked as it was written to be.
// The site's code components (src/code) and the code they import from outside the project
// (src/vendor) are checked as Framer compiles them: browser code, without strictNullChecks or
// Node's globals (where `setTimeout` returns a number); everything else with tsconfig.json,
// whose strictNullChecks TanStack Router requires. Every error is reported.
import { relative } from "node:path";
import ts from "typescript";

const AUTHORED = /^src\/(code|vendor)\//;
const root = process.cwd();
const host: ts.FormatDiagnosticsHost = { getCanonicalFileName: (file) => file, getCurrentDirectory: () => root, getNewLine: () => ts.sys.newLine };
const fail = (diagnostic: ts.Diagnostic) => {
  console.error(ts.formatDiagnostic(diagnostic, host));
  process.exit(2);
};
const config = ts.getParsedCommandLineOfConfigFile("tsconfig.json", undefined, { ...ts.sys, onUnRecoverableConfigFileDiagnostic: fail })!;
const projectPath = (file: string) => relative(root, file).split("\\").join("/");
const authored = (file: string) => AUTHORED.test(projectPath(file));

const diagnostics: ts.Diagnostic[] = [...config.errors];
for (const framer of [false, true]) {
  // Framer's mode: the browser's globals and the project's own declarations (src/), no framework's,
  // whose types reach the server's (Astro's client types load Vite's, which load Node's).
  const options = framer ? { ...config.options, strictNullChecks: false, types: [] } : config.options;
  // Authored code from itself, not from the server's Node imports.
  const rootNames = framer ? config.fileNames.filter((file) => authored(file) || (file.endsWith(".d.ts") && projectPath(file).startsWith("src/"))) : config.fileNames;
  const program = ts.createProgram({ rootNames, options, projectReferences: config.projectReferences });
  if (!framer) diagnostics.push(...program.getOptionsDiagnostics(), ...program.getGlobalDiagnostics());
  for (const file of program.getSourceFiles()) {
    if (program.isSourceFileDefaultLibrary(file) || program.isSourceFileFromExternalLibrary(file) || (file.isDeclarationFile && options.skipLibCheck)) continue;
    if (authored(file.fileName) !== framer) continue;
    diagnostics.push(...program.getSyntacticDiagnostics(file), ...program.getSemanticDiagnostics(file));
  }
}

const errors = diagnostics.filter((diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error).length;
if (diagnostics.length) {
  const sorted = ts.sortAndDeduplicateDiagnostics(diagnostics);
  console.log(process.stdout.isTTY ? ts.formatDiagnosticsWithColorAndContext(sorted, host) : ts.formatDiagnostics(sorted, host));
}
if (errors) console.log(`Found ${errors} error${errors === 1 ? "" : "s"}.`);
process.exitCode = errors ? 2 : 0;
