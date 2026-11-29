/* NeverRender Labs // THE ROOM (Ne-10) - Two-Part Electrified Neon Puddle -> Neon Ring HUD Engine (v5.1) */
(() => {
    'use strict';

    const macroEnv = document.getElementById('macro-env');
    const studioShell = document.getElementById('neon-room-shell');
    const roomStage = document.getElementById('room-stage');
    if (!macroEnv || !studioShell || !roomStage) return;

    /* Respect ?hud=1 (returning from subpages straight into the Neon Ring Studio Terminal) */
    if (window.location.search.includes('hud=1')) {
        macroEnv.classList.remove('neon-room-mode');
    }

    const plateCanvas = document.getElementById('plate-canvas');
    const plateCtx = plateCanvas.getContext('2d');
    const fxCanvas = document.getElementById('fx-canvas');
    const ctx = fxCanvas.getContext('2d');
    const orbLayer = document.getElementById('orb-layer');
    const chamberInterior = document.getElementById('chamber-interior');
    const stateText = document.getElementById('state-text');
    const physicsReadout = document.getElementById('physics-readout');
    const dormantSubCopy = document.getElementById('dormant-sub-copy');

    const deckKicker = document.getElementById('deck-kicker');
    const deckHeading = document.getElementById('deck-heading');
    const deckSummary = document.getElementById('deck-summary');
    const deckMetrics = document.getElementById('deck-metrics');
    const deckList = document.getElementById('deck-list');
    const deckActions = document.getElementById('deck-actions');
    const releaseStasisBtn = document.getElementById('release-stasis-btn');

    const btnChamberView = document.getElementById('btn-chamber-view');
    const btnDrip = document.getElementById('btn-drip');
    const btnStasis = document.getElementById('btn-stasis');
    const btnClean = document.getElementById('btn-clean');
    const puddleTouchBtn = document.getElementById('puddle-touch-btn');
    const enterTerminalBtns = Array.from(document.querySelectorAll('[data-enter-terminal]'));
    const returnToRoomBtn = document.getElementById('return-to-room');

    let chamberMode = 'puddle'; /* 'puddle' (Welcome Mat) | 'columns' (27.1 K Borosilicate Columns) */
    let isBreaching = false;
    let rafId = null;

    function stopLoop() {
        if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

    function startLoop() {
        if (rafId !== null || document.hidden || !macroEnv.classList.contains('neon-room-mode')) return;
        lastMs = performance.now();
        rafId = requestAnimationFrame(renderFrame);
    }

    function enterTerminalImmediate() {
        isBreaching = false;
        studioShell.classList.remove('is-breaching');
        macroEnv.classList.remove('neon-room-mode');
        stopLoop();
        window.scrollTo({ top: 0, behavior: 'instant' });
    }

    function breachFromPuddle(originX, originY) {
        if (isBreaching || !macroEnv.classList.contains('neon-room-mode')) return;
        isBreaching = true;
        if (activeWing) clearSelection();

        const cx = typeof originX === 'number' ? originX : puddleUtoX(PUDDLE_GEO.centerU);
        const cy = typeof originY === 'number' ? originY : puddleVtoY(PUDDLE_GEO.centerV);
        triggerPuddleSurge(cx, cy, '#FF6B2B', 1.45);
        triggerPuddleSurge(cx, cy, '#2CE5F6', 1.15);

        if (stateText) stateText.textContent = 'HV DISCHARGE BREACH // ENTERING NEON RING HUD';
        studioShell.classList.add('is-breaching');

        window.setTimeout(() => {
            enterTerminalImmediate();
        }, 460);
    }

    function returnToRoom() {
        isBreaching = false;
        studioShell.classList.remove('is-breaching');
        const vp = document.getElementById('main-viewport');
        if (vp) vp.style.transform = '';
        macroEnv.classList.add('neon-room-mode');
        updateLayout();
        startLoop();
    }

    enterTerminalBtns.forEach((btn) => btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (chamberMode === 'puddle') breachFromPuddle();
        else enterTerminalImmediate();
    }));

    if (puddleTouchBtn) {
        puddleTouchBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (chamberMode === 'puddle') breachFromPuddle();
            else enterTerminalImmediate();
        });
    }

    if (returnToRoomBtn) {
        returnToRoomBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            returnToRoom();
        });
    }

    /* =========================================================================
       1. ATOMIC-SPECTRUM STUDIO WING ROSTER (6 CARVED WU WEI STONEWARE ORBS)
       ========================================================================= */
    const WINGS = [
        {
            id: 'area-33',
            side: 'left',
            slot: 0,
            code: 'A-33',
            title: 'Area 33',
            sub: 'As-33 // Proving Range',
            accent: '#FF5522',
            secondary: '#38E8FF',
            kicker: 'As-33 (449 NM + HAZARD) // RINDERSIN, NEVADA // PARENT TEST RANGE',
            heading: 'Area 33: Rindersin, NV & Proving Grounds',
            summary: 'Desolate desert proving range where bleeding-edge cinema & audio tech gets proved. Houses Area 33 Proving Grounds (Ep. 01-05, where RenderSins almost become RinderWins) plus nested RenderSins *ding!*.',
            metrics: [
                { label: 'ATOMIC #', val: 'As-33' },
                { label: 'EPISODES', val: '05 PLAYABLE' },
                { label: 'LATEST DROP', val: 'LYRA LIE TO ME' }
            ],
            bullets: [
                'Episode 05: Lyra, Lie To Me (8 A/B audio snippets, DEE 35 ms caliper, spectrogram steering & 2 free STFT .py scripts).',
                'Episodes 01 - 04: Granny Theft Jax Stargate breach, 14s 360 eggbeater, Draft Parade & Bassakwards Jaxwards.',
                'Nested RenderSins *ding!* Hall of Shame with zero-KB Web Audio bell counter.'
            ],
            primaryHref: 'area-33/',
            primaryLabel: 'ENTER AREA 33',
            secondaryHref: 'area-33/proving-grounds/',
            secondaryLabel: 'PROVING GROUNDS'
        },
        {
            id: 'club-19',
            side: 'left',
            slot: 1,
            code: 'K-19',
            title: 'Keystone Labs',
            sub: 'K-19 // IYKYK: Club 19',
            accent: '#B97CFF',
            secondary: '#00FF88',
            kicker: 'K-19 (404.4 NM POTASSIUM VIOLET) // KEYSTONE LABS // IYKYK: CLUB 19',
            heading: 'Keystone Labs (K-19): Club 19 & RinderWins',
            summary: 'Brass lab plaque out front, velvet-rope Club 19 screening hall inside: home to full completed edits and music videos, plus our nested Club 19 "RinderWins" vault for singular zero-sin first-pass shots.',
            metrics: [
                { label: 'ATOMIC #', val: 'K-19 (404 NM)' },
                { label: 'INSIDE HALL', val: 'CLUB 19 EDITS' },
                { label: 'CHILD VAULT', val: 'RINDERWINS' }
            ],
            bullets: [
                'Headliner: "We Are What You See" official 9:16 vertical music video with 7 interactive chapter jump cues.',
                'Full Finished Cuts: "Attention Is Servitude" (1080p24) & "From NeverRender; With Sludge, Jackson." (LIGNITE).',
                'Child Vault Club 19 "RinderWins": Entry #01 ("7 Seconds to Heavom") 180-deg pass-through + 3 free prompts.'
            ],
            primaryHref: 'club-19/',
            primaryLabel: 'ENTER KEYSTONE LABS (K-19)',
            secondaryHref: 'club-19/rinderwins/',
            secondaryLabel: 'RINDERWINS VAULT'
        },
        {
            id: 'the-fold',
            side: 'left',
            slot: 2,
            code: 'TF-14',
            title: 'The Fold',
            sub: 'Si-14 // Research',
            accent: '#38BDF8',
            secondary: '#C88A3B',
            kicker: 'Si-14 (413.1 NM SILICON) // TASK FORCE 14 // THE MANIFOLD',
            heading: 'The Fold (TF-14): Benchmarks, Patches & Community',
            summary: 'Precision engineering manifold where builders gather around verified receipts: Gemini 4 Neon Extra physics benchmarks, open-source Python DSP scripts, whitepapers, and community boards.',
            metrics: [
                { label: 'ATOMIC #', val: 'Si-14 (413 NM)' },
                { label: 'STRESS TESTS', val: 'PARTS 1 & 2' },
                { label: 'OPEN CODE', val: 'FREE .PY VAULT' }
            ],
            bullets: [
                'Gemini 4 Neon Extra Benchmarks (Parts 1 & 2): 5m 54s Red Trilemma, 1052N Anamorphic, ACES 1.3 & 6800U VCN Bus proofs.',
                'Open-Source Patchbay: stft_forensic_stem_repair.py, master_4stem_vocal_pocket.py & Daily Drive Sweep template.',
                '5-Part Master Research Compendium, SRE Tech Logs & TF-14 open-source community boards.'
            ],
            primaryHref: 'the-fold/',
            primaryLabel: 'ENTER THE FOLD',
            secondaryHref: 'neon-physics-benchmark-pt2.html',
            secondaryLabel: 'PHYSICS PART 2'
        },
        {
            id: 'in-the-works',
            side: 'right',
            slot: 0,
            code: 'ITW',
            title: 'In The Works',
            sub: 'Ne-10 // Devblog',
            accent: '#FF6B2B',
            secondary: '#FFE6CC',
            kicker: 'Ne-10 (640.2 NM NEON) // LIVE PRODUCTION DEVBLOG',
            heading: 'In The Works: Outpost Cruise Night Open-Hood Log',
            summary: 'Hood popped open across Entries #01 through #07: debut 9:16 vertical music video premiere, dual-deck optical parallax teardowns, 6-panel Super Dross CAD lock, 23 graded plates, and 4 studio masters.',
            metrics: [
                { label: 'PREMIERE', val: '1080x1920 24P' },
                { label: 'LOUDNESS', val: '-14.4 LUFS' },
                { label: 'GRADED VAULT', val: '23 PLATES' }
            ],
            bullets: [
                'Entry #07: Streaming debut 9:16 music video "We Are What You See" with 7 verified jump cues.',
                'Entry #06: Synced dual-deck RenderSin vs. RenderWin + 5-plate 4x5 Aurora vault.',
                'Interactive 4-track lossless-sourced studio audio console.'
            ],
            primaryHref: 'in-the-works.html',
            primaryLabel: 'OPEN DEVBLOG',
            secondaryHref: 'in-the-works.html#wawys-music-video',
            secondaryLabel: 'WATCH WAWYS'
        },
        {
            id: 'characters',
            side: 'right',
            slot: 1,
            code: 'CAST',
            title: 'Anthropolis',
            sub: 'Cast & Stills',
            accent: '#00FF88',
            secondary: '#7CFFD0',
            kicker: 'ANTHROPOLIS ROSTER // CHARACTERS & 16-BIT COLOR SCIENCE',
            heading: 'Character Dossiers & C2PA Graded Still Edits',
            summary: 'Identity-locked subject dossiers for Jax (Unit 0), Jackson Beat, Blue Team Beau, and DJ Churn alongside high-contrast anamorphic plates graded through our 60/30/10 LUT pipeline.',
            metrics: [
                { label: 'PIPELINE', val: '60 / 30 / 10' },
                { label: 'PROVENANCE', val: 'C2PA SIGNED' },
                { label: 'BLACK CRUSH', val: '12% LUMA FLOOR' }
            ],
            bullets: [
                'Subject & Character Archives: orthographic turnarounds and AOT visual prompt schemas.',
                'Still Edits Vault: custom XMP color science, Frank Moth obsidian grading, and tactile film grain.',
                'Direct canon links into Outpost Cruise Night, LIGNITE, and And From The Cup.'
            ],
            primaryHref: 'characters.html',
            primaryLabel: 'CHARACTER ROSTER',
            secondaryHref: 'still-edits.html',
            secondaryLabel: 'STILL EDITS'
        },
        {
            id: 'front-desk',
            side: 'right',
            slot: 2,
            code: '24/7',
            title: 'Front Desk',
            sub: 'AI Concierge',
            accent: '#2CE5F6',
            secondary: '#B2F7FF',
            kicker: 'AUTONOMOUS RECEPTION // ZERO AGENCY LAG',
            heading: '24/7 Sovereign AI Front Desk, Card & Resume',
            summary: 'Dual-layer studio reception handling off-hours client inquiries, luxury e-commerce architecture, and technical dossier routing with 100% client data sovereignty.',
            metrics: [
                { label: 'UPTIME', val: '24/7 LIVE' },
                { label: 'DATA POLICY', val: '100% OWNED' },
                { label: 'COMPUTE', val: 'RYZEN 6800U' }
            ],
            bullets: [
                'Direct architect execution: color science, WooCommerce REST, Omnisend CRM, and generative cinema.',
                'Digital Executive Card (.VCF) and print-ready Systems Architect Resume.',
                'Live NotebookLM Studio Concierge backed by Streamable-HTTP MCP automation.'
            ],
            primaryHref: 'front-desk.html',
            primaryLabel: 'OPEN FRONT DESK',
            secondaryHref: 'card/index.html',
            secondaryLabel: 'DIGITAL CARD'
        }
    ];

    /* =========================================================================
       2. PROCEDURAL CARVED STONEWARE ORB TEXTURE RENDERER
       ========================================================================= */
    function hexToRgb(hex) {
        const c = (hex || '#FF6B2B').replace('#', '');
        return {
            r: parseInt(c.slice(0, 2), 16) || 255,
            g: parseInt(c.slice(2, 4), 16) || 107,
            b: parseInt(c.slice(4, 6), 16) || 43
        };
    }

    function paintCarvedStonewareOrb(canvasEl, accentHex, secHex, variantIdx) {
        const size = 200;
        canvasEl.width = size;
        canvasEl.height = size;
        const c = canvasEl.getContext('2d');
        const half = size / 2;
        const radius = size * 0.48;
        const rgb = hexToRgb(accentHex);

        c.save();
        c.beginPath();
        c.arc(half, half, radius, 0, Math.PI * 2);
        c.clip();

        const baseGrad = c.createRadialGradient(half * 0.68, half * 0.56, size * 0.04, half, half, radius * 1.05);
        baseGrad.addColorStop(0.0, '#8A7E70');
        baseGrad.addColorStop(0.32, '#5F574D');
        baseGrad.addColorStop(0.68, '#302C28');
        baseGrad.addColorStop(0.92, '#161514');
        baseGrad.addColorStop(1.0, '#09090A');
        c.fillStyle = baseGrad;
        c.fillRect(0, 0, size, size);

        let seed = 1337 + variantIdx * 97;
        const rand = () => {
            seed = (seed * 16807) % 2147483647;
            return (seed - 1) / 2147483646;
        };
        for (let i = 0; i < 1400; i++) {
            const gx = rand() * size;
            const gy = rand() * size;
            c.fillStyle = rand() > 0.5 ? 'rgba(225, 210, 192, 0.065)' : 'rgba(8, 7, 6, 0.11)';
            c.fillRect(gx, gy, 1.4, 1.4);
        }

        const drawGrooves = () => {
            c.beginPath();
            if (variantIdx % 3 === 0) {
                c.moveTo(34, 72);
                c.bezierCurveTo(64, 42, 118, 40, 146, 76);
                c.bezierCurveTo(170, 108, 144, 152, 98, 158);
                c.bezierCurveTo(54, 162, 40, 126, 62, 98);
                c.bezierCurveTo(82, 74, 122, 82, 116, 112);
                c.moveTo(24, 120);
                c.bezierCurveTo(46, 168, 104, 186, 154, 166);
                c.moveTo(52, 34);
                c.bezierCurveTo(96, 14, 152, 32, 174, 82);
            } else if (variantIdx % 3 === 1) {
                c.moveTo(32, 98);
                c.bezierCurveTo(56, 52, 124, 42, 156, 82);
                c.bezierCurveTo(180, 114, 158, 160, 108, 166);
                c.bezierCurveTo(64, 170, 36, 138, 56, 106);
                c.bezierCurveTo(76, 74, 128, 78, 128, 114);
                c.bezierCurveTo(128, 138, 94, 142, 84, 122);
                c.moveTo(42, 46);
                c.bezierCurveTo(88, 18, 150, 30, 172, 74);
            } else {
                c.moveTo(28, 76);
                c.bezierCurveTo(64, 34, 134, 38, 166, 84);
                c.bezierCurveTo(182, 114, 146, 166, 94, 162);
                c.bezierCurveTo(46, 158, 30, 118, 58, 92);
                c.bezierCurveTo(84, 68, 134, 78, 136, 114);
                c.bezierCurveTo(138, 140, 96, 144, 78, 124);
                c.moveTo(46, 36);
                c.bezierCurveTo(96, 12, 154, 28, 174, 68);
                c.moveTo(30, 138);
                c.bezierCurveTo(56, 178, 124, 186, 164, 152);
            }
        };

        c.lineCap = 'round';
        c.lineJoin = 'round';
        drawGrooves();
        c.strokeStyle = 'rgba(10, 7, 5, 0.92)';
        c.lineWidth = 11.5;
        c.stroke();

        c.save();
        c.globalCompositeOperation = 'lighter';
        drawGrooves();
        c.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.58)`;
        c.lineWidth = 8.2;
        c.shadowColor = accentHex;
        c.shadowBlur = 14;
        c.stroke();

        drawGrooves();
        c.strokeStyle = secHex;
        c.lineWidth = 3.2;
        c.shadowBlur = 8;
        c.stroke();

        drawGrooves();
        c.strokeStyle = 'rgba(255, 246, 232, 0.9)';
        c.lineWidth = 1.2;
        c.shadowBlur = 0;
        c.stroke();
        c.restore();

        const limb = c.createRadialGradient(half, half, radius * 0.62, half, half, radius);
        limb.addColorStop(0, 'rgba(0,0,0,0)');
        limb.addColorStop(1, 'rgba(0,0,0,0.68)');
        c.fillStyle = limb;
        c.fillRect(0, 0, size, size);
        c.restore();
    }

    /* =========================================================================
       3. DUAL MASTER PLATES: ELECTRIFIED NEON PUDDLE (PRIMARY) & CRYO COLUMNS
       ========================================================================= */
    const PUDDLE_PLATE_SRC = 'WEBSITE_MEDIA/astackwork-neon-puddle.jpg';
    const COLUMNS_PLATE_SRC = 'WEBSITE_MEDIA/astackwork-neon-room-plate.jpg';

    const PUDDLE_GEO = {
        tipU: 0.376,
        tipV: 0.486,
        centerU: 0.518,
        centerV: 0.525,
        rxU: 0.255,
        ryV: 0.275
    };

    const GEO = {
        leftOuterU:  0.280,
        leftTubeU:   0.308,
        leftInnerU:  0.326,
        rightInnerU: 0.670,
        rightTubeU:  0.684,
        rightOuterU: 0.712,
        bowlCenterU: 0.495,
        bowlTopV:    0.835,
        bowlDeepV:   0.908,
        bowlRxU:     0.084
    };

    const puddleImg = new Image();
    let puddleLoaded = false;
    const columnsImg = new Image();
    let columnsLoaded = false;

    let W = 1280;
    let H = 720;
    let isMobileLayout = false;
    let plateRect = { x: 0, y: 0, w: 1280, h: 720 };
    let puddleRect = { x: 0, y: 0, w: 1280, h: 720 };

    function uToX(u) { return plateRect.x + u * plateRect.w; }
    function vToY(v) { return plateRect.y + v * plateRect.h; }
    function puddleUtoX(u) { return puddleRect.x + u * puddleRect.w; }
    function puddleVtoY(v) { return puddleRect.y + v * puddleRect.h; }

    function isPointInPuddle(lx, ly) {
        const cx = puddleUtoX(PUDDLE_GEO.centerU);
        const cy = puddleVtoY(PUDDLE_GEO.centerV);
        const rx = Math.max(90, PUDDLE_GEO.rxU * puddleRect.w * 1.12);
        const ry = Math.max(70, PUDDLE_GEO.ryV * puddleRect.h * 1.18);
        const dx = (lx - cx) / rx;
        const dy = (ly - cy) / ry;
        return (dx * dx + dy * dy) <= 1.0;
    }

    function drawBasePlate() {
        plateCtx.clearRect(0, 0, W, H);
        plateCtx.fillStyle = '#020609';
        plateCtx.fillRect(0, 0, W, H);

        if (chamberMode === 'puddle') {
            if (!puddleLoaded) return;
            plateCtx.drawImage(puddleImg, puddleRect.x, puddleRect.y, puddleRect.w, puddleRect.h);

            /* Subtle top & bottom CinemaScope obsidian feather for razor-clean HUD legibility */
            const topVignette = plateCtx.createLinearGradient(0, 0, 0, H * 0.34);
            topVignette.addColorStop(0.0, 'rgba(2, 6, 9, 0.88)');
            topVignette.addColorStop(0.65, 'rgba(2, 6, 9, 0.34)');
            topVignette.addColorStop(1.0, 'rgba(2, 6, 9, 0)');
            plateCtx.fillStyle = topVignette;
            plateCtx.fillRect(0, 0, W, H * 0.34);

            const botVignette = plateCtx.createLinearGradient(0, H * 0.78, 0, H);
            botVignette.addColorStop(0.0, 'rgba(2, 6, 9, 0)');
            botVignette.addColorStop(1.0, 'rgba(2, 6, 9, 0.82)');
            plateCtx.fillStyle = botVignette;
            plateCtx.fillRect(0, H * 0.78, W, H * 0.22);
            return;
        }

        if (!columnsLoaded) return;
        const natW = columnsImg.naturalWidth || 2200;
        const natH = columnsImg.naturalHeight || 1228;

        if (!isMobileLayout) {
            plateCtx.drawImage(columnsImg, plateRect.x, plateRect.y, plateRect.w, plateRect.h);
        } else {
            if (plateRect.y > 0) {
                const srcTopY = Math.floor(natH * 0.24);
                const srcSliceH = Math.floor(natH * 0.44);
                plateCtx.drawImage(columnsImg, 0, srcTopY, natW, srcSliceH, plateRect.x, 0, plateRect.w, plateRect.y + 42);
            }
            plateCtx.drawImage(columnsImg, plateRect.x, plateRect.y, plateRect.w, plateRect.h);
            if (plateRect.y > 0) {
                const seamGrad = plateCtx.createLinearGradient(0, plateRect.y - 20, 0, plateRect.y + 38);
                seamGrad.addColorStop(0, 'rgba(0,0,0,0)');
                seamGrad.addColorStop(0.5, 'rgba(0,0,0,0.16)');
                seamGrad.addColorStop(1, 'rgba(0,0,0,0)');
                plateCtx.fillStyle = seamGrad;
                plateCtx.fillRect(0, plateRect.y - 20, W, 58);
            }
        }
    }

    /* =========================================================================
       4. BUILD WU WEI ORBS & RESPONSIVE REGISTRATION
       ========================================================================= */
    let activeWing = null;
    let manualStasis = false;
    const orbNodes = [];

    WINGS.forEach((wing, idx) => {
        const node = document.createElement('div');
        node.className = 'wuwei-orb-node side-' + wing.side;
        node.style.setProperty('--orb-glow', wing.accent);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'wuwei-orb-btn';
        btn.setAttribute('aria-label', 'Select ' + wing.title);

        const gobo = document.createElement('span');
        gobo.className = 'orb-gobo';

        const clayCanvas = document.createElement('canvas');
        clayCanvas.className = 'orb-clay-canvas';
        paintCarvedStonewareOrb(clayCanvas, wing.accent, wing.secondary, idx);

        const codeStamp = document.createElement('span');
        codeStamp.className = 'orb-code-stamp';
        codeStamp.textContent = wing.code;

        btn.appendChild(gobo);
        btn.appendChild(clayCanvas);
        btn.appendChild(codeStamp);

        const caption = document.createElement('div');
        caption.className = 'orb-caption';
        caption.innerHTML =
            '<span class="orb-title">' + wing.title + '</span>' +
            '<span class="orb-sub">' + wing.sub + '</span>';

        const onActivate = (e) => {
            e.stopPropagation();
            if (activeWing && activeWing.id === wing.id) clearSelection();
            else selectWing(wing);
        };

        btn.addEventListener('click', onActivate);
        caption.addEventListener('click', onActivate);

        btn.addEventListener('mouseenter', () => {
            if (isStasisActive()) return;
            if (chamberMode === 'puddle') {
                spawnLichtenbergBolt(wing.accent, 0.8);
            } else {
                const yStart = isMobileLayout ? H * 0.14 : vToY(0.24 + wing.slot * 0.24);
                spawnExteriorDrip(wing.side, yStart, wing.accent, 4.8);
            }
        });

        node.appendChild(btn);
        node.appendChild(caption);
        orbLayer.appendChild(node);
        orbNodes.push({ wing, node, btn });
    });

    function updateLayout() {
        if (!macroEnv.classList.contains('neon-room-mode')) return;
        const rect = roomStage.getBoundingClientRect();
        const plateDpr = Math.min(window.devicePixelRatio || 1, 1.5);
        W = Math.max(300, rect.width);
        H = Math.max(400, rect.height);

        plateCanvas.width = Math.floor(W * plateDpr);
        plateCanvas.height = Math.floor(H * plateDpr);
        plateCtx.setTransform(plateDpr, 0, 0, plateDpr, 0, 0);

        fxCanvas.width = Math.floor(W);
        fxCanvas.height = Math.floor(H);
        ctx.setTransform(1, 0, 0, 1, 0, 0);

        isMobileLayout = (W <= 900) || (W / H < 0.92);
        roomStage.classList.toggle('is-mobile-layout', isMobileLayout);
        roomStage.classList.toggle('puddle-view', chamberMode === 'puddle');

        /* Puddle CinemaScope Cover Framing (anchored cleanly on the Lichtenberg dome) */
        const pNatW = puddleImg.naturalWidth || 1584;
        const pNatH = puddleImg.naturalHeight || 672;
        const pAspect = pNatW / pNatH;
        const stageAspect = W / H;
        if (isMobileLayout) {
            /* Slightly wider zoom on portrait mobile so the full glowing dome + copper lead sit centered */
            const drawH = H * 0.72;
            const drawW = drawH * pAspect;
            puddleRect = {
                x: W * 0.5 - drawW * PUDDLE_GEO.centerU,
                y: H * 0.53 - drawH * PUDDLE_GEO.centerV,
                w: drawW,
                h: drawH
            };
        } else if (stageAspect > pAspect) {
            const drawW = W;
            const drawH = drawW / pAspect;
            puddleRect = { x: 0, y: (H - drawH) * 0.54, w: drawW, h: drawH };
        } else {
            const drawH = H;
            const drawW = drawH * pAspect;
            puddleRect = { x: W * 0.5 - drawW * PUDDLE_GEO.centerU, y: 0, w: drawW, h: drawH };
        }

        /* Columns Plate Framing */
        const natW = columnsImg.naturalWidth || 2200;
        const natH = columnsImg.naturalHeight || 1228;
        const imgAspect = natW / natH;

        if (!isMobileLayout) {
            if (stageAspect > imgAspect) {
                const drawH = H;
                const drawW = drawH * imgAspect;
                plateRect = { x: (W - drawW) * 0.5, y: 0, w: drawW, h: drawH };
            } else {
                const drawW = W;
                const drawH = drawW / imgAspect;
                plateRect = { x: 0, y: (H - drawH) * 0.5, w: drawW, h: drawH };
            }
        } else {
            const visibleSpanU = 0.484;
            const drawW = W / visibleSpanU;
            const drawH = drawW / imgAspect;
            plateRect = { x: (W - drawW) * 0.5, y: Math.max(0, H - drawH), w: drawW, h: drawH };
        }

        if (chamberMode === 'puddle') {
            const innerW = isMobileLayout ? Math.min(W - 24, 440) : Math.min(540, W * 0.50);
            const innerTop = isMobileLayout ? 56 : 58;
            const innerBot = isMobileLayout ? H - 140 : H - 62;
            chamberInterior.style.left = ((W - innerW) * 0.5).toFixed(1) + 'px';
            chamberInterior.style.top = innerTop.toFixed(1) + 'px';
            chamberInterior.style.width = innerW.toFixed(1) + 'px';
            chamberInterior.style.height = Math.max(220, innerBot - innerTop).toFixed(1) + 'px';

            if (!isMobileLayout) {
                const slotsV = [0.26, 0.50, 0.74];
                const leftX = Math.max(76, W * 0.085);
                const rightX = Math.min(W - 76, W * 0.915);
                orbNodes.forEach(({ wing, node }) => {
                    const x = wing.side === 'left' ? leftX : rightX;
                    const y = Math.max(88, Math.min(H - 88, H * slotsV[wing.slot]));
                    node.style.left = x.toFixed(1) + 'px';
                    node.style.top = y.toFixed(1) + 'px';
                });
            } else {
                const mobileOrder = ['area-33', 'club-19', 'the-fold', 'in-the-works', 'characters', 'front-desk'];
                const padX = 34;
                const spanX = Math.max(180, W - padX * 2);
                const arcBaseY = H - 86;
                orbNodes.forEach(({ wing, node }) => {
                    const i = mobileOrder.indexOf(wing.id);
                    const frac = i / (mobileOrder.length - 1);
                    const x = padX + frac * spanX;
                    const curveDip = (1 - Math.abs(frac - 0.5) * 2) * 12;
                    node.style.left = x.toFixed(1) + 'px';
                    node.style.top = (arcBaseY + curveDip).toFixed(1) + 'px';
                });
            }
        } else {
            const cavityLeft = uToX(GEO.leftInnerU) + (isMobileLayout ? 10 : 18);
            const cavityRight = uToX(GEO.rightInnerU) - (isMobileLayout ? 10 : 18);
            const cavityTop = isMobileLayout ? 58 : Math.max(66, plateRect.y + plateRect.h * 0.08);
            const bowlTopY = vToY(GEO.bowlTopV);
            const cavityBottom = isMobileLayout
                ? Math.max(cavityTop + 220, bowlTopY - 122)
                : Math.max(cavityTop + 260, bowlTopY - 34);

            chamberInterior.style.left = cavityLeft.toFixed(1) + 'px';
            chamberInterior.style.top = cavityTop.toFixed(1) + 'px';
            chamberInterior.style.width = Math.max(200, cavityRight - cavityLeft).toFixed(1) + 'px';
            chamberInterior.style.height = Math.max(200, cavityBottom - cavityTop).toFixed(1) + 'px';

            if (!isMobileLayout) {
                const slotsV = [0.25, 0.50, 0.75];
                const leftU  = [0.150, 0.128, 0.155];
                const rightU = [0.850, 0.872, 0.845];
                orbNodes.forEach(({ wing, node }) => {
                    const u = wing.side === 'left' ? leftU[wing.slot] : rightU[wing.slot];
                    const x = Math.max(66, Math.min(W - 66, uToX(u)));
                    const y = Math.max(82, Math.min(H - 86, vToY(slotsV[wing.slot])));
                    node.style.left = x.toFixed(1) + 'px';
                    node.style.top = y.toFixed(1) + 'px';
                });
            } else {
                const mobileOrder = ['area-33', 'club-19', 'the-fold', 'in-the-works', 'characters', 'front-desk'];
                const padX = Math.max(34, uToX(GEO.leftInnerU) + 18);
                const maxX = Math.min(W - 34, uToX(GEO.rightInnerU) - 18);
                const spanX = Math.max(120, maxX - padX);
                const arcBaseY = bowlTopY - 78;

                orbNodes.forEach(({ wing, node }) => {
                    const i = mobileOrder.indexOf(wing.id);
                    const frac = i / (mobileOrder.length - 1);
                    const x = padX + frac * spanX;
                    const curveDip = (1 - Math.abs(frac - 0.5) * 2) * 16;
                    node.style.left = x.toFixed(1) + 'px';
                    node.style.top = (arcBaseY + curveDip).toFixed(1) + 'px';
                });
            }
        }

        drawBasePlate();
    }

    function setChamberMode(nextMode) {
        chamberMode = nextMode;
        if (btnChamberView) {
            btnChamberView.textContent = chamberMode === 'puddle' ? '[VIEW: COLUMNS]' : '[VIEW: PUDDLE]';
        }
        if (dormantSubCopy) {
            dormantSubCopy.textContent = chamberMode === 'puddle'
                ? 'Electrified liquid-Neon meniscus dome fed by high-voltage copper. Touch the puddle to breach into the Neon Ring Terminal.'
                : '27.1 K liquid Neon running down frosted borosilicate columns into the suspended meniscus bowl.';
        }
        if (puddleTouchBtn) {
            puddleTouchBtn.innerHTML = chamberMode === 'puddle'
                ? '[&#9889; TOUCH THE PUDDLE TO BREACH]'
                : '[&#9654; ENTER FULL STUDIO TERMINAL]';
        }
        if (!activeWing && !manualStasis && stateText) {
            stateText.textContent = chamberMode === 'puddle'
                ? 'HV MENISCUS LIVE // TOUCH PUDDLE TO BREACH'
                : 'BREATHING IDLE // 27.1 K CRYO COLUMNS';
        }
        updateLayout();
    }

    function isStasisActive() { return Boolean(activeWing) || manualStasis; }

    function selectWing(wing) {
        activeWing = wing;
        manualStasis = false;
        if (btnStasis) btnStasis.classList.remove('active');

        if (chamberMode === 'puddle') {
            triggerPuddleSurge(puddleUtoX(PUDDLE_GEO.centerU), puddleVtoY(PUDDLE_GEO.centerV), wing.accent, 1.0);
        } else {
            const yStart = isMobileLayout ? 72 : vToY(0.24 + wing.slot * 0.24);
            spawnExteriorDrip(wing.side, yStart, wing.accent, 5.8);
            triggerMeniscusBurst(wing.accent, 1.0);
        }

        roomStage.style.setProperty('--active-accent', wing.accent);
        roomStage.classList.add('excited', 'deck-open');

        orbNodes.forEach(({ wing: w, node, btn }) => {
            const match = w.id === wing.id;
            node.classList.toggle('active', match);
            btn.classList.toggle('selected', match);
        });

        stateText.textContent = 'SECTOR LOCKED (' + wing.code + ') // ALIVE FREEZE-FRAME';
        deckKicker.textContent = '// ' + wing.kicker;
        deckHeading.textContent = wing.heading;
        deckSummary.textContent = wing.summary;
        deckMetrics.innerHTML = wing.metrics.map((m) =>
            '<div class="deck-metric">' +
                '<span class="deck-metric-label">' + m.label + '</span>' +
                '<span class="deck-metric-val">' + m.val + '</span>' +
            '</div>'
        ).join('');
        deckList.innerHTML = wing.bullets.map((b) => '<li>' + b + '</li>').join('');
        deckActions.innerHTML =
            '<a href="' + wing.primaryHref + '" class="deck-cta">[&#8599; ' + wing.primaryLabel + ']</a>' +
            '<a href="' + wing.secondaryHref + '" class="deck-cta ghost">[&#9654; ' + wing.secondaryLabel + ']</a>';
    }

    function clearSelection() {
        activeWing = null;
        manualStasis = false;
        if (btnStasis) btnStasis.classList.remove('active');
        roomStage.classList.remove('excited', 'deck-open');
        roomStage.style.setProperty('--active-accent', '#FF6B2B');

        orbNodes.forEach(({ node, btn }) => {
            node.classList.remove('active');
            btn.classList.remove('selected');
        });

        stateText.textContent = chamberMode === 'puddle'
            ? 'HV MENISCUS LIVE // TOUCH PUDDLE TO BREACH'
            : 'BREATHING IDLE // 27.1 K CRYO COLUMNS';
    }

    if (releaseStasisBtn) releaseStasisBtn.addEventListener('click', (e) => { e.stopPropagation(); clearSelection(); });
    document.addEventListener('keydown', (e) => {
        if (!macroEnv.classList.contains('neon-room-mode')) return;
        if (e.key === 'Escape' && isStasisActive()) {
            clearSelection();
        }
    });

    /* =========================================================================
       5. DUAL PHYSICS ENGINE: HV LICHTENBERG PUDDLE + 27.1 K CRYO COLUMNS
       ========================================================================= */
    const drips = [];
    const satellites = [];
    const bowlRipples = [];
    const gasRibbons = [];
    const arcs = [];
    const iceGlints = [];
    const puddleBolts = [];
    const puddleRipples = [];

    for (let i = 0; i < 22; i++) {
        iceGlints.push({
            side: i % 2 === 0 ? 'left' : 'right',
            v: 0.04 + Math.random() * 0.92,
            uJitter: (Math.random() - 0.5) * 0.014,
            phase: Math.random() * Math.PI * 2,
            speed: 0.8 + Math.random() * 1.4
        });
    }

    let pointer = { x: -999, y: -999, overPuddle: false };
    let timeScale = 1.0;
    let excitation = 0.0;
    let activeRgb = { r: 255, g: 107, b: 43 };
    let targetRgb = { r: 255, g: 107, b: 43 };
    let realTime = 0;
    let breathLevel = 0;
    let nextAutoDrip = 1.1;
    let nextAutoBolt = 0.7;
    let lastHudUpdate = 0;
    let lastFrameDraw = 0;

    function computeDeliberateBreath(tSec) {
        const cycle = tSec % 8.5;
        if (cycle < 2.2) return 0.5 - 0.5 * Math.cos((cycle / 2.2) * Math.PI);
        if (cycle < 4.0) return 1.0 - 0.05 * Math.sin(((cycle - 2.2) / 1.8) * Math.PI);
        if (cycle < 6.0) return 0.5 + 0.5 * Math.cos(((cycle - 4.0) / 2.0) * Math.PI);
        return 0.0;
    }

    function buildBranchPath(x0, y0, x1, y1, steps, spread) {
        const pts = [{ x: x0, y: y0 }];
        for (let i = 1; i < steps; i++) {
            const f = i / steps;
            const env = Math.sin(f * Math.PI);
            pts.push({
                x: x0 + (x1 - x0) * f + (Math.random() - 0.5) * spread * env,
                y: y0 + (y1 - y0) * f + (Math.random() - 0.5) * spread * env
            });
        }
        pts.push({ x: x1, y: y1 });
        return pts;
    }

    function spawnLichtenbergBolt(accentHex, intensity, targetX, targetY) {
        const rgb = hexToRgb(accentHex || '#FF6B2B');
        const tipX = puddleUtoX(PUDDLE_GEO.tipU);
        const tipY = puddleVtoY(PUDDLE_GEO.tipV);
        const domeX = puddleUtoX(PUDDLE_GEO.centerU);
        const domeY = puddleVtoY(PUDDLE_GEO.centerV);
        const rx = PUDDLE_GEO.rxU * puddleRect.w;
        const ry = PUDDLE_GEO.ryV * puddleRect.h;

        const angle = (Math.random() - 0.5) * 1.42;
        const distFrac = 0.48 + Math.random() * 0.44;
        const endX = typeof targetX === 'number' ? targetX : (domeX + Math.cos(angle) * rx * distFrac);
        const endY = typeof targetY === 'number' ? targetY : (domeY + Math.sin(angle) * ry * distFrac);

        const mainPts = buildBranchPath(tipX, tipY, endX, endY, 8, 22);
        const forks = [];
        for (let f = 0; f < 2; f++) {
            const pivot = mainPts[2 + Math.floor(Math.random() * 4)];
            const fx = pivot.x + (Math.random() * 0.55 + 0.15) * rx * 0.42;
            const fy = pivot.y + (Math.random() - 0.5) * ry * 0.72;
            forks.push(buildBranchPath(pivot.x, pivot.y, fx, fy, 4, 14));
        }

        puddleBolts.push({
            main: mainPts,
            forks: forks,
            life: 1.0,
            decay: 1.55 + Math.random() * 0.9,
            width: 1.3 + (intensity || 0.7) * 1.1,
            rgb: rgb
        });
    }

    function triggerPuddleSurge(cx, cy, accentHex, intensity) {
        const rgb = hexToRgb(accentHex || '#FF6B2B');
        const maxR = Math.max(120, PUDDLE_GEO.rxU * puddleRect.w * (0.95 + (intensity || 1) * 0.35));
        puddleRipples.push({ x: cx, y: cy, rx: 14, maxRx: maxR, life: 1.0, rgb: rgb });
        const boltCount = 3 + Math.floor((intensity || 1) * 3);
        for (let i = 0; i < boltCount; i++) {
            spawnLichtenbergBolt(accentHex, intensity || 1.0);
        }
    }

    function spawnExteriorDrip(side, startY, accentHex, radius) {
        const chosenSide = side || (Math.random() < 0.5 ? 'left' : 'right');
        const rgb = hexToRgb(accentHex || '#FF6B2B');
        const railU = chosenSide === 'left' ? GEO.leftOuterU : GEO.rightOuterU;
        drips.push({
            side: chosenSide,
            x: uToX(railU),
            y: typeof startY === 'number' ? startY : Math.max(12, plateRect.y + 18),
            vx: 0,
            vy: 26 + Math.random() * 24,
            r: radius || (4.2 + Math.random() * 1.8),
            state: 'wall',
            rgb: rgb,
            phase: Math.random() * Math.PI * 2,
            trail: []
        });
    }

    function triggerMeniscusBurst(accentHex, intensity) {
        const rgb = hexToRgb(accentHex || '#FF6B2B');
        const bx = uToX(GEO.bowlCenterU);
        const by = vToY(GEO.bowlTopV);
        const maxRx = Math.max(26, GEO.bowlRxU * plateRect.w * 0.94);

        bowlRipples.push({ x: bx, y: by, rx: 8, maxRx: maxRx, life: 1.0, rgb: rgb });

        const count = 8 + Math.floor((intensity || 0.75) * 6);
        for (let i = 0; i < count; i++) {
            const dir = i % 2 === 0 ? -1 : 1;
            const ang = (22 + Math.random() * 44) * Math.PI / 180;
            const spd = 45 + Math.random() * 75;
            satellites.push({
                x: bx + (Math.random() - 0.5) * 14,
                y: by - 2,
                vx: dir * Math.cos(ang) * spd,
                vy: -Math.sin(ang) * spd,
                r: 1.1 + Math.random() * 1.3,
                life: 1.0,
                rgb: rgb,
                phase: Math.random() * Math.PI * 2
            });
        }

        const arcPts = [];
        const segs = 8;
        const span = maxRx * 0.82;
        for (let i = 0; i <= segs; i++) {
            const f = i / segs;
            const px = (bx - span * 0.5) + span * f;
            const arch = -Math.sin(f * Math.PI) * (8 + Math.random() * 10);
            const jitter = (i === 0 || i === segs) ? 0 : (Math.random() - 0.5) * 10;
            arcPts.push({ x: px, y: by + arch + jitter });
        }
        arcs.push({ pts: arcPts, life: 1.0, rgb: rgb });

        const plumes = 4 + Math.floor((intensity || 0.7) * 4);
        for (let i = 0; i < plumes; i++) {
            gasRibbons.push({
                x: bx + (Math.random() - 0.5) * maxRx * 1.2,
                y: by - 8 - Math.random() * 10,
                vx: (Math.random() - 0.5) * 14,
                vy: -(46 + Math.random() * 64),
                r: 14 + Math.random() * 18,
                phase: Math.random() * Math.PI * 2,
                freq: 1.4 + Math.random() * 1.5,
                life: 1.0,
                rgb: Math.random() < 0.55 ? { r: 232, g: 69, b: 30 } : rgb
            });
        }
    }

    function stepPhysics(dtReal) {
        realTime += dtReal;
        breathLevel = computeDeliberateBreath(realTime);

        const stasisOn = isStasisActive();
        const targetScale = stasisOn ? 0.022 : 1.0;
        timeScale += (targetScale - timeScale) * Math.min(1, dtReal * 5.8);

        const targetExcite = stasisOn ? 1.0 : (pointer.overPuddle ? 0.45 : 0.0);
        excitation += (targetExcite - excitation) * Math.min(1, dtReal * 4.6);

        targetRgb = activeWing ? hexToRgb(activeWing.accent) : { r: 255, g: 107, b: 43 };
        activeRgb.r += (targetRgb.r - activeRgb.r) * Math.min(1, dtReal * 5.5);
        activeRgb.g += (targetRgb.g - activeRgb.g) * Math.min(1, dtReal * 5.5);
        activeRgb.b += (targetRgb.b - activeRgb.b) * Math.min(1, dtReal * 5.5);

        const dt = dtReal * timeScale;

        if (chamberMode === 'puddle') {
            nextAutoBolt -= dt;
            if (nextAutoBolt <= 0) {
                nextAutoBolt = pointer.overPuddle ? (0.35 + Math.random() * 0.45) : (1.2 + Math.random() * 1.6);
                const hex = activeWing ? activeWing.accent : (Math.random() < 0.72 ? '#FF5522' : '#FFB347');
                if (pointer.overPuddle && !stasisOn) {
                    spawnLichtenbergBolt(hex, 0.9, pointer.x, pointer.y);
                } else {
                    spawnLichtenbergBolt(hex, 0.65);
                }
            }

            for (let i = puddleBolts.length - 1; i >= 0; i--) {
                puddleBolts[i].life -= dt * puddleBolts[i].decay;
                if (puddleBolts[i].life <= 0) puddleBolts.splice(i, 1);
            }

            for (let i = puddleRipples.length - 1; i >= 0; i--) {
                const r = puddleRipples[i];
                r.rx = Math.min(r.maxRx, r.rx + (r.maxRx - r.rx) * Math.min(1, dtReal * 4.2) + 45 * dtReal);
                r.life -= dtReal * 1.15;
                if (r.life <= 0) puddleRipples.splice(i, 1);
            }

            if (physicsReadout && realTime - lastHudUpdate > 0.25) {
                lastHudUpdate = realTime;
                physicsReadout.textContent =
                    'Ne-10 // HV MENISCUS: 640.2 NM // PULSE: ' + breathLevel.toFixed(2) +
                    (stasisOn ? ' [ALIVE STASIS]' : (pointer.overPuddle ? ' [READY: CLICK TO BREACH]' : ' [TOUCH PUDDLE -> NEON RING HUD]'));
            }
            return;
        }

        /* Columns Mode Physics */
        nextAutoDrip -= dt;
        if (nextAutoDrip <= 0) {
            nextAutoDrip = 3.0 + Math.random() * 2.4;
            spawnExteriorDrip(Math.random() < 0.5 ? 'left' : 'right', 16, '#FF6B2B', 4.3 + Math.random() * 1.4);
        }

        const bowlX = uToX(GEO.bowlCenterU);
        const bowlY = vToY(GEO.bowlTopV);
        const curveTriggerY = vToY(0.75);

        for (let i = drips.length - 1; i >= 0; i--) {
            const d = drips[i];
            d.trail.push({ x: d.x, y: d.y });
            if (d.trail.length > 9) d.trail.shift();

            if (d.state === 'wall') {
                const targetWallX = uToX(d.side === 'left' ? GEO.leftOuterU : GEO.rightOuterU);
                d.x += (targetWallX - d.x) * Math.min(1, dt * 10);
                d.vy = Math.min(340, d.vy + 185 * dt);
                d.y += d.vy * dt;
                if (d.y >= curveTriggerY) d.state = 'curve';
            } else {
                const dx = bowlX - d.x;
                const dy = bowlY - d.y;
                const dist = Math.hypot(dx, dy);
                if (dist < 14 || d.y > bowlY + 12) {
                    const hex = '#' +
                        d.rgb.r.toString(16).padStart(2, '0') +
                        d.rgb.g.toString(16).padStart(2, '0') +
                        d.rgb.b.toString(16).padStart(2, '0');
                    triggerMeniscusBurst(hex, 0.72);
                    drips.splice(i, 1);
                    continue;
                }
                const speed = Math.max(165, Math.min(360, dist * 2.4));
                d.x += (dx / dist) * speed * dt;
                d.y += (dy / dist) * speed * dt;
            }
        }

        for (let i = satellites.length - 1; i >= 0; i--) {
            const s = satellites[i];
            s.vy += 280 * dt;
            s.x += s.vx * dt;
            s.y += s.vy * dt;
            s.life -= dt * 0.92;
            if (s.life <= 0 || (s.y >= bowlY + 4 && s.vy > 0)) satellites.splice(i, 1);
        }

        for (let i = bowlRipples.length - 1; i >= 0; i--) {
            const r = bowlRipples[i];
            r.rx = Math.min(r.maxRx, r.rx + (r.maxRx - r.rx) * Math.min(1, dt * 2.4) + 18 * dt);
            r.life -= dt * 0.42;
            if (r.life <= 0) bowlRipples.splice(i, 1);
        }

        const minX = uToX(GEO.leftInnerU) + 18;
        const maxX = uToX(GEO.rightInnerU) - 18;
        for (let i = gasRibbons.length - 1; i >= 0; i--) {
            const g = gasRibbons[i];
            g.phase += g.freq * dt;
            g.x = Math.max(minX, Math.min(maxX, g.x + (g.vx + Math.sin(g.phase) * 16) * dt));
            g.y += g.vy * dt;
            g.r += dt * 7.5;
            g.life -= dt * 0.24;
            if (g.life <= 0 || g.y < 0) gasRibbons.splice(i, 1);
        }

        for (let i = arcs.length - 1; i >= 0; i--) {
            arcs[i].life -= dt * 3.8;
            if (arcs[i].life <= 0) arcs.splice(i, 1);
        }

        if (physicsReadout && realTime - lastHudUpdate > 0.25) {
            lastHudUpdate = realTime;
            physicsReadout.textContent =
                'Ne-10 // T: 27.1 K // BREATH: ' + breathLevel.toFixed(2) +
                ' // TIMESCALE: ' + timeScale.toFixed(2) + 'x' +
                (stasisOn ? ' [ALIVE STASIS]' : ' [DELIBERATE FLOW]');
        }
    }

    function strokePolyline(pts, strokeStyle, width) {
        if (!pts || pts.length < 2) return;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
    }

    function renderPuddleFx(rC, gC, bC) {
        const tipX = puddleUtoX(PUDDLE_GEO.tipU);
        const tipY = puddleVtoY(PUDDLE_GEO.tipV);
        const domeX = puddleUtoX(PUDDLE_GEO.centerU);
        const domeY = puddleVtoY(PUDDLE_GEO.centerV);
        const rx = PUDDLE_GEO.rxU * puddleRect.w;
        const ry = PUDDLE_GEO.ryV * puddleRect.h;

        /* 1. Breathing Copper Electrode Ignition Glow */
        const pulse = 0.72 + breathLevel * 0.28 + excitation * 0.35 + 0.08 * Math.sin(realTime * 11.2);
        const tipRad = Math.max(24, rx * 0.24) * pulse;
        const tipGrad = ctx.createRadialGradient(tipX, tipY, 0, tipX, tipY, tipRad);
        tipGrad.addColorStop(0.0, `rgba(255, 244, 224, ${Math.min(0.92, 0.42 * pulse)})`);
        tipGrad.addColorStop(0.28, `rgba(${rC}, ${gC}, ${bC}, ${Math.min(0.68, 0.34 * pulse)})`);
        tipGrad.addColorStop(1.0, `rgba(${rC}, ${gC}, ${bC}, 0)`);
        ctx.fillStyle = tipGrad;
        ctx.beginPath();
        ctx.arc(tipX, tipY, tipRad, 0, Math.PI * 2);
        ctx.fill();

        /* 2. Soft Meniscus Dome Internal Luminescence */
        const domeGrad = ctx.createRadialGradient(domeX, domeY, 0, domeX, domeY, rx * 1.05);
        domeGrad.addColorStop(0.0, `rgba(${rC}, ${gC}, ${bC}, ${0.08 + breathLevel * 0.08 + excitation * 0.14})`);
        domeGrad.addColorStop(0.62, `rgba(255, 140, 66, ${0.04 + breathLevel * 0.04})`);
        domeGrad.addColorStop(1.0, 'rgba(44, 229, 246, 0)');
        ctx.fillStyle = domeGrad;
        ctx.beginPath();
        ctx.ellipse(domeX, domeY, rx * 1.04, ry * 1.02, 0, 0, Math.PI * 2);
        ctx.fill();

        /* 3. Interactive Hover Rim Aura */
        if (pointer.overPuddle && !isStasisActive()) {
            const pGrad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 68);
            pGrad.addColorStop(0.0, 'rgba(255, 240, 220, 0.32)');
            pGrad.addColorStop(0.4, `rgba(${rC}, ${gC}, ${bC}, 0.22)`);
            pGrad.addColorStop(1.0, 'rgba(44, 229, 246, 0)');
            ctx.fillStyle = pGrad;
            ctx.beginPath();
            ctx.arc(pointer.x, pointer.y, 68, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = `rgba(${rC}, ${gC}, ${bC}, ${0.30 + 0.16 * Math.sin(realTime * 6.0)})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.ellipse(domeX, domeY, rx * 1.01, ry * 1.01, 0, 0, Math.PI * 2);
            ctx.stroke();
        }

        /* 4. Live Branching Lichtenberg Plasma Bolts */
        for (let i = 0; i < puddleBolts.length; i++) {
            const b = puddleBolts[i];
            const a = Math.max(0, b.life);
            strokePolyline(b.main, `rgba(${b.rgb.r}, ${b.rgb.g}, ${b.rgb.b}, ${a * 0.24})`, b.width * 5.2);
            strokePolyline(b.main, `rgba(${b.rgb.r}, ${b.rgb.g}, ${b.rgb.b}, ${a * 0.78})`, b.width * 1.8);
            strokePolyline(b.main, `rgba(255, 245, 232, ${a * 0.92})`, Math.max(0.8, b.width * 0.65));

            for (let f = 0; f < b.forks.length; f++) {
                strokePolyline(b.forks[f], `rgba(${b.rgb.r}, ${b.rgb.g}, ${b.rgb.b}, ${a * 0.55})`, b.width * 1.1);
                strokePolyline(b.forks[f], `rgba(255, 238, 214, ${a * 0.7})`, 0.7);
            }
        }

        /* 5. Expanding High-Voltage Breach Shockwave Ripples */
        for (let i = 0; i < puddleRipples.length; i++) {
            const r = puddleRipples[i];
            const a = Math.max(0, r.life);
            ctx.strokeStyle = `rgba(${r.rgb.r}, ${r.rgb.g}, ${r.rgb.b}, ${a * 0.72})`;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.ellipse(r.x, r.y, r.rx, r.rx * 0.44, 0, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = `rgba(255, 244, 230, ${a * 0.45})`;
            ctx.lineWidth = 1.0;
            ctx.beginPath();
            ctx.ellipse(r.x, r.y, r.rx * 0.86, r.rx * 0.38, 0, 0, Math.PI * 2);
            ctx.stroke();
        }
    }

    function renderFrame(nowMs) {
        if (document.hidden || !macroEnv.classList.contains('neon-room-mode')) {
            rafId = null;
            return;
        }
        rafId = requestAnimationFrame(renderFrame);

        const stasisNow = isStasisActive();
        const isActiveMotion = isBreaching || pointer.overPuddle ||
            (!stasisNow && (puddleBolts.length > 0 || puddleRipples.length > 0 || drips.length > 0 || satellites.length > 0 || arcs.length > 0)) ||
            Math.abs(excitation - (stasisNow ? 1 : 0)) > 0.02;
        const minIntervalMs = isActiveMotion ? 16 : 36;
        if (nowMs - lastFrameDraw < minIntervalMs) return;
        lastFrameDraw = nowMs;

        const dtReal = Math.min(0.05, Math.max(0.001, (nowMs - lastMs) / 1000));
        lastMs = nowMs;
        stepPhysics(dtReal);

        ctx.clearRect(0, 0, W, H);
        const rC = Math.round(activeRgb.r);
        const gC = Math.round(activeRgb.g);
        const bC = Math.round(activeRgb.b);

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        if (chamberMode === 'puddle') {
            renderPuddleFx(rC, gC, bC);
            ctx.restore();
            return;
        }

        /* Columns Mode Renderer */
        const lTubeX = uToX(GEO.leftTubeU);
        const rTubeX = uToX(GEO.rightTubeU);
        const bowlX  = uToX(GEO.bowlCenterU);
        const bowlY  = vToY(GEO.bowlTopV);
        const deepY  = vToY(GEO.bowlDeepV);
        const bowlRx = Math.max(24, GEO.bowlRxU * plateRect.w);

        const tubeBreath = 0.08 + breathLevel * 0.24;
        const tubePower = tubeBreath + excitation * 0.92;
        const tubePulse = 0.92 + 0.08 * Math.sin(realTime * 6.4);

        for (const tx of [lTubeX, rTubeX]) {
            const haloW = isMobileLayout ? 24 : 40;
            const hGrad = ctx.createLinearGradient(tx - haloW, 0, tx + haloW, 0);
            hGrad.addColorStop(0.0, `rgba(${rC}, ${gC}, ${bC}, 0)`);
            hGrad.addColorStop(0.5, `rgba(${rC}, ${gC}, ${bC}, ${tubePower * 0.36 * tubePulse})`);
            hGrad.addColorStop(1.0, `rgba(${rC}, ${gC}, ${bC}, 0)`);
            ctx.fillStyle = hGrad;
            ctx.fillRect(tx - haloW, 0, haloW * 2, H);

            if (excitation > 0.04) {
                ctx.strokeStyle = `rgba(${rC}, ${gC}, ${bC}, ${excitation * 0.30 * tubePulse})`;
                ctx.lineWidth = isMobileLayout ? 14 : 20;
                ctx.beginPath(); ctx.moveTo(tx, 0); ctx.lineTo(tx, H); ctx.stroke();

                ctx.strokeStyle = `rgba(${rC}, ${gC}, ${bC}, ${excitation * 0.78 * tubePulse})`;
                ctx.lineWidth = isMobileLayout ? 5.5 : 8.0;
                ctx.beginPath(); ctx.moveTo(tx, 0); ctx.lineTo(tx, H); ctx.stroke();

                ctx.strokeStyle = `rgba(255, 244, 232, ${excitation * 0.92 * tubePulse})`;
                ctx.lineWidth = 2.0;
                ctx.beginPath(); ctx.moveTo(tx, 0); ctx.lineTo(tx, H); ctx.stroke();

                const offset = tx === rTubeX ? 0.5 : 0;
                const sparkY = H - (((realTime * 0.42 + offset) % 1.0) * H);
                const sGrad = ctx.createRadialGradient(tx, sparkY, 0, tx, sparkY, 32);
                sGrad.addColorStop(0, `rgba(255, 250, 244, ${excitation * 0.9})`);
                sGrad.addColorStop(0.35, `rgba(44, 229, 246, ${excitation * 0.55})`);
                sGrad.addColorStop(1, 'rgba(44, 229, 246, 0)');
                ctx.fillStyle = sGrad;
                ctx.beginPath(); ctx.arc(tx, sparkY, 32, 0, Math.PI * 2); ctx.fill();
            }
        }

        for (let i = 0; i < iceGlints.length; i++) {
            const gl = iceGlints[i];
            const twinkle = Math.pow(Math.max(0, Math.sin(realTime * gl.speed + gl.phase)), 7);
            if (twinkle < 0.08) continue;
            const gx = uToX((gl.side === 'left' ? GEO.leftInnerU : GEO.rightInnerU) + gl.uJitter);
            const gy = isMobileLayout ? (gl.v * H) : vToY(gl.v);
            const alpha = twinkle * (0.28 + excitation * 0.45);
            const rad = 4 + twinkle * 7;
            const gGrad = ctx.createRadialGradient(gx, gy, 0, gx, gy, rad);
            gGrad.addColorStop(0, `rgba(235, 248, 255, ${alpha})`);
            gGrad.addColorStop(0.45, `rgba(${rC}, ${gC}, ${bC}, ${alpha * 0.45})`);
            gGrad.addColorStop(1, 'rgba(235, 248, 255, 0)');
            ctx.fillStyle = gGrad;
            ctx.beginPath(); ctx.arc(gx, gy, rad, 0, Math.PI * 2); ctx.fill();
        }

        const embPower = 0.16 + breathLevel * 0.30 + excitation * 0.58;
        const eRad = bowlRx * (0.85 + breathLevel * 0.22 + excitation * 0.42);
        const topEmberGrad = ctx.createRadialGradient(bowlX, bowlY, 0, bowlX, bowlY, eRad);
        topEmberGrad.addColorStop(0.0, `rgba(255, 238, 214, ${Math.min(0.95, embPower * 1.15)})`);
        topEmberGrad.addColorStop(0.32, `rgba(${rC}, ${gC}, ${bC}, ${embPower * 0.72})`);
        topEmberGrad.addColorStop(1.0, `rgba(${rC}, ${gC}, ${bC}, 0)`);
        ctx.fillStyle = topEmberGrad;
        ctx.beginPath(); ctx.ellipse(bowlX, bowlY, eRad, eRad * 0.32, 0, 0, Math.PI * 2); ctx.fill();

        const deepGrad = ctx.createRadialGradient(bowlX, deepY, 0, bowlX, deepY, eRad * 0.72);
        deepGrad.addColorStop(0.0, `rgba(${rC}, ${gC}, ${bC}, ${embPower * 0.55})`);
        deepGrad.addColorStop(1.0, `rgba(${rC}, ${gC}, ${bC}, 0)`);
        ctx.fillStyle = deepGrad;
        ctx.beginPath(); ctx.ellipse(bowlX, deepY, eRad * 0.72, eRad * 0.42, 0, 0, Math.PI * 2); ctx.fill();

        if (excitation > 0.04) {
            const beamTopY = isMobileLayout ? 56 : Math.max(40, plateRect.y + plateRect.h * 0.10);
            const beamGrad = ctx.createLinearGradient(bowlX, bowlY, bowlX, beamTopY);
            beamGrad.addColorStop(0.0, `rgba(${rC}, ${gC}, ${bC}, ${excitation * 0.30})`);
            beamGrad.addColorStop(0.38, `rgba(${rC}, ${gC}, ${bC}, ${excitation * 0.09})`);
            beamGrad.addColorStop(1.0, `rgba(${rC}, ${gC}, ${bC}, 0)`);
            ctx.fillStyle = beamGrad;
            ctx.beginPath();
            ctx.moveTo(bowlX - bowlRx * 0.82, bowlY);
            ctx.lineTo(bowlX + bowlRx * 0.82, bowlY);
            ctx.lineTo(uToX(GEO.rightInnerU) - 8, beamTopY);
            ctx.lineTo(uToX(GEO.leftInnerU) + 8, beamTopY);
            ctx.closePath();
            ctx.fill();
        }

        for (let i = 0; i < bowlRipples.length; i++) {
            const r = bowlRipples[i];
            const pulse = isStasisActive() ? (0.84 + 0.16 * Math.sin(realTime * 5 + i)) : 1.0;
            ctx.strokeStyle = `rgba(${r.rgb.r}, ${r.rgb.g}, ${r.rgb.b}, ${r.life * 0.65 * pulse})`;
            ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.ellipse(r.x, r.y, r.rx, r.rx * 0.18, 0, 0, Math.PI * 2); ctx.stroke();
        }

        for (let i = 0; i < gasRibbons.length; i++) {
            const g = gasRibbons[i];
            const bScale = isStasisActive() ? 1 + 0.1 * Math.sin(realTime * 3.2 + g.phase) : 1;
            const rad = g.r * bScale;
            const alpha = Math.max(0, g.life * (0.11 + breathLevel * 0.05 + excitation * 0.07));
            ctx.save();
            ctx.translate(g.x, g.y);
            ctx.rotate(Math.sin(g.phase) * 0.2);
            ctx.scale(0.55, 1.9);
            const vGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, rad);
            vGrad.addColorStop(0, `rgba(255, 224, 190, ${alpha * 0.65})`);
            vGrad.addColorStop(0.4, `rgba(${g.rgb.r}, ${g.rgb.g}, ${g.rgb.b}, ${alpha})`);
            vGrad.addColorStop(1, `rgba(${g.rgb.r}, ${g.rgb.g}, ${g.rgb.b}, 0)`);
            ctx.fillStyle = vGrad;
            ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        }

        for (let i = 0; i < drips.length; i++) {
            const d = drips[i];
            const aliveJx = isStasisActive() ? Math.sin(realTime * 11 + d.phase) * 0.95 : 0;
            const aliveJy = isStasisActive() ? Math.cos(realTime * 7.5 + d.phase) * 1.15 : 0;
            const pulse = isStasisActive() ? (1 + 0.16 * Math.sin(realTime * 5.8 + d.phase)) : 1.0;

            if (d.trail.length > 1) {
                strokePolyline(d.trail, `rgba(${d.rgb.r}, ${d.rgb.g}, ${d.rgb.b}, ${isStasisActive() ? 0.56 : 0.36})`, d.r * 0.58);
            }

            const px = d.x + aliveJx;
            const py = d.y + aliveJy;
            const haloR = d.r * 3.5 * pulse;
            const dGrad = ctx.createRadialGradient(px, py, 0, px, py, haloR);
            dGrad.addColorStop(0, 'rgba(255, 240, 224, 0.98)');
            dGrad.addColorStop(0.28, `rgba(${d.rgb.r}, ${d.rgb.g}, ${d.rgb.b}, 0.88)`);
            dGrad.addColorStop(1, `rgba(${d.rgb.r}, ${d.rgb.g}, ${d.rgb.b}, 0)`);
            ctx.fillStyle = dGrad;
            ctx.beginPath(); ctx.ellipse(px, py, haloR * 0.72, haloR * 1.12, 0, 0, Math.PI * 2); ctx.fill();
        }

        for (let i = 0; i < satellites.length; i++) {
            const s = satellites[i];
            const jitter = isStasisActive() ? Math.sin(realTime * 13 + s.phase) * 0.85 : 0;
            ctx.fillStyle = `rgba(255, 232, 208, ${Math.max(0, s.life * 0.92)})`;
            ctx.beginPath(); ctx.arc(s.x + jitter, s.y - jitter * 0.5, s.r, 0, Math.PI * 2); ctx.fill();
        }

        for (let i = 0; i < arcs.length; i++) {
            const a = arcs[i];
            strokePolyline(a.pts, `rgba(44, 229, 246, ${a.life * 0.25})`, 9.0);
            strokePolyline(a.pts, `rgba(44, 229, 246, ${a.life * 0.88})`, 2.4);
            strokePolyline(a.pts, `rgba(255, 246, 238, ${a.life})`, 1.0);
        }

        ctx.restore();
    }

    /* Interactive Canvas Pointer & Touch-the-Puddle Breach */
    fxCanvas.addEventListener('pointermove', (e) => {
        if (chamberMode !== 'puddle' || !macroEnv.classList.contains('neon-room-mode')) return;
        const rect = roomStage.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.overPuddle = !activeWing && isPointInPuddle(pointer.x, pointer.y);
        fxCanvas.style.cursor = pointer.overPuddle ? 'pointer' : 'crosshair';
    });

    fxCanvas.addEventListener('pointerleave', () => {
        pointer.overPuddle = false;
        fxCanvas.style.cursor = 'crosshair';
    });

    fxCanvas.addEventListener('click', (e) => {
        const rect = roomStage.getBoundingClientRect();
        const lx = e.clientX - rect.left;
        const ly = e.clientY - rect.top;

        if (activeWing) {
            clearSelection();
            return;
        }

        if (chamberMode === 'puddle') {
            if (isPointInPuddle(lx, ly)) {
                breachFromPuddle(lx, ly);
            } else {
                triggerPuddleSurge(lx, ly, '#FF6B2B', 0.85);
            }
            return;
        }

        const side = lx < W * 0.5 ? 'left' : 'right';
        spawnExteriorDrip(side, Math.min(ly, vToY(0.72)), activeWing ? activeWing.accent : '#FF6B2B', 5.2);
    });

    if (btnChamberView) {
        btnChamberView.addEventListener('click', (e) => {
            e.stopPropagation();
            setChamberMode(chamberMode === 'puddle' ? 'columns' : 'puddle');
        });
    }

    if (btnDrip) {
        btnDrip.addEventListener('click', (e) => {
            e.stopPropagation();
            if (chamberMode === 'puddle') {
                triggerPuddleSurge(puddleUtoX(PUDDLE_GEO.centerU), puddleVtoY(PUDDLE_GEO.centerV), activeWing ? activeWing.accent : '#FF6B2B', 1.1);
            } else {
                spawnExteriorDrip(Math.random() < 0.5 ? 'left' : 'right', 18, activeWing ? activeWing.accent : '#FF6B2B', 5.6);
            }
        });
    }

    if (btnStasis) {
        btnStasis.addEventListener('click', (e) => {
            e.stopPropagation();
            if (activeWing) { clearSelection(); return; }
            manualStasis = !manualStasis;
            btnStasis.classList.toggle('active', manualStasis);
            roomStage.classList.toggle('excited', manualStasis);
            stateText.textContent = manualStasis
                ? 'HIGH VOLTAGE LOCKED // ALIVE FREEZE-FRAME'
                : (chamberMode === 'puddle' ? 'HV MENISCUS LIVE // TOUCH PUDDLE TO BREACH' : 'BREATHING IDLE // 27.1 K CRYO COLUMNS');
            if (manualStasis) {
                if (chamberMode === 'puddle') triggerPuddleSurge(puddleUtoX(PUDDLE_GEO.centerU), puddleVtoY(PUDDLE_GEO.centerV), '#FF6B2B', 0.9);
                else triggerMeniscusBurst('#FF6B2B', 0.9);
            }
        });
    }

    if (btnClean) {
        btnClean.addEventListener('click', (e) => {
            e.stopPropagation();
            const on = roomStage.classList.toggle('clean-mode');
            btnClean.classList.toggle('active', on);
            btnClean.textContent = on ? '[SHOW HUD]' : '[CLEAN VIEW]';
        });
    }

    puddleImg.onload = () => {
        puddleLoaded = true;
        updateLayout();
    };
    puddleImg.src = PUDDLE_PLATE_SRC;

    columnsImg.onload = () => {
        columnsLoaded = true;
        if (chamberMode === 'columns') updateLayout();
    };
    columnsImg.src = COLUMNS_PLATE_SRC;

    const ro = new ResizeObserver(() => updateLayout());
    ro.observe(roomStage);
    window.addEventListener('resize', updateLayout);

    setChamberMode('puddle');
    spawnLichtenbergBolt('#FF5522', 0.9);
    spawnLichtenbergBolt('#FFB347', 0.7);

    let lastMs = performance.now();
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopLoop();
        else startLoop();
    });
    startLoop();
})();
