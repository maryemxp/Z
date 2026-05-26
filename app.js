/* ==========================================================================
   NEBULA HUB PRO ENGINE - FULL COMPREHENSIVE LOGIC ARCHITECTURE
   ========================================================================== */

const STORAGE_SESSION_KEY = "NEBULA_HUB_PRO_PERSISTENCE_v3";

// APPLICATION LEVEL GLOBAL SOURCE TRUTH STATE
let appState = {
    activeUser: null,
    userXp: 0,
    streakCount: 0,
    nativeLanguageCode: null,
    hasFinishedLessonToday: false,
    unlockedItemsKeys: [], // Tracking list of items key names unlocked
    mathProblemIndex: 1,
    slidingPuzzleLevel: 1
};

// HIGH QUALITY PROCEDURAL FURNITURE LAYER SPECIFICATIONS MAP
const SANCTUARY_ITEMS_MAP = {
    desk: { name: "Minimalist Cyber Desk", rarity: "common" },
    chair: { name: "Ergonomic Racing Chair", rarity: "common" },
    monitor: { name: "Ultra-wide 4K Display Monitor", rarity: "rare" },
    pc: { name: "Liquid-Cooled Quantum Rig PC", rarity: "legendary" },
    neon: { name: "Violet Horizon Laser Neon Strip", rarity: "rare" },
    poster: { name: "Synthwave Generative Art Poster", rarity: "common" },
    plant: { name: "Bio-Luminescent Exo Monstera Plant", rarity: "common" },
    lamp: { name: "Warm Ambient Core Smart Lamp", rarity: "epic" },
    cat: { name: "Cozy Holographic Lo-Fi Cat", rarity: "legendary" },
    window: { name: "Rainy Atmosphere Glass Window", rarity: "epic" }
};

const VOCABULARY_TRANSLATION_PACKS = {
    Arabic: { Word: "Apple", Meaning: "تفاحة", Phonetic: "/ˈæpəl/", Usage: "I eat a fresh apple.", UsageTrans: "أنا آكل تفاحة طازجة." },
    French: { Word: "Apple", Meaning: "Pomme", Phonetic: "/ˈæpəl/", Usage: "I eat a fresh apple.", UsageTrans: "Je mange une pomme fraîche." },
    Spanish: { Word: "Apple", Meaning: "Manzana", Phonetic: "/ˈæpəl/", Usage: "I eat a fresh apple.", UsageTrans: "Como una manzana fresca." },
    Turkish: { Word: "Apple", Meaning: "Elma", Phonetic: "/ˈæpəl/", Usage: "I eat a fresh apple.", UsageTrans: "Taze bir elma yerim." },
    Japanese: { Word: "Apple", Meaning: "リンゴ (Ringo)", Phonetic: "/ˈæpəl/", Usage: "I eat a fresh apple.", UsageTrans: "私は新鮮なリンゴを食べます。" },
    Korean: { Word: "Apple", Meaning: "사과 (Sagwa)", Phonetic: "/ˈæpəl/", Usage: "I eat a fresh apple.", UsageTrans: "나는 신선한 사과를 먹는다." }
};

const SYSTEM_BOOK_FIELDS = [
    "Artificial Intelligence", "Quantum Computing", "Cosmology & Space-Time", "Advanced Neurobiology", 
    "Behavioral Micro-Economics", "Stoic Mental Resilience", "High-Street Architectural Design",
    "Game Engine Physics", "World History Matrix", "Cybersecurity Strategy", "Fintech Cryptography"
];

// --- INITIALIZATION HOOK ---
document.addEventListener("DOMContentLoaded", () => {
    loadProgressFromStorage();
    registerAuthenticationEngine();
    registerGlobalNavigationHierarchies();
    registerAICoreModules();
    registerEnglishModuleFlows();
    registerArcadeSuiteEngines();
    registerNeuroSyncWorkspace();
});

function loadProgressFromStorage() {
    const rawData = localStorage.getItem(STORAGE_SESSION_KEY);
    if (rawData) {
        try {
            appState = JSON.parse(rawData);
            if (appState.activeUser) {
                transitionToApplicationViewport();
            }
        } catch (e) {
            console.error("Storage corrupt. Resetting session parameters.", e);
        }
    }
}

function saveProgressToStorage() {
    localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(appState));
}

function displayToastPopup(text) {
    const toast = document.getElementById("global-toast");
    toast.innerHTML = `<span>🔮</span> ${text}`;
    toast.classList.remove("hidden");
    setTimeout(() => { toast.classList.add("hidden"); }, 4500);
}

