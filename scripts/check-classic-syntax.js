import { globSync, readFileSync } from 'node:fs';
import { parse, tokTypes } from 'acorn';

for (const file of globSync('*.js', { exclude: ['pako_deflate.min.js'] })) {
  const source = readFileSync(file, 'utf8');

  try {
    parse(source, {
      ecmaVersion: 2022,
      sourceType: 'script',
      locations: true,
      onToken(token) {
        if (token.type === tokTypes.num && /^0\d/u.test(source.slice(token.start, token.end))) {
          const { line, column } = token.loc.start;
          throw new SyntaxError(`Legacy octal literals are not allowed (${line}:${column + 1})`);
        }
      },
    });
  } catch (error) {
    console.error(`${file}: ${error.message}`);
    process.exitCode = 1;
  }
}
