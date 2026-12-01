const fs = require('fs');
const path = require('path');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
// A tiny robot vacuum claims to clean up emotional baggage, too.
fs.writeFileSync(path.join(outDir, 'entry.txt'), "5'2, self-cleaning, loves long walks in circles. Will suck up your crumbs and your emotional baggage. No stairs, no drama.\n", 'utf8');