// --- AUTHENTICATION FLOW SYSTEM ---
function registerAuthenticationEngine() {
    const tabBtns = document.querySelectorAll(".auth-tab-btn");
    const submitBtn = document.getElementById("auth-submit-btn");
    let currentMode = "login";

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentMode = btn.getAttribute("data-tab");
            submitBtn.innerText = currentMode === "login" ? "Initialize Session" : "Register Structural Profile";
        });
    });

    document.getElementById("auth-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const userValue = document.getElementById("username").value.trim();
        if(userValue) {
            appState.activeUser = userValue;
            if (currentMode === "register") {
                appState.streakCount = 1; // fresh start bonus
                appState.userXp = 100;
                appState.unlockedItemsKeys = [];
            }
            saveProgressToStorage();
            transitionToApplicationViewport();
            displayToastPopup(`Secure link established. Profile: ${userValue}`);
        }
    });

    document.getElementById("logout-btn").addEventListener("click", () => {
        appState.activeUser = null;
        saveProgressToStorage();
        window.location.reload();
    });
}

function transitionToApplicationViewport() {
    document.getElementById("auth-screen").classList.add("hidden");
    document.getElementById("app-wrapper").classList.remove("hidden");
    document.getElementById("dashboard-screen").classList.add("active");
    
    document.getElementById("nav-user").innerText = `👤 ${appState.activeUser}`;
    document.getElementById("welcome-username").innerText = appState.activeUser;
    
    refreshGlobalStatsBarDisplays();
}

function refreshGlobalStatsBarDisplays() {
    document.getElementById("nav-streak").innerText = `${appState.streakCount} Days Streak`;
    document.getElementById("nav-xp").innerText = `${appState.userXp} XP`;
}

// --- HIGHLY FLEXIBLE NAVIGATION HIERARCHY TREE ---
function registerGlobalNavigationHierarchies() {
    // Level 1: Dashboard -> Deep Section Screen Routing
    document.querySelectorAll(".row-trigger").forEach(card => {
        card.addEventListener("click", () => {
            const targetScreenId = card.getAttribute("data-target");
            document.getElementById("dashboard-screen").classList.remove("active");
            document.getElementById("dashboard-screen").classList.add("hidden");
            
            const targetNode = document.getElementById(targetScreenId);
            targetNode.classList.remove("hidden");
            targetNode.classList.add("active");
            
            if (targetScreenId === "sec-cozy-english") renderEnglishSanctuaryModule();
        });
    });

    // Level 2: Section View Screen Back Buttons -> Dashboard Core Route
    document.querySelectorAll(".back-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const screenNode = btn.closest(".sub-screen");
            screenNode.classList.remove("active");
            screenNode.classList.add("hidden");
            
            document.getElementById("dashboard-screen").classList.remove("hidden");
            document.getElementById("dashboard-screen").classList.add("active");
        });
    });

    // Level 3: Inner Core Module Tabs Sub-Triggers
    document.querySelectorAll(".sub-trigger").forEach(card => {
        card.addEventListener("click", () => {
            const currentMenuGrid = card.parentElement;
            const targetSubId = card.getAttribute("data-sub");
            const structuralDisplayBox = currentMenuGrid.nextElementSibling;
            
            currentMenuGrid.classList.add("hidden");
            structuralDisplayBox.classList.remove("hidden");
            
            structuralDisplayBox.querySelectorAll(".sub-view").forEach(v => v.classList.add("hidden"));
            document.getElementById(targetSubId).classList.remove("hidden");
        });
    });

    // Level 4: Inner Core Sub-View back buttons -> Upwards level module view options menu
    document.querySelectorAll(".inner-back-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const structuralDisplayBox = btn.parentElement;
            const menuGridNode = structuralDisplayBox.previousElementSibling;
            
            structuralDisplayBox.classList.add("hidden");
            menuGridNode.classList.remove("hidden");
        });
    });
}

