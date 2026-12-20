import { createReadStream, createWriteStream } from 'fs';
import { access } from 'fs/promises';
import { createInterface } from 'readline';

// Constants (equivalent to PHP defines)
const PRODUCT = 'pg2mysql';
const VERSION = '1.9';
const COPYRIGHT = 'Lightbox Technologies Inc. http://www.lightbox.ca';

// Configuration (default engine, can be overridden via command line)
const config = {
    engine: 'MyISAM',
};

// Function to format file sizes (equivalent to PHP formatsize)
function formatSize(bytes) {
    if (bytes < Math.pow(2, 14)) return `${bytes}B`;
    if (bytes < Math.pow(2, 20)) return `${(bytes / 1024).toFixed(1)}K`;
    if (bytes < Math.pow(2, 30)) return `${(bytes / 1024 / 1024).toFixed(1)}M`;
    return `${(bytes / 1024 / 1024 / 1024).toFixed(1)}G`;
}

// Function to get field name from a line (equivalent to PHP getfieldname)
function getFieldName(line) {
    // Check if field is enclosed in backticks
    const quotedMatch = line.match(/`([^`]+)`/);
    if (quotedMatch && quotedMatch[1]) return quotedMatch[1];

    // If not quoted, take the first word up to the first space
    const unquotedMatch = line.trim().match(/([^\s]+)/);
    if (unquotedMatch && unquotedMatch[1]) return unquotedMatch[1];

    return null;
}

// Function to convert a chunk of PostgreSQL SQL to MySQL SQL (equivalent to PHP pg2mysql)
function pg2mysql(input, header = true) {
    const lines = Array.isArray(input) ? input : input.split('\n');
    let output = '';

    // Add header if required
    if (header) {
        output += `# Converted with ${PRODUCT}-${VERSION}\n`;
        output += `# Converted on ${new Date().toISOString()}\n`;
        output += `# ${COPYRIGHT}\n\n`;
        output += 'SET SQL_MODE="NO_AUTO_VALUE_ON_ZERO";\n';
        output += 'SET time_zone="+00:00";\n\n';
    }

    let inCreateTable = false;
    let inInsert = false;
    let tblExtra = '';
    let heads = '';
    let values = [];
    let linenumber = 0;

    while (linenumber < lines.length) {
        let line = lines[linenumber];

        // Handle CREATE TABLE statements
        if (line.startsWith('CREATE TABLE')) {
            inCreateTable = true;
            line = line.replace(/"/g, '`');
            output += line + '\n';
            linenumber++;
            continue;
        }

        if (line.trim() === ');' && inCreateTable) {
            inCreateTable = false;
            output += tblExtra;
            output += `) ENGINE=${config.engine};\n\n`;
            tblExtra = '';
            linenumber++;
            continue;
        }

        if (inCreateTable) {
            line = line.replace(/"/g, '`');
            line = line.replace(/\binteger\b/, 'int(11)');
            line = line.replace(/\bint_unsigned\b/, 'int(11) UNSIGNED');
            line = line.replace(/\bsmallint_unsigned\b/, 'smallint UNSIGNED');
            line = line.replace(/\bbigint_unsigned\b/, 'bigint UNSIGNED');
            line = line.replace(/\bserial\b/, 'int(11) auto_increment');
            line = line.replace(/\bbytea\b/, 'BLOB');
            line = line.replace(/\bboolean\b/, 'bool');
            line = line.replace(/\bbool DEFAULT true\b/, 'bool DEFAULT 1');
            line = line.replace(/\bbool DEFAULT false\b/, 'bool DEFAULT 0');

            // Handle character varying
            const charVarMatch = line.match(/character varying\((\d+)\)/);
            if (charVarMatch) {
                const num = parseInt(charVarMatch[1], 10);
                line = line.replace(/character varying\(\d+\)/, num <= 255 ? `varchar(${num})` : 'text');
            }
            line = line.replace(/\bcharacter varying\b/, 'varchar(255)');

            // Handle character(n)
            const charMatch = line.match(/character\((\d+)\)/);
            if (charMatch) {
                const num = parseInt(charMatch[1], 10);
                line = line.replace(/character\(\d+\)/, num <= 255 ? `varchar(${num})` : 'text');
            }

            // Handle numeric defaults
            const numDefaultMatch = line.match(/DEFAULT \('(\d+)'::(int|smallint|bigint)/);
            if (numDefaultMatch) {
                const num = numDefaultMatch[1];
                line = line.replace(/ DEFAULT \('\d+'::(int|smallint|bigint)/, ` DEFAULT ${num} `);
            }
            const numParenMatch = line.match(/DEFAULT \((-?\d+)\)/);
            if (numParenMatch) {
                const num = numParenMatch[1];
                line = line.replace(/ DEFAULT \((-?\d+)\)/, ` DEFAULT ${num} `);
            }

            line = line.replace(/ DEFAULT nextval\(.*?\)/, ' auto_increment ');
            line = line.replace(/::[^,\n]*/, '');
            line = line.replace(/::.*$/, '\n');

            // Handle timestamps and time
            line = line.replace(/\btimestamp with time zone\b/, 'timestamp');
            line = line.replace(/\btimestamp without time zone\b/, 'timestamp');
            line = line.replace(/\btime with time zone\b/, 'time');
            line = line.replace(/\btime without time zone\b/, 'time');
            line = line.replace(/\btimestamp DEFAULT now\(\)/, 'timestamp DEFAULT CURRENT_TIMESTAMP');

            // Add PRIMARY KEY for auto_increment fields
            if (line.includes('auto_increment')) {
                const field = getFieldName(line);
                tblExtra += `, PRIMARY KEY(\`${field}\`)\n`;
            }

            // Handle special field names
            const specialFields = ['repeat', 'status', 'type', 'call'];
            const field = getFieldName(line);
            if (field && specialFields.includes(field)) {
                line = line.replace(`${field} `, `\`${field}\` `);
            }

            // Convert text DEFAULT to varchar(255) DEFAULT
            if (line.includes('text DEFAULT')) {
                line = line.replace(/\btext DEFAULT\b/, 'varchar(255) DEFAULT');
            }

            // Skip CONSTRAINT lines
            if (line.includes(' CONSTRAINT ')) {
                line = '';
                const lastChar = output.slice(-2, -1);
                if (lastChar === ',') {
                    output = output.slice(0, -2) + '\n';
                }
            }

            output += line + '\n';
        }

        // Handle INSERT INTO statements
        if (line.startsWith('INSERT INTO')) {
            if (line.trim().endsWith(');')) {
                let [before, after] = line.split('VALUES');
                before = before.replace(/"/g, '`');
                after = after.replace(/\(E'/, "('");
                after = after.replace(/, E'/, ", '");
                output += `${before}VALUES${after}\n`;
                linenumber++;
                continue;
            } else {
                let [before, after] = line.split('VALUES');
                before = before.replace(/"/g, '`');
                after = after.replace(/\(E'/, "('");
                after = after.replace(/, E'/, ", '");
                output += `${before}VALUES${after}`;

                let inquotes = (after.split("'").length - 1) % 2 !== 0;
                do {
                    linenumber++;
                    line = lines[linenumber];
                    line = line.replace(/', E'/, "', '");
                    output += line;

                    const quoteCount = (line.match(/'/g) || []).length;
                    if (quoteCount % 2 !== 0) {
                        inquotes = !inquotes;
                    }
                } while (linenumber < lines.length && (!line.trim().endsWith(');') || inquotes));
                output += '\n';
            }
        }

        // Handle ALTER TABLE ONLY for PRIMARY KEY
        if (line.startsWith('ALTER TABLE ONLY')) {
            line = line.replace(/\bONLY\b/, '').replace(/"/g, '`');
            const pkey = line;
            linenumber++;
            line = lines[linenumber];

            if (line.includes(' PRIMARY KEY ') && line.trim().endsWith(');')) {
                output += `${pkey}\n${line}\n`;
            }
        }

        // Handle CREATE INDEX
        if (line.startsWith('CREATE INDEX')) {
            const match = line.match(/CREATE INDEX "?([a-zA-Z0-9_]*)"? ON "?([a-zA-Z0-9_]*)"? USING btree \((.*)\);/);
            if (match) {
                const [, indexname, tablename, columns] = match;
                output += `ALTER TABLE \`${tablename}\` ADD INDEX ( ${columns} );\n`;
            }
        }

        // Handle DROP DATABASE
        if (line.startsWith('DROP DATABASE')) {
            output += line + '\n';
        }

        // Handle CREATE DATABASE
        if (line.startsWith('CREATE DATABASE')) {
            const match = line.match(/CREATE DATABASE ([a-zA-Z0-9_]*) .* ENCODING = '(.*)'/);
            if (match) {
                const [, dbname, encoding] = match;
                output += `CREATE DATABASE \`${dbname}\` DEFAULT CHARACTER SET ${encoding};\n\n`;
            }
        }

        // Handle \connect
        if (line.startsWith('\\connect')) {
            const match = line.match(/\\connect ([a-zA-Z0-9_]*)/);
            if (match) {
                const [, dbname] = match;
                output += `USE \`${dbname}\`;\n\n`;
            }
        }

        // Handle COPY statements
        if (line.startsWith('COPY ')) {
            const match = line.match(/COPY (.*) FROM stdin/);
            heads = match[1].replace(/"/g, '`');
            values = [];
            inInsert = true;
        } else if (inInsert) {
            if (line.trim() === '\\.') {
                inInsert = false;
                if (values.length > 0) {
                    output += `INSERT INTO ${heads} VALUES\n${values.join(',\n')});\n\n`;
                }
            } else {
                const vals = line.split('\t');
                const formattedVals = vals.map(val => {
                    if (val.trim() === '\\N') return 'NULL';
                    return `'${val.trim().replace(/'/g, "\\'")}'`;
                });
                values.push(`(${formattedVals.join(',')})`);
                if (values.length >= 1000) {
                    output += `INSERT INTO ${heads} VALUES\n${values.join(',\n')});\n`;
                    values = [];
                }
            }
        }

        linenumber++;
    }

    return output;
}

// Main function to process large files (equivalent to PHP pg2mysql_large)
async function pg2mysqlLarge(inFilename, outFilename) {
    // Check if input file exists
    try {
        await access(inFilename);
    } catch (err) {
        throw new Error(`Input file ${inFilename} does not exist.`);
    }

    const fileSize = (await import('fs')).statSync(inFilename).size;
    console.log(`Filesize: ${formatSize(fileSize)}`);

    const inputStream = createReadStream(inFilename, { encoding: 'utf8' });
    const outputStream = createWriteStream(outFilename, { encoding: 'utf8' });

    const rl = createInterface({
        input: inputStream,
        crlfDelay: Infinity,
    });

    let pgsqlChunk = [];
    let chunkCount = 1;
    let lineNum = 0;
    let inQuotes = false;
    let first = true;

    for await (const line of rl) {
        lineNum++;
        pgsqlChunk.push(line);

        // Count single quotes to track if we're inside a quoted string
        const quoteCount = (line.match(/'/g) || []).length;
        if (quoteCount % 2 !== 0) {
            inQuotes = !inQuotes;
        }

        // Progress reporting
        if (lineNum % 10000 === 0) {
            const currentPos = inputStream.bytesRead;
            const percent = Math.round((currentPos / fileSize) * 100);
            const position = formatSize(currentPos);
            const memUsage = Math.round(process.memoryUsage().heapTotal / 1024 / 1024);
            process.stdout.write(
                `Reading    progress: ${percent.toString().padStart(3)}%   position: ${position.padEnd(7)}   line: ${lineNum.toString().padStart(9)}   sql chunk: ${chunkCount.toString().padStart(9)}  mem usage: ${memUsage.toString().padStart(4)}M\r`
            );
        }

        // Check for end of a SQL statement ();\n) and not inside quotes
        if (line.length > 3 && line.endsWith(');\n') && !inQuotes) {
            chunkCount++;
            if (lineNum % 10000 === 0) {
                const currentPos = inputStream.bytesRead;
                const percent = Math.round((currentPos / fileSize) * 100);
                const position = formatSize(currentPos);
                const memUsage = Math.round(process.memoryUsage().heapTotal / 1024 / 1024);
                process.stdout.write(
                    `Processing progress: ${percent.toString().padStart(3)}%   position: ${position.padEnd(7)}   line: ${lineNum.toString().padStart(9)}   sql chunk: ${chunkCount.toString().padStart(9)}  mem usage: ${memUsage.toString().padStart(4)}M\r`
                );
            }

            const mysqlChunk = pg2mysql(pgsqlChunk, first);
            outputStream.write(mysqlChunk);
            first = false;
            pgsqlChunk = [];
        }
    }

    // Handle any remaining chunk
    if (pgsqlChunk.length > 0) {
        const mysqlChunk = pg2mysql(pgsqlChunk, first);
        outputStream.write(mysqlChunk);
    }

    console.log(`\n\nCompleted! ${lineNum.toString().padStart(9)} lines   ${chunkCount.toString().padStart(9)} sql chunks\n`);
    outputStream.end();
}

// Command-line execution
async function main() {
    const args = process.argv.slice(2);
    if (args.length < 2) {
        console.error('Usage: node migrate.mjs <input_file> <output_file> [engine]');
        process.exit(1);
    }

    const inFilename = args[0];
    const outFilename = args[1];
    if (args[2]) {
        config.engine = args[2];
    }

    try {
        await pg2mysqlLarge(inFilename, outFilename);
    } catch (err) {
        console.error(`Error: ${err.message}`);
        process.exit(1);
    }
}

main();