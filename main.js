// Deobfuscated version of main.js
// Original was packed with javascript-obfuscator (string-array + index-shift technique).
// This file is logically identical but with all string references inlined and
// variable names renamed where they have a clear semantic meaning.

(async () => {
    require('./config');

    const { loadBaileys } = require('./baileys-loader.mjs');
    const baileys = await loadBaileys();
    const {
        useMultiFileAuthState,
        DisconnectReason,
        generateForwardMessageContent,
        prepareWAMessageMedia,
        generateWAMessageFromContent,
        generateMessageID,
        downloadContentFromMessage,
        makeCacheableSignalKeyStore,
        makeInMemoryStore,
        jidDecode,
        fetchLatestBaileysVersion,
        proto,
        Browsers,
    } = baileys;

    const pino       = require('pino');
    const ws         = require('ws');
    const path       = require('path');
    const fs         = require('fs');
    const yargs      = require('yargs/yargs');
    const cp         = require('child_process');
    const _          = require('lodash');
    const syntaxerror = require('syntax-error');
    // (note: original had a duplicate `pino` require here — preserved as harmless no-op)
    const _pinoDup   = require('pino');
    const os         = require('os');
    const fetch      = require('node-fetch');
    const chalk      = require('chalk');

    let simple = require('./lib/simple');

    let lowdbModule;
    try {
        lowdbModule = require('lowdb');
    } catch (_e) {
        lowdbModule = require('./lib/lowdb');
    }
    const { Low: Low, JSONFile: JSONFile } = lowdbModule;

    const mongoDB  = require('./lib/mongoDB');
    const readline = require('readline');

    const usePairingCode = process.argv.includes('--code') || process.argv.includes('--pairing');
    const useMobile      = process.argv.includes('--mobile');

    const rl       = readline.createInterface({ input: process.stdin, output: process.stdout });
    const question = (text) => new Promise((resolve) => rl.question(text, resolve));

    // global API helper – builds a URL with optional query params + api-key
    global.API = (name, path = '/', query = {}, apikeyqueryname) =>
        (name in global.APIs ? global.APIs[name] : name) +
        path +
        (query || apikeyqueryname
            ? '?' + new URLSearchParams(Object.entries({
                ...query,
                ...(apikeyqueryname
                    ? { [apikeyqueryname]: global.APIKeys[name in global.APIs ? global.APIs[name] : name] }
                    : {})
            }))
            : '');

    global.timestamp = { start: new Date() };
    const PORT = process.env.PORT || 3000;

    global.opts = new Object(yargs(process.argv.slice(2)).exitProcess(false).parse());

    global.prefix = new RegExp(
        '^[' +
        (opts.prefix || global.prefix || '‎xzXZ/i!#$%+£¢€¥^°=¶∆×÷π√✓©️®️:;?&.\\-')
            .replace(/[|\\{}()[\]^$+*?.\-\^]/g, '\\$&') +
        ']'
    );

    // database adapter selection
    global.db = new Low(
        /https?:\/\//.test(opts.db || '')
            ? new cloudDBAdapter(opts.db)
            : /mongodb/.test(opts.db)
                ? new mongoDB(opts.db)
                : new JSONFile((opts._[0] ? opts._[0] + '_' : '') + 'database.json')
    );
    global.DATABASE = global.db;

    global.loadDatabase = async function loadDatabase() {
        // wait if already loading
        if (global.db.READ) {
            return new Promise((resolve) =>
                setInterval(function () {
                    if (!global.db.READ) {
                        clearInterval(this);
                        resolve(global.db.data == null ? global.loadDatabase() : global.db.data);
                    }
                }, 1 * 1000)
            );
        }
        if (global.db.data !== null) return;
        global.db.READ = true;
        await global.db.read();
        global.db.READ = false;
        global.db.data = {
            users: {},
            chats: {},
            stats: {},
            msgs: {},
            sticker: {},
            ...(global.db.data || {})
        };
        global.db.chain = _.chain(global.db.data);
    };
    loadDatabase();

    // auth state directory
    const authFolder = '' + (opts._[0] || 'sessions');
    global.isInit = !fs.existsSync(authFolder);

    const { state: authState, saveState, saveCreds } = await useMultiFileAuthState(authFolder);
    const { version, isLatest } = await fetchLatestBaileysVersion();

    console.log(chalk.magenta('-- using WA v' + version.join('.') + ', isLatest: ' + isLatest + ' --'));

    // socket configuration
    const connectionOptions = {
        printQRInTerminal: !usePairingCode,
        syncFullHistory: true,
        markOnlineOnConnect: true,
        connectTimeoutMs: 60000,
        defaultQueryTimeoutMs: 0,
        keepAliveIntervalMs: 10000,
        generateHighQualityLinkPreview: true,
        // wrap interactive messages in a viewOnceMessage so deviceListMetadata travels with them
        patchMessageBeforeSending: (message) => {
            const requiresContext = !!(
                message.buttonsMessage ||
                message.templateMessage ||
                message.listMessage
            );
            if (requiresContext) {
                message = {
                    viewOnceMessage: {
                        message: {
                            messageContextInfo: {
                                deviceListMetadataVersion: 2,
                                deviceListMetadata: {}
                            },
                            ...message
                        }
                    }
                };
            }
            return message;
        },
        auth: authState,
        browser: ['Ubuntu', 'Chrome', '20.0.04'],
        logger: pino({ level: 'silent' }),
        version: (await (await fetch(
            'https://raw.githubusercontent.com/WhiskeySockets/Baileys/master/src/Defaults/baileys-version.json'
        )).json()).version
    };

    global.conn = simple.makeWASocket(connectionOptions);

    // periodic db save + tmp cleanup
    if (!opts.test) {
        if (global.db) {
            setInterval(async () => {
                if (global.db.data) await global.db.write();
                if (!opts.tmp && (global.support || {}).find) {
                    tmp = [os.tmpdir(), 'tmp'];
                    tmp.forEach((dir) =>
                        cp.spawn('find', [dir, '-amin', '3', '-type', 'f', '-delete'])
                    );
                }
            }, 30 * 1000);
        }
    }

    // connection-update handler
    async function connectionUpdate(update) {
        const { connection, lastDisconnect } = update;
        global.timestamp.connect = new Date();

        if (
            lastDisconnect &&
            lastDisconnect.error &&
            lastDisconnect.error.output &&
            lastDisconnect.error.output.statusCode !== DisconnectReason.loggedOut &&
            conn.ws.readyState !== ws.CONNECTING
        ) {
            console.log(global.reloadHandler(true));
        }

        if (global.db.data == null) await loadDatabase();
    }

    // hard-fail if creds.json exists but is unregistered (only when pairing/mobile flow requested)
    if (
        (usePairingCode || useMobile) &&
        fs.existsSync('./sessions/creds.json') &&
        !conn.authState.creds.registered
    ) {
        console.log(chalk.yellow('-- WARNING: creds.json is broken, please delete it first --'));
        process.exit(0);
    }

    // pairing-code login
    if (usePairingCode && !conn.authState.creds.registered) {
        if (useMobile) throw new Error('Cannot use pairing code with mobile api');
        let phone = '';
        do {
            phone = await question(chalk.bgGreen('ENTER A VALID NUMBER START WITH REGION CODE. Example : 62xxx:\n'));
            if (!/^\d+$/.test(phone) || phone.length < 10) {
                console.log(chalk.red('Invalid phone number. Please enter a valid number.'));
            }
        } while (!/^\d+$/.test(phone) || phone.length < 10);

        rl.close();
        phone = phone.replace(/\D/g, '');
        console.log(chalk.bgWhite(chalk.blue('-- Please wait, generating code... --')));
        setTimeout(async () => {
            let code = await conn.requestPairingCode(phone);
            code = code?.match(/.{1,4}/g)?.join('-') || code;
            console.log(
                chalk.black(chalk.bgGreen('Your Pairing Code : ')),
                chalk.black(chalk.white(code))
            );
        }, 3000);
    }

    process.on('uncaughtException', console.error);

    // require-fresh helper – wipes require.cache and re-requires until module is non-empty
    const requireFresh = (modulePath) => {
        modulePath = require.resolve(modulePath);
        let mod;
        let tries = 0;
        do {
            if (modulePath in require.cache) delete require.cache[modulePath];
            mod = require(modulePath);
            tries++;
        } while (
            (!mod || (Array.isArray(mod) || mod instanceof String)
                ? !((mod || []).length)
                : (typeof mod === 'object' && !Buffer.isBuffer(mod))
                    ? !Object.keys(mod || {}).length
                    : true) &&
            tries <= 10
        );
        return mod;
    };

    let isFirstLoad = true;

    // (re)wires every event listener on conn from a freshly-required handler.js
    global.reloadHandler = function (restartSocket) {
        let handlerModule = requireFresh('./handler');

        if (restartSocket) {
            try { global.conn.ws.close(); } catch {}
            global.conn = { ...global.conn, ...simple.makeWASocket(connectionOptions) };
        }

        // detach previous listeners (only after the first load)
        if (!isFirstLoad) {
            conn.ev.off('messages.upsert', conn.handler);
            conn.ev.off('group-participants.update', conn.participantsUpdate);
            conn.ev.off('message.delete', conn.onDelete);
            conn.ev.off('connection.update', conn.connectionUpdate);
            conn.ev.off('creds.update', conn.credsUpdate);
        }

        // group event copy
        conn.welcome = 'Selamat datang @user di group @subject utamakan baca desk ya \n@desc';
        conn.bye     = 'Selamat tinggal @user 👋';
        conn.promote = '@user sekarang admin!';
        conn.demote  = '@user sekarang bukan admin!';

        // bind handlers
        conn.handler              = handlerModule.handler.bind(conn);
        conn.participantsUpdate   = handlerModule.participantsUpdate.bind(conn);
        conn.onDelete             = handlerModule.delete.bind(conn);
        conn.connectionUpdate     = connectionUpdate.bind(conn);
        conn.credsUpdate          = saveCreds.bind(conn);

        conn.ev.on('messages.upsert', conn.handler);
        conn.ev.on('group-participants.update', conn.participantsUpdate);
        conn.ev.on('message.delete', conn.onDelete);
        conn.ev.on('connection.update', conn.connectionUpdate);
        conn.ev.on('creds.update', conn.credsUpdate);

        isFirstLoad = false;
        return true;
    };

    // plugin loader -----------------------------------------------------------
    const pluginsDir = path.join(__dirname, 'plugins');
    const isJsFile   = (name) => /\.js$/.test(name);

    // Recursively walk pluginsDir and return relative posix-style paths to all .js files.
    const walkPlugins = (dir, prefix = '') => {
        const out = [];
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const rel = prefix ? prefix + '/' + entry.name : entry.name;
            if (entry.isDirectory()) {
                out.push(...walkPlugins(path.join(dir, entry.name), rel));
            } else if (entry.isFile() && isJsFile(entry.name)) {
                out.push(rel);
            }
        }
        return out;
    };

    global.plugins = {};
    for (const file of walkPlugins(pluginsDir)) {
        try {
            global.plugins[file] = require(path.join(pluginsDir, file));
        } catch (e) {
            conn.logger.error(e);
            delete global.plugins[file];
        }
    }
    console.log(Object.keys(global.plugins));

    // hot-reload plugin on disk change. fs.watch with {recursive:true} reports
    // `filename` as a path relative to pluginsDir (e.g. "downloader/tiktok.js").
    global.reload = (_event, file) => {
        if (!file || !isJsFile(file)) return;
        const relFile  = file.split(path.sep).join('/');
        const fullPath = path.join(pluginsDir, relFile);

        if (fullPath in require.cache) {
            delete require.cache[fullPath];
            if (fs.existsSync(fullPath)) {
                conn.logger.info("re - require plugin '" + relFile + "'");
            } else {
                conn.logger.warn("deleted plugin '" + relFile + "'");
                return delete global.plugins[relFile];
            }
        } else {
            if (!fs.existsSync(fullPath)) return;
            conn.logger.info("requiring new plugin '" + relFile + "'");
        }

        const err = syntaxerror(fs.readFileSync(fullPath), relFile);
        if (err) {
            conn.logger.error("syntax error while loading '" + relFile + "'\n" + err);
        } else {
            try {
                global.plugins[relFile] = require(fullPath);
            } catch (e) {
                conn.logger.error(e);
            } finally {
                global.plugins = Object.fromEntries(
                    Object.entries(global.plugins).sort(([a], [b]) => a.localeCompare(b))
                );
            }
        }
    };
    Object.freeze(global.reload);
    fs.watch(pluginsDir, { recursive: true }, global.reload);

    global.reloadHandler();

    // quick environment check – verifies that helper binaries are installed
    async function quickTest() {
        const probes = await Promise.all(
            [
                cp.spawn('ffmpeg'),
                cp.spawn('ffprobe'),
                cp.spawn('ffmpeg', [
                    '-hide_banner',
                    '-loglevel', 'error',
                    '-filter_complex', 'color',
                    '-frames:v', '1',
                    '-f', 'webp',
                    '-'
                ]),
                cp.spawn('convert'),
                cp.spawn('magick'),
                cp.spawn('gm'),
                cp.spawn('find', ['--version'])
            ].map((proc) =>
                Promise.race([
                    new Promise((resolve) => {
                        proc.on('close', (code) => resolve(code !== 127));
                    }),
                    new Promise((resolve) => {
                        proc.on('error', () => resolve(false));
                    })
                ])
            )
        );

        const [ffmpeg, ffprobe, ffmpegWebp, convert, magick, gm, find] = probes;
        console.log(probes);

        const support = (global.support = { ffmpeg, ffprobe, ffmpegWebp, convert, magick, gm, find });
        Object.freeze(global.support);

        if (!support.ffmpeg) {
            conn.logger.warn('Please install ffmpeg for sending videos (pkg install ffmpeg)');
        }
        if (support.ffmpeg && !support.ffmpegWebp) {
            conn.logger.warn(
                'Stickers may not animated without libwebp on ffmpeg (--enable-ibwebp while compiling ffmpeg)'
            );
        }
        if (!support.convert && !support.magick && !support.gm) {
            conn.logger.warn(
                'Stickers may not work without imagemagick if libwebp on ffmpeg doesnt isntalled (pkg install imagemagick)'
            );
        }
    }

    quickTest()
        .then(() => conn.logger.info('Quick Test Done'))
        .catch('done');
})();