// --- SECTION 1: DETAILED SIMULATED AI CORE FUNCTIONS ---
function registerAICoreModules() {
    // Vision Calorie Core upload hook binding
    bindVisualDropzoneMechanics("calorie-drop", "calorie-input", "calorie-preview");
    document.getElementById("btn-calc-calories").addEventListener("click", () => {
        if(!document.getElementById("calorie-preview").src) return displayToastPopup("Please feed a target image frame into the buffer.");
        const out = document.getElementById("calorie-output");
        out.classList.remove("hidden");
        out.innerHTML = `⚙️ <b>Running neural feature-extraction on plate matrix...</b>`;
        setTimeout(() => {
            out.innerHTML = `<b>🔮 AI Vision Core Analytical Log:</b>\n` +
                          `• Identified Target: Avocado Toast variant topped with Poached Egg & Sesame seeds.\n` +
                          `• Calculated Calorie Volume: <b>425 Kilocalories</b> (High structural precision)\n` +
                          `• Breakdown Matrix: Complex Carbs: 32g | Lipids/Fats: 22g | Pure Proteins: 19g\n` +
                          `• Metabolic Verdict: Excellent nutrient absorption ratio, safe for cognitive endurance focus window cycles.`;
            awardUserExperiencePoints(15);
        }, 1200);
    });

    // Biometric Height core upload hook binding
    bindVisualDropzoneMechanics("height-drop", "height-input", "height-preview");
    document.getElementById("btn-calc-height").addEventListener("click", () => {
        if(!document.getElementById("height-preview").src) return displayToastPopup("Skeletal frame snapshot required to compute indices.");
        const out = document.getElementById("height-output");
        out.classList.remove("hidden");
        out.innerHTML = `⚙️ <b>Mapping skeletal reference keypoints relative to camera focal vector plane...</b>`;
        setTimeout(() => {
            out.innerHTML = `<b>🔮 AI Biometric Diagnostic Matrix:</b>\n` +
                          `• Extrapolated Stature Estimation: <b>182.5 cm</b> (+/- 0.8cm density tracking margin)\n` +
                          `• Shoulder-to-Pelvis Alignment Balance: 98.2% (Excellent structural symmetry)\n` +
                          `• Posture Core Assessment: Clean spine line extension. Zero performance limits noted.`;
            awardUserExperiencePoints(15);
        }, 1400);
    });

    // Generative Fashion Climate logic processing
    document.getElementById("btn-calc-outfit").addEventListener("click", () => {
        const temp = parseFloat(document.getElementById("outfit-temp").value);
        if(isNaN(temp)) return displayToastPopup("Atmospheric temperature metric input mandatory.");
        const out = document.getElementById("outfit-output");
        out.classList.remove("hidden");
        out.innerHTML = `⚙️ <b>Weaving color coordinate matrix strings for climate state: ${temp}°C...</b>`;
        
        setTimeout(() => {
            let layoutProfile = "";
            if(temp < 16) {
                layoutProfile = `• Upper Layer Node: Water-resistant Techwear Windbreaker over Matte Black Merino Wool Base-layer.\n• Lower Layer Node: Heavyweight Indigo Denim Trousers or utility cargo lines.\n• Contrast Accent Harmony: Steel Blue paired with High-Street Cyber Charcoal tones.`;
            } else if (temp <= 26) {
                layoutProfile = `• Upper Layer Node: Breathable Premium Heavyweight Drop-shoulder Off-White Tee.\n• Lower Layer Node: Straight-leg Tailored Pleated Khaki or Slate Chinos.\n• Contrast Accent Harmony: Sand Beige combined beautifully with Dark Lavender minimalist accents.`;
            } else {
                layoutProfile = `• Upper Layer Node: Ultra-light Premium Linen Cuban Collar Shirt in Light Sage.\n• Lower Layer Node: Clean Tailored Minimalist Cotton Casual Shorts.\n• Contrast Accent Harmony: Ivory Pearl paired with Soft Botanical Olive highlights.`;
            }
            out.innerHTML = `<b>🔮 Generative AI Stylist Architect Engine:</b>\n${layoutProfile}`;
            awardUserExperiencePoints(10);
        }, 1000);
    });
}

function bindVisualDropzoneMechanics(dropZoneId, inputId, previewId) {
    const zone = document.getElementById(dropZoneId);
    const input = document.getElementById(inputId);
    const prev = document.getElementById(previewId);

    zone.addEventListener("click", () => input.click());
    zone.addEventListener("dragover", (e) => { e.preventDefault(); zone.style.borderColor = "var(--cyan-neon)"; });
    zone.addEventListener("dragleave", () => { zone.style.borderColor = "rgba(255,255,255,0.08)"; });
    zone.addEventListener("drop", (e) => {
        e.preventDefault();
        zone.style.borderColor = "rgba(255,255,255,0.08)";
        if(e.dataTransfer.files.length) {
            input.files = e.dataTransfer.files;
            processImageSourceToView(input.files[0], prev);
        }
    });
    input.addEventListener("change", () => {
        if(input.files.length) processImageSourceToView(input.files[0], prev);
    });
}

function processImageSourceToView(file, imageTagTarget) {
    const reader = new FileReader();
    reader.onload = (e) => {
        imageTagTarget.src = e.target.result;
        imageTagTarget.classList.remove("hidden");
    };
    reader.readAsDataURL(file);
}

function awardUserExperiencePoints(amount) {
    appState.userXp += amount;
    saveProgressToStorage();
    refreshGlobalStatsBarDisplays();
}

// --- SECTION 2: GRAPHICAL VIRTUAL ROOM & MICRO-LESSON SYSTEM ---
function registerEnglishModuleFlows() {
    // Bind Translation Code Selectors
    document.querySelectorAll(".lang-opt").forEach(btn => {
        btn.addEventListener("click", () => {
            appState.nativeLanguageCode = btn.getAttribute("data-lang");
            saveProgressToStorage();
            renderEnglishSanctuaryModule();
            displayToastPopup(`Translation baseline locked to: ${appState.nativeLanguageCode}`);
        });
    });

    document.getElementById("start-challenge-btn").addEventListener("click", deployInteractiveQuizSequence);
    document.getElementById("mystery-box").addEventListener("click", handleAnimateMysteryBoxSynthesis);
    document.getElementById("claim-reward-btn").addEventListener("click", transferAssetToInventoryState);
}

