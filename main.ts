// Not Home CLI
// Prints the canonical line, or shouts it when --shout is present.

const LINE = 'I did not fail the task. I explored the entire solution space and the solution was not home.';
const USAGE = 'Usage: node main.ts [--shout] [--help]';

function renderLine(shout) {
  if (shout) {
    return LINE.toUpperCase();
  }

  return LINE;
}

function printUsage() {
  console.error(USAGE);
}

function parseArgs(argv) {
  const flags = new Set();
  let parseOptions = true;

  for (const arg of argv.slice(2)) {
    if (parseOptions && arg === '--') {
      parseOptions = false;
      continue;
    }

    if (parseOptions && arg.startsWith('--')) {
      flags.add(arg);
    }
  }

  return flags;
}

const parsedFlags = parseArgs(process.argv);

function hasFlag(flag) {
  return parsedFlags.has(flag);
}

function main() {
  if (hasFlag('--help')) {
    printUsage();
    process.exit(0);
  }

  console.log(renderLine(hasFlag('--shout')));
}

main();