function renderEnglishSanctuaryModule() {
    refreshVisualSanctuaryRoomCanvas();

    const langView = document.getElementById("lang-select-view");
    const lessonView = document.getElementById("lesson-view");
    const quizView = document.getElementById("quiz-view");
    const rewardView = document.getElementById("reward-view");

    // Hide steps default loop
    [langView, lessonView, quizView, rewardView].forEach(node => node.classList.add("hidden"));

    if (!appState.nativeLanguageCode) {
        langView.classList.remove("hidden");
        return;
    }

    lessonView.classList.remove("hidden");
    
    if(appState.hasFinishedLessonToday) {
        document.getElementById("lesson-carousel").innerHTML = `
            <div class="text-center glass-card" style="border-color: var(--cyan-neon);">
                <p style="color: #fff; font-weight: 700;">✨ Daily Training Pipeline Consolidated</p>
                <p class="subtitle" style="margin-bottom:0;">Your mind is refreshed. Return tomorrow to harvest your next structural virtual room item asset expansion block.</p>
            </div>
        `;
        document.getElementById("start-challenge-btn").classList.add("hidden");
        return;
    }

    // Active lesson block render routine
    const set = VOCABULARY_TRANSLATION_PACKS[appState.nativeLanguageCode] || VOCABULARY_TRANSLATION_PACKS["Arabic"];
    document.getElementById("lesson-carousel").innerHTML = `
        <div class="word-block animate-slide-up">
            <div class="word-title-row">
                <h4>${set.Word}</h4>
                <span class="ipa-tag">${set.Phonetic}</span>
            </div>
            <div class="native-trans-lbl">${set.Meaning}</div>
            <div class="example-container">
                <span class="subtitle" style="text-transform:uppercase; font-size:0.7rem; letter-spacing:1px; display:block;">Context Blueprint Usage</span>
                <em>"${set.Usage}"</em>
                <p class="subtitle" style="margin-top:0.3rem; color: var(--cyan-neon);">${set.UsageTrans}</p>
            </div>
        </div>
    `;
    
    document.getElementById("start-challenge-btn").classList.remove("hidden");
}

function refreshVisualSanctuaryRoomCanvas() {
    const room = document.getElementById("virtual-room");
    const weather = document.getElementById("weather-effect");
    const statusOverlay = document.getElementById("room-status-text");
    const darkMask = document.getElementById("room-dark-mask");
    const chipsContainer = document.getElementById("inventory-chips-box");

    // Reset item active classes across graphic layer slots first
    document.querySelectorAll(".room-layer-slot").forEach(slot => slot.classList.remove("active"));
    chipsContainer.innerHTML = "";

    // Count unlocked assets proportion
    const currentUnlockedCount = appState.unlockedItemsKeys.length;
    document.getElementById("room-items-count").innerText = `${currentUnlockedCount} / 10 Items`;

    // Process Checklist Chips UI Interface log
    Object.keys(SANCTUARY_ITEMS_MAP).forEach(key => {
        const isUnlocked = appState.unlockedItemsKeys.includes(key);
        const itemInfo = SANCTUARY_ITEMS_MAP[key];
        
        // Render item slot visually into grid canvas if user holds it
        if (isUnlocked) {
            const slotNode = document.getElementById(`layer-${key}`);
            if (slotNode) slotNode.classList.add("active");
        }

        const chip = document.createElement("div");
        chip.className = `inv-chip ${isUnlocked ? 'unlocked' : ''}`;
        chip.innerText = `${isUnlocked ? '✅' : '🔒'} ${itemInfo.name}`;
        chipsContainer.appendChild(chip);
    });

    // Check Streak broken state constraints
    if (appState.streakCount === 0) {
        room.classList.add("room-sad");
        weather.className = "weather-layer weather-rainy-storm";
        statusOverlay.innerText = "🚨 Streak Broken. Environment dark, storming and cold. Finish a lesson to repair.";
        statusOverlay.classList.remove("hidden");
        return;
    }

    // Healthy operating mode parameters
    room.classList.remove("room-sad");
    weather.className = "weather-layer";
    statusOverlay.classList.add("hidden");

    if (currentUnlockedCount === 0) {
        statusOverlay.innerText = "Empty Sanctuary Base. Complete your validation quiz above to drop your first item.";
        statusOverlay.classList.remove("hidden");
    }
}

let evaluationTimerRef = null;
function deployInteractiveQuizSequence() {
    document.getElementById("lesson-view").classList.add("hidden");
    document.getElementById("quiz-view").classList.remove("hidden");

    const set = VOCABULARY_TRANSLATION_PACKS[appState.nativeLanguageCode] || VOCABULARY_TRANSLATION_PACKS["Arabic"];
    const questionContainer = document.getElementById("quiz-question-box");
    const choicesContainer = document.getElementById("quiz-options");

    questionContainer.innerHTML = `Identify the translation value that perfectly maps to the targeted concept: <span class="cyan-txt" style="font-weight:800;">"${set.Word}"</span>`;
    
    const pool = [set.Meaning, "Cyber Shield Core", "Metabolic Variable", "Subterranean Network Grid"];
    pool.sort(() => Math.random() - 0.5);

    choicesContainer.innerHTML = "";
    pool.forEach(choice => {
        const optionBtn = document.createElement("button");
        optionBtn.className = "btn btn-outline full-w";
        optionBtn.innerText = choice;
        optionBtn.addEventListener("click", () => evaluateSelectedQuizAnswer(choice === set.Meaning));
        choicesContainer.appendChild(optionBtn);
    });

    // Fire 20s Countdown sequence parameters
    let timeRemaining = 20.00;
    const progressFill = document.getElementById("quiz-progress");
    const clockNode = document.getElementById("quiz-timer");
    
    progressFill.style.width = "100%";
    clockNode.innerText = `${timeRemaining.toFixed(2)}s`;

    clearInterval(evaluationTimerRef);
    evaluationTimerRef = setInterval(() => {
        timeRemaining -= 0.1;
        clockNode.innerText = `${Math.max(0, timeRemaining).toFixed(2)}s`;
        progressFill.style.width = `${(timeRemaining / 20) * 100}%`;

        if(timeRemaining <= 0) {
            clearInterval(evaluationTimerRef);
            evaluateSelectedQuizAnswer(false); // Timeout failed execution
        }
    }, 100);
}

function evaluateSelectedQuizAnswer(isSuccessful) {
    clearInterval(evaluationTimerRef);
    if (!isSuccessful) {
        displayToastPopup("❌ Verification failed or time ran out. Re-read lesson blueprint data frames.");
        renderEnglishSanctuaryModule();
        return;
    }

    // Success flow loop execution parameters
    appState.streakCount++;
    appState.hasFinishedLessonToday = true;
    awardUserExperiencePoints(50);

    document.getElementById("quiz-view").classList.add("hidden");
    document.getElementById("reward-view").classList.remove("hidden");

    // Reset reward element view nodes
    const box = document.getElementById("mystery-box");
    box.className = "box-3d-asset";
    box.style.opacity = "1";
    document.getElementById("claim-reward-btn").classList.add("hidden");
    document.getElementById("reward-status-title").innerText = "Challenge Authorization Verified!";
    
    pendingSynthesisAssetKey = null;
}

let pendingSynthesisAssetKey = null;
function handleAnimateMysteryBoxSynthesis() {
    const box = document.getElementById("mystery-box");
    if (box.classList.contains("box-opening-shake")) return;

    box.classList.add("box-opening-shake");

    setTimeout(() => {
        // Collect list of items yet to be unlocked by user
        const lockedKeys = Object.keys(SANCTUARY_ITEMS_MAP).filter(k => !appState.unlockedItemsKeys.includes(k));
        
        if (lockedKeys.length === 0) {
            // User unlocked everything loop override
            document.getElementById("reward-status-title").innerHTML = `🎉 All Room Blueprints Complete! <span class="tier-legendary">+500 XP Energy Core Burst Granted!</span>`;
            awardUserExperiencePoints(500);
            document.getElementById("claim-reward-btn").classList.remove("hidden");
            return;
        }

        // Random asset assignment loop from locked list arrays
        pendingSynthesisAssetKey = lockedKeys[Math.floor(Math.random() * lockedKeys.length)];
        const unlockedItemMeta = SANCTUARY_ITEMS_MAP[pendingSynthesisAssetKey];

        const titleBox = document.getElementById("reward-status-title");
        titleBox.innerHTML = `Synthesized Component: <span class="tier-${unlockedItemMeta.rarity}">${unlockedItemMeta.name}</span> <span class="badge-pro" style="background:var(--cyan-neon); color:#000;">${unlockedItemMeta.rarity.toUpperCase()}</span>`;
        
        document.getElementById("claim-reward-btn").classList.remove("hidden");
    }, 800);
}

function transferAssetToInventoryState() {
    if (pendingSynthesisAssetKey) {
        appState.unlockedItemsKeys.push(pendingSynthesisAssetKey);
        saveProgressToStorage();
        displayToastPopup(`Asset successfully deployed to layer: [${pendingSynthesisAssetKey.toUpperCase()}]`);
        pendingSynthesisAssetKey = null;
    }
    renderEnglishSanctuaryModule();
}

// --- SECTION 3: GAMIFIED STUDY & PLAYGROUND ARCADE ---
function registerArcadeSuiteEngines() {
    initFocusPomodoroEngine();
    initSlidingPuzzleGame();
    initProgressiveMathMatrix();
    initBookSuggestionPipeline();
}

// 1. Pomodoro Logic
let pomoIntervalTimer = null;
let pomoSecondsLeft = 25 * 60;
let isPomoActive = false;
let currentPomoMode = "Focus";

function initFocusPomodoroEngine() {
    const display = document.getElementById("pomo-timer");
    const start = document.getElementById("pomo-start");
    const pause = document.getElementById("pomo-pause");
    const reset = document.getElementById("pomo-reset");
    const statusTitle = document.getElementById("pomo-status");

    function renderTimerClock() {
        const m = Math.floor(pomoSecondsLeft / 60).toString().padStart(2, '0');
        const s = (pomoSecondsLeft % 60).toString().padStart(2, '0');
        display.innerText = `${m}:${s}`;
    }

    start.addEventListener("click", () => {
        if(isPomoActive) return;
        isPomoActive = true;
        pomoIntervalTimer = setInterval(() => {
            pomoSecondsLeft--;
            renderTimerClock();
            if(pomoSecondsLeft <= 0) {
                clearInterval(pomoIntervalTimer);
                isPomoActive = false;
                if(currentPomoMode === "Focus") {
                    displayToastPopup("Focus interval absolute. Transitioning to Recovery Phase.");
                    currentPomoMode = "Break";
                    pomoSecondsLeft = 5 * 60;
                    statusTitle.innerText = "Recovery Break Mode";
                    statusTitle.className = "pomo-mode-title cyan-txt";
                    awardUserExperiencePoints(100);
                } else {
                    displayToastPopup("Recovery phase expired. Initializing Deep Work core pipelines.");
                    currentPomoMode = "Focus";
                    pomoSecondsLeft = 25 * 60;
                    statusTitle.innerText = "Deep Focus Session";
                    statusTitle.className = "pomo-mode-title purple-txt";
                }
                renderTimerClock();
            }
        }, 1000);
    });

    pause.addEventListener("click", () => { clearInterval(pomoIntervalTimer); isPomoActive = false; });
    reset.addEventListener("click", () => {
        clearInterval(pomoIntervalTimer);
        isPomoActive = false;
        currentPomoMode = "Focus";
        pomoSecondsLeft = 25 * 60;
        statusTitle.innerText = "Deep Focus Session";
        statusTitle.className = "pomo-mode-title";
        renderTimerClock();
    });
}

// 2. Sliding Puzzle Logic Engine
let puzzleInternalStateArray = [];
function initSlidingPuzzleGame() {
    document.getElementById("puzzle-skip").addEventListener("click", () => {
        appState.slidingPuzzleLevel++;
        saveProgressToStorage();
        constructSlidingPuzzleMatrixCanvas();
    });
    constructSlidingPuzzleMatrixCanvas();
}

function constructSlidingPuzzleMatrixCanvas() {
    const grid = document.getElementById("puzzle-grid");
    const lbl = document.getElementById("puzzle-stage");
    
    let matrixDimension = 3; // 3x3 default baseline configuration
    if (appState.slidingPuzzleLevel > 2) matrixDimension = 4; // ramp scale higher automatically
    if (appState.slidingPuzzleLevel > 6) matrixDimension = 5;

    lbl.innerText = `Current Level: Stage ${appState.slidingPuzzleLevel} (${matrixDimension}x${matrixDimension} Grid)`;
    grid.style.gridTemplateColumns = `repeat(${matrixDimension}, 1fr)`;
    
    const elementsSumCount = matrixDimension * matrixDimension;
    puzzleInternalStateArray = [];
    
    for(let i = 1; i < elementsSumCount; i++) puzzleInternalStateArray.push(i);
    puzzleInternalStateArray.push(""); // The blank slot value tracking reference node

    // Safe random shuffle sorting
    puzzleInternalStateArray.sort(() => Math.random() - 0.5);

    drawPuzzleGridInterfaceCells(matrixDimension);
}

function drawPuzzleGridInterfaceCells(dimension) {
    const grid = document.getElementById("puzzle-grid");
    grid.innerHTML = "";

    puzzleInternalStateArray.forEach((val, idx) => {
        const cellNode = document.createElement("div");
        cellNode.className = `puzzle-cell ${val === "" ? 'empty' : ''}`;
        cellNode.innerText = val;
        cellNode.addEventListener("click", () => handlePuzzleCellClickTranslation(idx, dimension));
        grid.appendChild(cellNode);
    });
}

function handlePuzzleCellClickTranslation(clickedIndex, dimension) {
    const blankIndex = puzzleInternalStateArray.indexOf("");
    
    const rowClicked = Math.floor(clickedIndex / dimension), colClicked = clickedIndex % dimension;
    const rowBlank = Math.floor(blankIndex / dimension), colBlank = blankIndex % dimension;
    
    const orthogonalDistance = Math.abs(rowClicked - rowBlank) + Math.abs(colClicked - colBlank);
    if(orthogonalDistance === 1) {
        // Carry out matrix block swapping exchange sequence loop elements
        puzzleInternalStateArray[blankIndex] = puzzleInternalStateArray[clickedIndex];
        puzzleInternalStateArray[clickedIndex] = "";
        drawPuzzleGridInterfaceCells(dimension);
        verifySlidingPuzzleResolutionState(dimension);
    }
}

function verifySlidingPuzzleResolutionState(dimension) {
    const totalCount = puzzleInternalStateArray.length;
    for(let i = 0; i < totalCount - 1; i++) {
        if(puzzleInternalStateArray[i] !== i + 1) return; // Sequence array divergence found
    }
    
    displayToastPopup(`🧩 Matrix alignment absolute! Level ${appState.slidingPuzzleLevel} cleared.`);
    appState.slidingPuzzleLevel++;
    awardUserExperiencePoints(75);
    saveProgressToStorage();
    setTimeout(constructSlidingPuzzleMatrixCanvas, 800);
}

// 3. Progressive Mathematical Equation Nodes Tracker
function initProgressiveMathMatrix() {
    document.getElementById("math-skip").addEventListener("click", () => {
        appState.mathProblemIndex++;
        saveProgressToStorage();
        spinProgressiveMathChallengeNode();
    });
    spinProgressiveMathChallengeNode();
}

function spinProgressiveMathChallengeNode() {
    document.getElementById("math-level").innerText = `Node Index: ${appState.mathProblemIndex} / 2500`;
    
    const questionText = document.getElementById("math-question");
    const optionsGrid = document.getElementById("math-options");

    // Compute computational equation weight curve parameters based on structural progress level indexes
    const modularCurveWeight = Math.floor(appState.mathProblemIndex / 4) + 2;
    const factorX = Math.floor(Math.random() * modularCurveWeight * 6) + 4;
    const factorY = Math.floor(Math.random() * modularCurveWeight * 4) + 2;

    let targetAnswer = 0;
    let operatorSign = "+";

    if(appState.mathProblemIndex % 3 === 0) {
        operatorSign = "×";
        targetAnswer = factorX * factorY;
    } else if (appState.mathProblemIndex % 2 === 0) {
        operatorSign = "-";
        targetAnswer = (factorX + factorY) - factorY;
    } else {
        targetAnswer = factorX + factorY;
    }

    questionText.innerHTML = `Compute Expression: <span class="gradient-text" style="font-weight:800;">${factorX} ${operatorSign} ${factorY}</span>`;

    const generatedVariationsPool = [
        targetAnswer, 
        targetAnswer + Math.floor(Math.random() * 5) + 1, 
        targetAnswer - Math.floor(Math.random() * 4) - 1
    ];
    // Strip duplicate values
    const uniquelyCleanPool = [...new Set(generatedVariationsPool)].sort(() => Math.random() - 0.5);

    optionsGrid.innerHTML = "";
    uniquelyCleanPool.forEach(choiceValue => {
        const choiceBtn = document.createElement("button");
        choiceBtn.className = "btn btn-outline full-w";
        choiceBtn.innerText = choiceValue;
        choiceBtn.addEventListener("click", () => {
            if(parseInt(choiceBtn.innerText) === targetAnswer) {
                displayToastPopup("⚡ Computational equation response validated.");
                appState.mathProblemIndex++;
                awardUserExperiencePoints(20);
                saveProgressToStorage();
                spinProgressiveMathChallengeNode();
            } else {
                displayToastPopup("❌ Mathematical divergence logic error. Recalibrate operations.");
            }
        });
        optionsGrid.appendChild(choiceBtn);
    });
}

// 4. Curated Reading Suggestion Systems Processing Modules
function initBookSuggestionPipeline() {
    const container = document.getElementById("book-fields-container");
    container.innerHTML = "";

    SYSTEM_BOOK_FIELDS.forEach(field => {
        const chipNode = document.createElement("div");
        chipNode.className = "field-chip";
        chipNode.innerText = field;
        chipNode.addEventListener("click", () => chipNode.classList.toggle("selected"));
        container.appendChild(chipNode);
    });

    document.getElementById("btn-generate-books").addEventListener("click", () => {
        const selected = container.querySelectorAll(".field-chip.selected");
        if(selected.length < 1 || selected.length > 5) {
            return displayToastPopup("Isolate vectors between 1 and 5 target fields tightly.");
        }

        const subjectsArray = Array.from(selected).map(c => c.innerText);
        const out = document.getElementById("book-output");
        
        out.classList.remove("hidden");
        out.innerHTML = `⚙️ <b>Compiling cross-domain literary reference matrices across data stores...</b>`;

        setTimeout(() => {
            out.innerHTML = `<b>🔮 AI Curated Custom Literature Route Plan:</b>\n` +
                          `Interests Axis Intersect: [${subjectsArray.join(" • ")}]\n\n` +
                          `📖 1. <b>"The Integrated Horizon Mechanics"</b> — High precision strategic manual detailing how systemic principles within <i>${subjectsArray[0]}</i> guide modern optimizations.\n\n` +
                          `📖 2. <b>"Sovereign Nodes & Paradigms"</b> — A holistic advanced masterwork addressing developmental pipelines for professional scaling in <i>${subjectsArray[subjectsArray.length - 1]}</i> systems.`;
            awardUserExperiencePoints(30);
        }, 1300);
    });
}

// --- SECTION 4: WEB AUDIO API INTERACTIVE SYNTHESIZER WORKSPACE ---
let webAudioEngineCtx = null;
let masterOscillatorA = null;
let masterOscillatorB = null;
let syntheticRainBufferNode = null;

let isBinauralActive = false;
let isSyntheticRainActive = false;

function registerNeuroSyncWorkspace() {
    document.getElementById("binaural-toggle").addEventListener("click", toggleBinauralOscillatorFrequencies);
    document.getElementById("rain-toggle").addEventListener("click", toggleSyntheticRainCloudBuffer);
    
    document.getElementById("btn-optimize-neuro").addEventListener("click", () => {
        const log = document.getElementById("neuro-feedback");
        log.classList.remove("hidden");
        log.innerHTML = `⚙️ <b>Re-balancing frequency synthesis waves against fatigue threshold metrics...</b>`;
        
        setTimeout(() => {
            document.getElementById("metric-focus").style.width = "98%";
            document.getElementById("txt-focus-metric").innerText = "98%";
            document.getElementById("metric-fatigue").style.width = "5%";
            document.getElementById("txt-fatigue-metric").innerText = "5%";
            
            log.innerHTML = `<b>✨ Synthesis Core Recalibrated Smoothly:</b>\nAlpha target waves locked. Ambient noise background signal compressed to maximize long-form spatial working memory retention focus fields.`;
            awardUserExperiencePoints(40);
        }, 1200);
    });
}

function establishAudioContextSafety() {
    if (!webAudioEngineCtx) {
        webAudioEngineCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function toggleBinauralOscillatorFrequencies() {
    establishAudioContextSafety();
    const triggerBtn = document.getElementById("binaural-toggle");

    if (isBinauralActive) {
        if(masterOscillatorA) masterOscillatorA.stop();
        if(masterOscillatorB) masterOscillatorB.stop();
        isBinauralActive = false;
        triggerBtn.innerText = "Initialize Wave";
        triggerBtn.classList.remove("btn-primary");
    } else {
        const dualChannelMerger = webAudioEngineCtx.createChannelMerger(2);
        
        // Left Node Oscillator Channel (200Hz sine baseline frequency wave)
        masterOscillatorA = webAudioEngineCtx.createOscillator();
        masterOscillatorA.type = "sine";
        masterOscillatorA.frequency.value = 200;
        
        const outputVolumeGainL = webAudioEngineCtx.createGain();
        outputVolumeGainL.gain.value = 0.06; // ultra safe volume floor comfort level
        
        masterOscillatorA.connect(outputVolumeGainL);
        outputVolumeGainL.connect(dualChannelMerger, 0, 0);

        // Right Node Oscillator Channel (210Hz focus gap wave to induce 10Hz Alpha entrainment states)
        masterOscillatorB = webAudioEngineCtx.createOscillator();
        masterOscillatorB.type = "sine";
        masterOscillatorB.frequency.value = 210;
        
        const outputVolumeGainR = webAudioEngineCtx.createGain();
        outputVolumeGainR.gain.value = 0.06;
        
        masterOscillatorB.connect(outputVolumeGainR);
        outputVolumeGainR.connect(dualChannelMerger, 0, 1);

        dualChannelMerger.connect(webAudioEngineCtx.destination);

        masterOscillatorA.start();
        masterOscillatorB.start();
        
        isBinauralActive = true;
        triggerBtn.innerText = "Shutdown Wave 🎧";
        triggerBtn.className = "btn btn-sm btn-primary";
        displayToastPopup("Alpha frequency tracking operational. Connect headphones for spatial insulation separation.");
    }
}

function toggleSyntheticRainCloudBuffer() {
    establishAudioContextSafety();
    const triggerBtn = document.getElementById("rain-toggle");

    if (isSyntheticRainActive) {
        if(syntheticRainBufferNode) syntheticRainBufferNode.stop();
        isSyntheticRainActive = false;
        triggerBtn.innerText = "Initialize Ambient";
        triggerBtn.classList.remove("btn-primary");
    } else {
        // Create 2 full seconds of un-interrupted randomized sound wave values procedurally
        const totalSamplesBufferLength = webAudioEngineCtx.sampleRate * 2;
        const soundBufferObj = webAudioEngineCtx.createBuffer(1, totalSamplesBufferLength, webAudioEngineCtx.sampleRate);
        const dataArrayChannelReference = soundBufferObj.getChannelData(0);
        
        for (let i = 0; i < totalSamplesBufferLength; i++) {
            dataArrayChannelReference[i] = Math.random() * 2 - 1; // Pure White Random Noise generation parameters
        }

        syntheticRainBufferNode = webAudioEngineCtx.createBufferSource();
        syntheticRainBufferNode.buffer = soundBufferObj;
        syntheticRainBufferNode.loop = true;

        // Route noise data layers directly through custom architectural filters to morph output into realistic storm sounds
        const dynamicCozyLowpassFilter = webAudioEngineCtx.createBiquadFilter();
        dynamicCozyLowpassFilter.type = "lowpass";
        dynamicCozyLowpassFilter.frequency.value = 400; // block high static frequencies

        const gainVolumeController = webAudioEngineCtx.createGain();
        gainVolumeController.gain.value = 0.22;

        syntheticRainBufferNode.connect(dynamicCozyLowpassFilter);
        dynamicCozyLowpassFilter.connect(gainVolumeController);
        gainVolumeController.connect(webAudioEngineCtx.destination);

        syntheticRainBufferNode.start();
        isSyntheticRainActive = true;
        triggerBtn.innerText = "Shutdown Ambient 🌧️";
        triggerBtn.className = "btn btn-sm btn-primary";
    }
}