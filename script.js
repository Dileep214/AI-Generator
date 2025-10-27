// AI Assistant Application
// Professional Resume Builder, Email Writer & Interview Helper

class AIAssistant {
    constructor() {
        this.currentTab = 'resume';
        this.loadingOverlay = document.getElementById('loading-overlay');
        this.currentSection = 1;
        this.totalSections = 4;
        
        // Performance optimizations
        this.cache = new Map();
        this.debounceTimers = new Map();
        this.animationFrame = null;
        this.isGenerating = false;
        
        this.init();
    }

    init() {
        this.enablePerformanceMode();
        this.setupEventListeners();
        this.loadFromLocalStorage();
        
        // Ensure resume tab is active by default
        this.showTab('resume');
        
        // Optimized initialization
        this.initializeUI();
        this.setupFormNavigation();
        this.showSection(1); // Show the first section by default
        this.updateProgressBar();
        this.addDynamicStyling();
    }
    
    initializeUI() {
        if (!this.perfMode) {
            this.addScrollAnimations();
            this.addHoverEffects();
            this.initializeParticles();
        } else {
            // Render elements without animations in perf mode
            const elements = document.querySelectorAll('.form-group, .output-container, .resume-section, .interview-qa');
            elements.forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'none';
            });
        }
        this.addFormFieldAnimations();
    }

    enablePerformanceMode() {
        const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '');
        const lowMemory = navigator.deviceMemory && navigator.deviceMemory <= 4;
        const isSlowConnection = navigator.connection && navigator.connection.effectiveType && 
                                ['slow-2g', '2g', '3g'].includes(navigator.connection.effectiveType);
        
        this.perfMode = prefersReduced || isMobile || lowMemory || isSlowConnection;
        
        if (this.perfMode) {
            document.body.classList.add('perf-mode');
            // Disable heavy animations and effects
            this.disableHeavyAnimations();
        }
    }
    
    disableHeavyAnimations() {
        const style = document.createElement('style');
        style.textContent = `
            .perf-mode * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
            .perf-mode .particle {
                display: none !important;
            }
        `;
        document.head.appendChild(style);
    }

    setupFormNavigation() {
        // Form section navigation
        const nextBtn = document.getElementById('next-section');
        const prevBtn = document.getElementById('prev-section');

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (this.currentSection < this.totalSections) {
                    this.showSection(this.currentSection + 1);
                }
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (this.currentSection > 1) {
                    this.showSection(this.currentSection - 1);
                }
            });
        }

        // Step navigation (stations)
        document.querySelectorAll('.station').forEach(station => {
            station.addEventListener('click', (e) => {
                const sectionNum = parseInt(station.dataset.step);
                if (sectionNum) {
                    this.showSection(sectionNum);
                }
            });
        });

        // Real-time skills preview
        const skillsInput = document.getElementById('skills');
        if (skillsInput) {
            skillsInput.addEventListener('input', () => {
                this.updateSkillsPreview();
            });
        }
    }

    showSection(sectionNum) {
        // Hide all sections
        document.querySelectorAll('.form-section').forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.querySelector(`[data-section="${sectionNum}"]`);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionNum;
            this.updateProgressBar();
            this.updateNavigationButtons();

            // Add visual feedback
            this.animateSectionChange(sectionNum);
        }
    }

    animateSectionChange(sectionNum) {
        const stations = document.querySelectorAll('.station');
        stations.forEach((station, index) => {
            const stepNum = index + 1;
            station.classList.remove('active', 'completed');

            if (stepNum < sectionNum) {
                station.classList.add('completed');
            } else if (stepNum === sectionNum) {
                station.classList.add('active');
            }
        });
    }

    updateProgressBar() {
        const progressFill = document.getElementById('resume-progress');
        if (progressFill) {
            const percentage = (this.currentSection / this.totalSections) * 100;
            progressFill.style.width = `${percentage}%`;
        }
    }

    updateNavigationButtons() {
        const nextBtn = document.getElementById('next-section');
        const prevBtn = document.getElementById('prev-section');

        if (nextBtn) {
            if (this.currentSection >= this.totalSections) {
                nextBtn.style.opacity = '0.3';
                nextBtn.style.cursor = 'not-allowed';
                nextBtn.disabled = true;
            } else {
                nextBtn.style.opacity = '1';
                nextBtn.style.cursor = 'pointer';
                nextBtn.disabled = false;
            }
        }

        if (prevBtn) {
            if (this.currentSection <= 1) {
                prevBtn.style.opacity = '0.3';
                prevBtn.style.cursor = 'not-allowed';
                prevBtn.disabled = true;
            } else {
                prevBtn.style.opacity = '1';
                prevBtn.style.cursor = 'pointer';
                prevBtn.disabled = false;
            }
        }
    }

    updateSkillsPreview() {
        const skillsInput = document.getElementById('skills');
        const skillsPreview = document.getElementById('skills-preview');
        const skillTags = document.getElementById('skill-tags');

        if (skillsInput && skillTags) {
            const skillsText = skillsInput.value.trim();

            if (skillsText) {
                const skills = skillsText.split(',').filter(skill => skill.trim());

                skillTags.innerHTML = skills.map(skill => {
                    const trimmedSkill = skill.trim();
                    return `<span class="skill-tag futuristic-tag">${trimmedSkill}</span>`;
                }).join('');

                skillsPreview.style.display = 'block';
                skillsPreview.style.animation = 'fadeIn 0.3s ease';
            } else {
                skillTags.innerHTML = '';
                skillsPreview.style.display = 'none';
            }
        }
    }

    addDynamicStyling() {
        // Add futuristic CSS dynamically
        const futuristicCSS = `
            <style>
                /* Cyber/Neural Header */
                .cyber-header {
                    text-align: center;
                    margin-bottom: 40px;
                    padding: 20px;
                    background: rgba(0, 0, 0, 0.2);
                    backdrop-filter: blur(20px);
                    border-radius: 15px;
                    border: 1px solid rgba(0, 212, 255, 0.3);
                    position: relative;
                    overflow: hidden;
                }

                .cyber-grid {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-image: 
                        repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 212, 255, 0.03) 2px, rgba(0, 212, 255, 0.03) 4px),
                        repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0, 212, 255, 0.03) 2px, rgba(0, 212, 255, 0.03) 4px);
                    opacity: 0.5;
                }

                .cyber-title {
                    font-size: 2.5rem;
                    font-weight: 900;
                    margin-bottom: 20px;
                    position: relative;
                    z-index: 1;
                }

                .cyber-text {
                    background: linear-gradient(135deg, #00d4ff, #ff006e);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    text-shadow: 0 0 30px rgba(0, 212, 255, 0.5);
                    animation: cyberGlow 3s ease-in-out infinite;
                }

                @keyframes cyberGlow {
                    0%, 100% { filter: drop-shadow(0 0 10px rgba(0, 212, 255, 0.5)); }
                    50% { filter: drop-shadow(0 0 30px rgba(0, 212, 255, 1)); }
                }

                .cyber-separator {
                    color: rgba(0, 212, 255, 0.8);
                    margin: 0 15px;
                    animation: separatorPulse 2s ease-in-out infinite;
                }

                @keyframes separatorPulse {
                    0%, 100% { opacity: 0.5; }
                    50% { opacity: 1; }
                }

                .cyber-underline {
                    height: 3px;
                    width: 100%;
                    background: linear-gradient(90deg, transparent, #00d4ff, transparent);
                    margin-top: 10px;
                    animation: underlineGlow 2s ease-in-out infinite;
                }

                @keyframes underlineGlow {
                    0%, 100% { opacity: 0.5; transform: scaleX(0.8); }
                    50% { opacity: 1; transform: scaleX(1); }
                }

                .cyber-stats {
                    display: flex;
                    justify-content: center;
                    gap: 30px;
                    flex-wrap: wrap;
                    margin-top: 20px;
                }

                .stat-hologram {
                    text-align: center;
                    padding: 15px 25px;
                    background: rgba(0, 0, 0, 0.3);
                    border-radius: 10px;
                    border: 1px solid rgba(0, 212, 255, 0.2);
                    min-width: 120px;
                    transition: all 0.3s ease;
                }

                .stat-hologram:hover {
                    border-color: rgba(0, 212, 255, 0.5);
                    box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
                    transform: translateY(-5px);
                }

                .stat-value {
                    display: block;
                    font-size: 2rem;
                    font-weight: 800;
                    color: #00d4ff;
                    margin-bottom: 5px;
                    text-shadow: 0 0 20px rgba(0, 212, 255, 0.8);
                    animation: statValueFloat 2s ease-in-out infinite;
                }

                @keyframes statValueFloat {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-3px); }
                }

                .stat-label {
                    display: block;
                    font-size: 0.85rem;
                    color: rgba(255, 255, 255, 0.7);
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                /* Futuristic Resume Form Styling */
                .futuristic-title {
                    font-size: 2.5rem;
                    font-weight: 800;
                    background: linear-gradient(135deg, #00d4ff 0%, #090979 50%, #ff006e 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    margin-bottom: 40px;
                    text-align: center;
                    position: relative;
                    text-shadow: 0 0 40px rgba(0, 212, 255, 0.3);
                    animation: titlePulse 3s ease-in-out infinite;
                }

                @keyframes titlePulse {
                    0%, 100% {
                        text-shadow: 0 0 40px rgba(0, 212, 255, 0.3), 0 0 80px rgba(0, 212, 255, 0.2);
                        transform: scale(1);
                    }
                    50% {
                        text-shadow: 0 0 60px rgba(0, 212, 255, 0.6), 0 0 120px rgba(0, 212, 255, 0.4);
                        transform: scale(1.02);
                    }
                }

                .title-glow {
                    font-size: 2rem;
                    animation: glowPulse 2s ease-in-out infinite;
                    filter: drop-shadow(0 0 20px currentColor);
                }

                @keyframes glowPulse {
                    0%, 100% { opacity: 0.7; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.2); }
                }

                .form-container {
                    background: rgba(0, 0, 0, 0.1);
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(0, 212, 255, 0.2);
                    border-radius: 20px;
                    padding: 30px;
                    margin-bottom: 40px;
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(0, 212, 255, 0.1);
                    position: relative;
                    overflow: hidden;
                }

                .form-container::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 2px;
                    background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.8), transparent);
                    animation: scanLine 4s ease-in-out infinite;
                }

                @keyframes scanLine {
                    0%, 100% { transform: translateX(-100%); }
                    50% { transform: translateX(100%); }
                }

                /* Progress Bar */
                .form-progress {
                    margin-bottom: 40px;
                    position: relative;
                }

                .progress-bar {
                    height: 6px;
                    background: rgba(0, 212, 255, 0.1);
                    border-radius: 3px;
                    overflow: hidden;
                    margin-bottom: 15px;
                    position: relative;
                }

                .progress-fill {
                    height: 100%;
                    background: linear-gradient(90deg, #00d4ff, #ff006e);
                    border-radius: 3px;
                    width: 25%;
                    transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
                    box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
                }

                .progress-steps {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .step {
                    font-size: 0.85rem;
                    font-weight: 600;
                    color: rgba(255, 255, 255, 0.6);
                    padding: 8px 15px;
                    border-radius: 20px;
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    cursor: pointer;
                    position: relative;
                    overflow: hidden;
                }

                .step::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
                    transition: left 0.5s ease;
                }

                .step:hover::before {
                    left: 100%;
                }

                .step.active {
                    background: linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(255, 0, 110, 0.2));
                    color: white;
                    border-color: rgba(0, 212, 255, 0.3);
                    box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
                    transform: translateY(-2px);
                }

                .step.completed {
                    background: linear-gradient(135deg, #10b981, #059669);
                    color: white;
                    border-color: #10b981;
                    box-shadow: 0 0 15px rgba(16, 185, 129, 0.3);
                }

                /* Neural Progress Elements */
                .neural-container {
                    position: relative;
                }

                .neural-circuit {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    pointer-events: none;
                    opacity: 0.1;
                }

                .circuit-node {
                    position: absolute;
                    width: 8px;
                    height: 8px;
                    background: #00d4ff;
                    border-radius: 50%;
                    box-shadow: 0 0 10px #00d4ff;
                }

                .circuit-line {
                    position: absolute;
                    height: 2px;
                    background: linear-gradient(90deg, transparent, #00d4ff, transparent);
                    animation: circuitFlow 2s ease-in-out infinite;
                }

                @keyframes circuitFlow {
                    0%, 100% { opacity: 0.3; }
                    50% { opacity: 1; }
                }

                .neural-progress {
                    margin-bottom: 40px;
                }

                .progress-rail {
                    position: relative;
                    height: 6px;
                    background: rgba(0, 212, 255, 0.1);
                    border-radius: 3px;
                    overflow: hidden;
                    margin-bottom: 20px;
                }

                .progress-energy {
                    height: 100%;
                    background: linear-gradient(90deg, #00d4ff, #ff006e);
                    border-radius: 3px;
                    transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
                    box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
                    width: 25%;
                }

                .progress-particles {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                }

                .progress-particles .particle {
                    position: absolute;
                    top: 50%;
                    width: 4px;
                    height: 4px;
                    background: white;
                    border-radius: 50%;
                    transform: translateY(-50%);
                    animation: particleFloat 3s ease-in-out infinite;
                }

                .progress-stations {
                    display: flex;
                    justify-content: space-between;
                    gap: 10px;
                }

                .station {
                    flex: 1;
                    position: relative;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .station-core {
                    width: 40px;
                    height: 40px;
                    border: 2px solid rgba(0, 212, 255, 0.3);
                    border-radius: 50%;
                    background: rgba(0, 0, 0, 0.2);
                    margin: 0 auto 8px;
                    position: relative;
                    transition: all 0.3s ease;
                }

                .station.active .station-core {
                    border-color: #00d4ff;
                    background: linear-gradient(135deg, rgba(0, 212, 255, 0.3), rgba(255, 0, 110, 0.3));
                    box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
                    animation: pulse 2s ease-in-out infinite;
                }

                @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.1); }
                }

                .station.completed .station-core::before {
                    content: '✓';
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    color: #10b981;
                    font-size: 1.5rem;
                    font-weight: bold;
                }

                .station-label {
                    font-size: 0.75rem;
                    color: rgba(255, 255, 255, 0.7);
                    text-align: center;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    font-weight: 600;
                    transition: color 0.3s ease;
                }

                .station.active .station-label {
                    color: #00d4ff;
                    text-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
                }

                /* Form Sections */
                .form-section {
                    display: none;
                    animation: sectionSlideIn 0.5s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .form-section.active {
                    display: block;
                }

                @keyframes sectionSlideIn {
                    from {
                        opacity: 0;
                        transform: translateX(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                .section-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 25px;
                    padding-bottom: 15px;
                    border-bottom: 1px solid rgba(0, 212, 255, 0.2);
                }

                .section-title {
                    font-size: 1.3rem;
                    font-weight: 700;
                    color: rgba(255, 255, 255, 0.9);
                    margin: 0;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .section-icon {
                    font-size: 1.5rem;
                    animation: iconFloat 3s ease-in-out infinite;
                }

                @keyframes iconFloat {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-5px); }
                }

                /* Futuristic Input Fields */
                .futuristic-input {
                    position: relative;
                    margin-bottom: 25px;
                }

                .futuristic-label {
                    display: block;
                    font-weight: 600;
                    color: rgba(255, 255, 255, 0.8);
                    margin-bottom: 10px;
                    font-size: 0.95rem;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }

                .input-wrapper {
                    position: relative;
                    overflow: hidden;
                    border-radius: 12px;
                    background: rgba(0, 0, 0, 0.2);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(0, 212, 255, 0.2);
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .input-wrapper:hover {
                    border-color: rgba(0, 212, 255, 0.4);
                    box-shadow: 0 0 20px rgba(0, 212, 255, 0.1);
                }

                .input-wrapper:focus-within {
                    border-color: #00d4ff;
                    box-shadow: 0 0 30px rgba(0, 212, 255, 0.3), 0 0 0 1px rgba(0, 212, 255, 0.5);
                    background: rgba(0, 0, 0, 0.3);
                }

                .input-wrapper input,
                .input-wrapper textarea {
                    width: 100%;
                    padding: 16px 50px 16px 20px;
                    border: none;
                    background: transparent;
                    color: white;
                    font-size: 1rem;
                    font-family: inherit;
                    outline: none;
                    resize: vertical;
                    min-height: 50px;
                }

                .input-wrapper textarea {
                    min-height: 80px;
                    padding-top: 20px;
                }

                .input-wrapper input::placeholder,
                .input-wrapper textarea::placeholder {
                    color: rgba(255, 255, 255, 0.4);
                    transition: color 0.3s ease;
                }

                .input-wrapper:focus-within input::placeholder,
                .input-wrapper:focus-within textarea::placeholder {
                    color: rgba(255, 255, 255, 0.6);
                }

                .input-glow {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: linear-gradient(45deg, transparent, rgba(0, 212, 255, 0.05), transparent);
                    opacity: 0;
                    transition: opacity 0.3s ease;
                    pointer-events: none;
                }

                .input-wrapper:focus-within .input-glow {
                    opacity: 1;
                }

                .input-icon {
                    position: absolute;
                    right: 15px;
                    top: 50%;
                    transform: translateY(-50%);
                    font-size: 1.2rem;
                    color: rgba(255, 255, 255, 0.4);
                    transition: all 0.3s ease;
                    pointer-events: none;
                }

                .input-wrapper:focus-within .input-icon {
                    color: #00d4ff;
                    transform: translateY(-50%) scale(1.1);
                    filter: drop-shadow(0 0 10px currentColor);
                }

                /* Neural Input Styles - for actual HTML classes */
                .neural-input {
                    position: relative;
                    margin-bottom: 25px;
                }

                .neural-label {
                    display: block;
                    font-weight: 600;
                    color: rgba(255, 255, 255, 0.9);
                    margin-bottom: 10px;
                    font-size: 0.95rem;
                    transition: all 0.3s ease;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    text-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
                }

                .input-matrix {
                    position: relative;
                    overflow: hidden;
                    border-radius: 12px;
                    background: rgba(0, 0, 0, 0.2);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(0, 212, 255, 0.2);
                    transition: all 0.3s ease;
                }

                .input-matrix:hover {
                    border-color: rgba(0, 212, 255, 0.4);
                    box-shadow: 0 0 20px rgba(0, 212, 255, 0.2);
                }

                .input-matrix:focus-within {
                    border-color: #00d4ff;
                    box-shadow: 0 0 30px rgba(0, 212, 255, 0.4), inset 0 0 20px rgba(0, 212, 255, 0.1);
                    background: rgba(0, 0, 0, 0.3);
                }

                .input-matrix input,
                .input-matrix textarea {
                    width: 100%;
                    padding: 16px 50px 16px 20px;
                    border: none;
                    background: transparent;
                    color: white;
                    font-size: 1rem;
                    font-family: 'Inter', sans-serif;
                    outline: none;
                    resize: vertical;
                    min-height: 50px;
                }

                .input-matrix textarea {
                    min-height: 80px;
                    padding-top: 20px;
                }

                .input-matrix input::placeholder,
                .input-matrix textarea::placeholder {
                    color: rgba(255, 255, 255, 0.4);
                    transition: color 0.3s ease;
                }

                .input-matrix:focus-within input::placeholder,
                .input-matrix:focus-within textarea::placeholder {
                    color: rgba(255, 255, 255, 0.6);
                }

                .input-energy {
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 2px;
                    background: linear-gradient(90deg, transparent, #00d4ff, transparent);
                    animation: scanLine 3s ease-in-out infinite;
                }

                .input-hologram {
                    position: absolute;
                    right: 15px;
                    top: 50%;
                    transform: translateY(-50%);
                    font-size: 1.2rem;
                    color: rgba(255, 255, 255, 0.4);
                    transition: all 0.3s ease;
                    pointer-events: none;
                }

                .input-matrix:focus-within .input-hologram {
                    color: #00d4ff;
                    transform: translateY(-50%) scale(1.2);
                    filter: drop-shadow(0 0 10px currentColor);
                    text-shadow: 0 0 15px currentColor;
                }

                .input-scanline {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 100%;
                    height: 1px;
                    background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.5), transparent);
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }

                .input-matrix:focus-within .input-scanline {
                    opacity: 1;
                    animation: scanlinePulse 1.5s ease-in-out infinite;
                }

                @keyframes scanlinePulse {
                    0%, 100% { opacity: 0.3; transform: scaleX(0.8); }
                    50% { opacity: 1; transform: scaleX(1); }
                }

                .section-frame {
                    background: rgba(0, 0, 0, 0.1);
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(0, 212, 255, 0.2);
                    border-radius: 15px;
                    padding: 25px;
                    margin-bottom: 20px;
                    position: relative;
                    overflow: hidden;
                }

                .frame-border {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    border: 2px solid transparent;
                    background: linear-gradient(45deg, rgba(0, 212, 255, 0.1), rgba(255, 0, 110, 0.1)) padding-box;
                    border-radius: 15px;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }

                .section-frame:hover .frame-border {
                    opacity: 1;
                }

                .neural-header {
                    margin-bottom: 20px;
                    padding-bottom: 15px;
                    border-bottom: 1px solid rgba(0, 212, 255, 0.3);
                }

                .header-matrix {
                    display: flex;
                    gap: 5px;
                    margin-bottom: 10px;
                }

                .matrix-digit {
                    background: linear-gradient(135deg, #00d4ff, #ff006e);
                    color: white;
                    padding: 3px 8px;
                    border-radius: 4px;
                    font-weight: 700;
                    font-size: 0.8rem;
                    animation: digitPulse 2s ease-in-out infinite;
                }

                @keyframes digitPulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.6; }
                }

                .neural-title {
                    font-size: 1.4rem;
                    font-weight: 700;
                    color: white;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    text-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
                }

                .title-hologram {
                    font-size: 1.6rem;
                    animation: holoFloat 3s ease-in-out infinite;
                    filter: drop-shadow(0 0 10px rgba(0, 212, 255, 0.5));
                }

                @keyframes holoFloat {
                    0%, 100% { transform: translateY(0) rotate(0deg); }
                    50% { transform: translateY(-5px) rotate(5deg); }
                }

                .header-scanline {
                    position: relative;
                    height: 2px;
                    margin-top: 10px;
                    background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.6), transparent);
                    animation: scanMove 2s ease-in-out infinite;
                }

                @keyframes scanMove {
                    0%, 100% { transform: scaleX(0.5); opacity: 0.5; }
                    50% { transform: scaleX(1); opacity: 1; }
                }

                .form-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                }

                /* Skills Matrix */
                .skills-matrix {
                    margin-top: 20px;
                    padding: 20px;
                    background: rgba(0, 0, 0, 0.2);
                    border-radius: 12px;
                    border: 1px solid rgba(0, 212, 255, 0.2);
                }

                .matrix-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 15px;
                }

                .matrix-label {
                    font-size: 0.9rem;
                    font-weight: 700;
                    color: rgba(255, 255, 255, 0.9);
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                .matrix-scanner {
                    width: 50px;
                    height: 2px;
                    background: linear-gradient(90deg, transparent, #00d4ff, transparent);
                    animation: scanner 2s ease-in-out infinite;
                }

                @keyframes scanner {
                    0%, 100% { opacity: 0.5; transform: translateX(-20px); }
                    50% { opacity: 1; transform: translateX(20px); }
                }

                .skill-grid {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                }

                .futuristic-tag {
                    background: linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(255, 0, 110, 0.2));
                    color: white;
                    padding: 8px 16px;
                    border-radius: 20px;
                    font-size: 0.9rem;
                    font-weight: 600;
                    border: 1px solid rgba(0, 212, 255, 0.3);
                    animation: tagSlideIn 0.3s ease-out;
                    transition: all 0.3s ease;
                    backdrop-filter: blur(10px);
                }

                .futuristic-tag:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 5px 20px rgba(0, 212, 255, 0.4);
                    border-color: rgba(0, 212, 255, 0.6);
                }

                @keyframes tagSlideIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px) scale(0.8);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                /* Skills Preview */
                .skills-preview {
                    margin-top: 20px;
                    padding: 20px;
                    background: rgba(0, 0, 0, 0.1);
                    border-radius: 12px;
                    border: 1px solid rgba(0, 212, 255, 0.1);
                    animation: fadeIn 0.3s ease;
                }

                .preview-label {
                    font-size: 0.9rem;
                    font-weight: 600;
                    color: rgba(255, 255, 255, 0.7);
                    margin-bottom: 15px;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }

                .skill-tags {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                }

                .skill-tags .skill-tag {
                    background: linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(255, 0, 110, 0.2));
                    color: white;
                    padding: 6px 14px;
                    border-radius: 20px;
                    font-size: 0.85rem;
                    font-weight: 600;
                    border: 1px solid rgba(0, 212, 255, 0.3);
                    animation: tagSlideIn 0.3s ease-out;
                    transition: all 0.3s ease;
                    backdrop-filter: blur(10px);
                }

                .skill-tags .skill-tag:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(0, 212, 255, 0.3);
                }

                @keyframes tagSlideIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px) scale(0.8);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                /* Form Actions */
                .form-actions {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-top: 40px;
                    padding-top: 30px;
                    border-top: 1px solid rgba(0, 212, 255, 0.2);
                }

                .nav-btn {
                    padding: 12px 25px;
                    background: rgba(255, 255, 255, 0.1);
                    color: rgba(255, 255, 255, 0.8);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 25px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    backdrop-filter: blur(10px);
                    position: relative;
                    overflow: hidden;
                }

                .nav-btn::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
                    transition: left 0.5s ease;
                }

                .nav-btn:hover::before {
                    left: 100%;
                }

                .nav-btn:hover {
                    background: rgba(255, 255, 255, 0.2);
                    color: white;
                    border-color: rgba(255, 255, 255, 0.4);
                    transform: translateY(-2px);
                    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
                }

                .nav-btn:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                    transform: none;
                }

                /* Neural Controls */
                .neural-controls {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-top: 40px;
                    padding-top: 30px;
                    border-top: 1px solid rgba(0, 212, 255, 0.2);
                    gap: 20px;
                }

                .control-btn {
                    padding: 12px 25px;
                    background: rgba(0, 0, 0, 0.3);
                    color: rgba(255, 255, 255, 0.9);
                    border: 1px solid rgba(0, 212, 255, 0.3);
                    border-radius: 25px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    backdrop-filter: blur(10px);
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 0.9rem;
                }

                .control-btn:hover {
                    background: rgba(0, 0, 0, 0.5);
                    border-color: rgba(0, 212, 255, 0.6);
                    box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
                    transform: translateY(-2px);
                }

                .control-center {
                    flex: 1;
                    display: flex;
                    justify-content: center;
                }

                .btn-matrix {
                    font-size: 1.2rem;
                    font-weight: bold;
                }

                .btn-text {
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                .neural-launch {
                    background: linear-gradient(135deg, #00d4ff 0%, #ff006e 100%);
                    color: white;
                    border: none;
                    padding: 18px 35px;
                    font-size: 1.1rem;
                    font-weight: 700;
                    border-radius: 15px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                    box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    min-width: 250px;
                    justify-content: center;
                }

                .neural-launch:hover {
                    transform: translateY(-3px) scale(1.05);
                    box-shadow: 0 15px 40px rgba(0, 212, 255, 0.5);
                }

                .launch-sequence {
                    display: flex;
                    gap: 4px;
                }

                .sequence-dot {
                    width: 6px;
                    height: 6px;
                    background: white;
                    border-radius: 50%;
                    animation: sequenceBlink 1.5s ease-in-out infinite;
                }

                .sequence-dot:nth-child(2) {
                    animation-delay: 0.2s;
                }

                .sequence-dot:nth-child(3) {
                    animation-delay: 0.4s;
                }

                @keyframes sequenceBlink {
                    0%, 100% { opacity: 0.3; }
                    50% { opacity: 1; }
                }

                .launch-icon {
                    font-size: 1.5rem;
                    animation: rocketFloat 2s ease-in-out infinite;
                }

                @keyframes rocketFloat {
                    0%, 100% { transform: translateY(0px) rotate(-5deg); }
                    50% { transform: translateY(-3px) rotate(5deg); }
                }

                .launch-text {
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    font-weight: 700;
                }

                .launch-thrusters {
                    position: absolute;
                    bottom: -5px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 80%;
                    height: 4px;
                    background: linear-gradient(90deg, transparent, rgba(255, 100, 0, 0.6), transparent);
                    animation: thrusters 0.5s ease-in-out infinite;
                }

                @keyframes thrusters {
                    0%, 100% { opacity: 0.5; transform: translateX(-50%) scaleX(0.8); }
                    50% { opacity: 1; transform: translateX(-50%) scaleX(1); }
                }

                .futuristic-generate {
                    background: linear-gradient(135deg, #00d4ff 0%, #ff006e 100%);
                    color: white;
                    border: none;
                    padding: 18px 35px;
                    font-size: 1.1rem;
                    font-weight: 700;
                    border-radius: 15px;
                    cursor: pointer;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    position: relative;
                    overflow: hidden;
                    box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    min-width: 200px;
                    justify-content: center;
                }

                .futuristic-generate::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
                    transition: left 0.6s ease;
                }

                .futuristic-generate:hover::before {
                    left: 100%;
                }

                .futuristic-generate:hover {
                    transform: translateY(-3px) scale(1.05);
                    box-shadow: 0 15px 40px rgba(0, 212, 255, 0.4);
                    background: linear-gradient(135deg, #0099cc 0%, #cc0052 100%);
                }

                .futuristic-generate:active {
                    transform: translateY(-1px) scale(1.02);
                }

                .btn-icon {
                    font-size: 1.3rem;
                    animation: rocketFloat 2s ease-in-out infinite;
                }

                @keyframes rocketFloat {
                    0%, 100% { transform: translateY(0px) rotate(-5deg); }
                    50% { transform: translateY(-3px) rotate(5deg); }
                }

                .btn-glow {
                    position: absolute;
                    top: -2px;
                    left: -2px;
                    right: -2px;
                    bottom: -2px;
                    background: linear-gradient(135deg, #00d4ff, #ff006e);
                    border-radius: 15px;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                    z-index: -1;
                    filter: blur(10px);
                }

                .futuristic-generate:hover .btn-glow {
                    opacity: 0.3;
                }

                /* Futuristic Output */
                .futuristic-output {
                    border: 1px solid rgba(0, 212, 255, 0.3);
                    background: rgba(0, 0, 0, 0.1);
                    backdrop-filter: blur(20px);
                    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(0, 212, 255, 0.1);
                }

                .output-title {
                    font-size: 1.4rem;
                    font-weight: 700;
                    color: rgba(255, 255, 255, 0.9);
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .output-icon {
                    font-size: 1.6rem;
                    animation: iconPulse 2s ease-in-out infinite;
                }

                @keyframes iconPulse {
                    0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px rgba(0, 212, 255, 0.3)); }
                    50% { transform: scale(1.1); filter: drop-shadow(0 0 15px rgba(0, 212, 255, 0.6)); }
                }

                .futuristic-copy,
                .futuristic-download {
                    padding: 10px 18px;
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 8px;
                    font-weight: 600;
                    color: rgba(255, 255, 255, 0.8);
                    cursor: pointer;
                    transition: all 0.3s ease;
                    backdrop-filter: blur(10px);
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .futuristic-copy:hover,
                .futuristic-download:hover {
                    background: rgba(255, 255, 255, 0.2);
                    color: white;
                    border-color: rgba(255, 255, 255, 0.4);
                    transform: translateY(-2px);
                    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
                }

                /* Neural Output Styles */
                .neural-output {
                    border: 1px solid rgba(0, 212, 255, 0.3);
                    background: rgba(0, 0, 0, 0.1);
                    backdrop-filter: blur(20px);
                    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(0, 212, 255, 0.1);
                    border-radius: 15px;
                    overflow: hidden;
                    margin-top: 30px;
                }

                .output-frame {
                    position: relative;
                }

                .output-actions.neural-actions {
                    display: flex;
                    gap: 10px;
                    padding: 15px 20px;
                    background: rgba(0, 0, 0, 0.2);
                    backdrop-filter: blur(10px);
                }

                .neural-copy,
                .neural-download {
                    padding: 10px 18px;
                    background: rgba(0, 0, 0, 0.3);
                    border: 1px solid rgba(0, 212, 255, 0.3);
                    border-radius: 8px;
                    font-weight: 600;
                    color: rgba(255, 255, 255, 0.9);
                    cursor: pointer;
                    transition: all 0.3s ease;
                    backdrop-filter: blur(10px);
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .neural-copy:hover,
                .neural-download:hover {
                    background: rgba(0, 0, 0, 0.5);
                    border-color: rgba(0, 212, 255, 0.6);
                    transform: translateY(-2px);
                    box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
                }

                .neural-display {
                    padding: 30px;
                    background: rgba(0, 0, 0, 0.05);
                    backdrop-filter: blur(10px);
                    min-height: 200px;
                }

                .hologram-state {
                    text-align: center;
                    padding: 40px;
                    color: rgba(255, 255, 255, 0.7);
                }

                .hologram-core {
                    position: relative;
                    width: 100px;
                    height: 100px;
                    margin: 0 auto 20px;
                    animation: holoCorePulse 3s ease-in-out infinite;
                }

                .core-ring {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    border: 3px solid rgba(0, 212, 255, 0.3);
                    border-radius: 50%;
                    animation: ringRotate 4s linear infinite;
                }

                @keyframes ringRotate {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }

                .core-center {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    font-size: 3rem;
                    animation: centerPulse 2s ease-in-out infinite;
                }

                @keyframes holoCorePulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.1); }
                }

                @keyframes centerPulse {
                    0%, 100% { opacity: 0.7; }
                    50% { opacity: 1; }
                }

                .hologram-title {
                    font-size: 1.3rem;
                    font-weight: 700;
                    color: rgba(255, 255, 255, 0.9);
                    margin-bottom: 10px;
                }

                .hologram-message {
                    font-size: 1rem;
                    color: rgba(255, 255, 255, 0.6);
                    max-width: 400px;
                    margin: 0 auto;
                    line-height: 1.6;
                }

                .hologram-grid {
                    margin-top: 20px;
                    width: 100%;
                    height: 2px;
                    background: repeating-linear-gradient(
                        90deg,
                        transparent,
                        transparent 10px,
                        rgba(0, 212, 255, 0.2) 10px,
                        rgba(0, 212, 255, 0.2) 20px
                    );
                }

                .futuristic-content {
                    background: rgba(0, 0, 0, 0.05);
                    backdrop-filter: blur(10px);
                }

                .empty-state {
                    text-align: center;
                    padding: 60px 20px;
                    color: rgba(255, 255, 255, 0.7);
                }

                .empty-icon {
                    font-size: 4rem;
                    margin-bottom: 20px;
                    animation: emptyFloat 4s ease-in-out infinite;
                    filter: drop-shadow(0 0 20px rgba(0, 212, 255, 0.3));
                }

                @keyframes emptyFloat {
                    0%, 100% { transform: translateY(0px) scale(1); }
                    50% { transform: translateY(-10px) scale(1.05); }
                }

                .empty-state h4 {
                    font-size: 1.3rem;
                    font-weight: 700;
                    color: rgba(255, 255, 255, 0.9);
                    margin-bottom: 10px;
                }

                .empty-state p {
                    font-size: 1rem;
                    color: rgba(255, 255, 255, 0.6);
                    max-width: 400px;
                    margin: 0 auto;
                    line-height: 1.6;
                }

                /* Responsive adjustments */
                @media (max-width: 768px) {
                    .futuristic-title,
                    .cyber-title {
                        font-size: 2rem;
                    }

                    .form-container {
                        padding: 20px;
                    }

                    .progress-steps,
                    .progress-stations {
                        flex-direction: column;
                        gap: 10px;
                        align-items: stretch;
                    }

                    .step,
                    .station {
                        text-align: center;
                        padding: 10px 15px;
                    }

                    .form-actions,
                    .neural-controls {
                        flex-direction: column;
                        gap: 15px;
                    }

                    .nav-btn,
                    .futuristic-generate,
                    .control-btn,
                    .neural-launch {
                        width: 100%;
                        justify-content: center;
                    }

                    .section-header {
                        flex-direction: column;
                        gap: 10px;
                        text-align: center;
                    }

                    .form-grid {
                        grid-template-columns: 1fr;
                    }

                    .cyber-stats {
                        flex-direction: column;
                        gap: 15px;
                    }

                    .stat-hologram {
                        min-width: auto;
                    }
                }

                @media (max-width: 480px) {
                    .futuristic-title,
                    .cyber-title {
                        font-size: 1.8rem;
                    }

                    .form-container,
                    .section-frame {
                        padding: 15px;
                    }

                    .progress-fill,
                    .progress-energy {
                        height: 4px;
                    }

                    .input-wrapper input,
                    .input-wrapper textarea,
                    .input-matrix input,
                    .input-matrix textarea {
                        padding: 14px 45px 14px 15px;
                        font-size: 0.95rem;
                    }

                    .input-icon,
                    .input-hologram {
                        right: 12px;
                        font-size: 1rem;
                    }

                    .neural-launch {
                        min-width: auto;
                        font-size: 0.9rem;
                        padding: 15px 20px;
                    }

                    .launch-text {
                        font-size: 0.85rem;
                    }

                    .station-core {
                        width: 30px;
                        height: 30px;
                    }

                    .station-label {
                        font-size: 0.65rem;
                    }

                    .cyber-stats {
                        gap: 10px;
                    }

                    .stat-value {
                        font-size: 1.5rem;
                    }
                }
            </style>
        `;

        document.head.insertAdjacentHTML('beforeend', futuristicCSS);

        // Add fallback styles to ensure buttons are visible
        const fallbackCSS = `
            <style>
                .nav-btn, .futuristic-generate, .generate-btn, .copy-btn, .download-btn {
                    opacity: 1 !important;
                    visibility: visible !important;
                    background: rgba(255, 255, 255, 0.9) !important;
                    color: #1e293b !important;
                    border: 2px solid #3b82f6 !important;
                }
                .nav-btn:hover, .futuristic-generate:hover, .generate-btn:hover {
                    background: white !important;
                    color: #1e293b !important;
                    transform: translateY(-2px) !important;
                }
                .form-actions {
                    background: rgba(0, 0, 0, 0.2) !important;
                    border-radius: 15px !important;
                    padding: 20px !important;
                }
                .output-actions {
                    background: rgba(0, 0, 0, 0.1) !important;
                    padding: 10px !important;
                }
            </style>
        `;

        document.head.insertAdjacentHTML('beforeend', fallbackCSS);

    }

    addScrollAnimations() {
        if (this.perfMode) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'slideInUp 0.6s ease-out forwards';
                    entry.target.style.opacity = '1';
                    observer.unobserve(entry.target); // Stop observing once animated
                }
            });
        }, { threshold: 0.15, rootMargin: '50px' });

        // Batch DOM queries for better performance
        const elements = document.querySelectorAll('.form-group, .output-container, .resume-section, .interview-qa');
        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            observer.observe(el);
        });
    }

    addFormFieldAnimations() {
        // Use event delegation for better performance
        document.addEventListener('focus', (e) => {
            if (e.target.matches('.form-group input, .form-group textarea, .form-group select')) {
                e.target.parentElement.classList.add('focused');
                this.animateFieldFocus(e.target);
            }
        }, true);

        document.addEventListener('blur', (e) => {
            if (e.target.matches('.form-group input, .form-group textarea, .form-group select')) {
                e.target.parentElement.classList.remove('focused');
                const hasValue = e.target.value.trim() !== '';
                e.target.parentElement.classList.toggle('has-value', hasValue);
            }
        }, true);

        // Initialize existing values
        document.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(field => {
            if (field.value.trim()) {
                field.parentElement.classList.add('has-value');
            }
        });
    }

    animateFieldFocus(field) {
        // Add ripple effect
        const ripple = document.createElement('div');
        ripple.classList.add('ripple-effect');
        field.parentElement.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    addHoverEffects() {
        if (this.perfMode) return;
        
        // Use event delegation for better performance
        document.addEventListener('mouseenter', (e) => {
            if (e.target.matches('.tab-btn, .generate-btn, .copy-btn, .download-btn')) {
                this.addHoverGlow(e.target);
            } else if (e.target.matches('.resume-section, .interview-qa')) {
                e.target.style.transform = 'translateX(8px) translateY(-2px)';
            }
        }, true);

        document.addEventListener('mouseleave', (e) => {
            if (e.target.matches('.tab-btn, .generate-btn, .copy-btn, .download-btn')) {
                this.removeHoverGlow(e.target);
            } else if (e.target.matches('.resume-section, .interview-qa')) {
                e.target.style.transform = 'translateX(0) translateY(0)';
            }
        }, true);
    }

    addHoverGlow(element) {
        element.style.boxShadow = '0 15px 35px rgba(59, 130, 246, 0.3), 0 0 0 1px rgba(255,255,255,0.1)';
    }

    removeHoverGlow(element) {
        element.style.boxShadow = '';
    }

    initializeParticles() {
        if (this.perfMode) return;
        
        // Reduce particle count for better performance
        const particleCount = window.innerWidth < 768 ? 4 : 6;
        for (let i = 0; i < particleCount; i++) {
            this.createParticle();
        }
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 4 + 2;
        const opacity = Math.random() * 0.2 + 0.05;
        const duration = Math.random() * 15 + 10;
        
        particle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, ${opacity});
            border-radius: 50%;
            pointer-events: none;
            z-index: -1;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particleFloat ${duration}s linear infinite;
            will-change: transform;
        `;

        document.body.appendChild(particle);

        // Auto-cleanup particles
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, duration * 1000);
    }

    showTab(tabName) {
        if (this.currentTab === tabName) return; // Prevent unnecessary updates
        
        // Use requestAnimationFrame for smoother animations
        requestAnimationFrame(() => {
            const currentTabButton = document.querySelector('.tab-btn.active');
            const newTabButton = document.querySelector(`[data-tab="${tabName}"]`);

            if (currentTabButton) {
                currentTabButton.classList.remove('active');
                if (!this.perfMode) {
                    currentTabButton.style.transform = 'scale(0.95)';
                }
            }

            newTabButton.classList.add('active');
            if (!this.perfMode) {
                newTabButton.style.transform = 'scale(1.05)';
            }

            // Update tab content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
                if (!this.perfMode) {
                    content.style.transform = 'translateX(-20px)';
                    content.style.opacity = '0';
                }
            });

            const newContent = document.getElementById(`${tabName}-tab`);
            newContent.classList.add('active');
            
            if (!this.perfMode) {
                newContent.style.transform = 'translateX(0)';
                newContent.style.opacity = '1';
            }

            this.currentTab = tabName;
            this.saveToLocalStorage();

            // Reset button transforms
            if (!this.perfMode) {
                setTimeout(() => {
                    if (currentTabButton) currentTabButton.style.transform = '';
                    newTabButton.style.transform = '';
                }, 200);
            }
        });
    }

    async generateResume() {
        if (this.isGenerating) return; // Prevent multiple simultaneous requests
        this.isGenerating = true;
        
        this.showLoading();
        const button = document.querySelector('#resume-form .generate-btn');
        const originalText = button.innerHTML;
        
        // Optimized button animation
        if (!this.perfMode) {
            button.style.transform = 'scale(0.95)';
        }
        button.innerHTML = '🚀 Generating Resume...';
        button.disabled = true;

        const formData = this.getFormData('resume');

        try {
            const prompt = this.buildResumePrompt(formData);
            const response = await this.callGroqAPI(prompt);
            this.displayResume(response, formData);
            this.showSuccessAnimation(button, '✅ Resume Generated!', originalText);
            
            // Clear form fields after successful generation
            setTimeout(() => {
                this.clearFormFields('resume');
                this.showNotification('📝 Form cleared for new resume', 'info');
            }, 2500);

        } catch (error) {
            console.error('Error generating resume:', error);
            this.displayError('resume-content', 'Failed to generate resume. Please try again.');
            this.showErrorAnimation(button, '❌ Generation Failed', originalText);
        } finally {
            this.isGenerating = false;
            button.disabled = false;
            this.hideLoading();
        }
    }
    
    getFormData(type) {
        const formData = {};
        const fieldMappings = {
            resume: ['full-name', 'email', 'phone', 'address', 'summary', 'experience', 'education', 'skills'],
            email: ['email-subject', 'recipient-name', 'recipient-title', 'email-tone', 'email-purpose', 'email-context'],
            interview: ['job-title', 'experience-level', 'industry', 'job-description']
        };
        
        fieldMappings[type].forEach(fieldId => {
            const element = document.getElementById(fieldId);
            if (element) {
                const key = fieldId.replace(/^email-/, '');
                formData[key] = element.value;
            }
        });
        
        return formData;
    }
    
    buildResumePrompt(formData) {
        return `Generate a professional resume for: ${formData['full-name']}
        Email: ${formData.email}
        Phone: ${formData.phone}
        Address: ${formData.address}
        Summary: ${formData.summary}
        Experience: ${formData.experience}
        Education: ${formData.education}
        Skills: ${formData.skills}

        Format it professionally with clear sections and proper styling.`;
    }
    
    showSuccessAnimation(button, successText, originalText) {
        if (this.perfMode) {
            button.innerHTML = successText;
            setTimeout(() => button.innerHTML = originalText, 2000);
            return;
        }
        
        setTimeout(() => {
            button.style.transform = 'scale(1)';
            button.innerHTML = successText;
            setTimeout(() => {
                button.innerHTML = originalText;
            }, 2000);
        }, 500);
    }
    
    showErrorAnimation(button, errorText, originalText) {
        if (this.perfMode) {
            button.innerHTML = errorText;
            setTimeout(() => button.innerHTML = originalText, 2000);
            return;
        }
        
        button.style.transform = 'scale(1)';
        button.innerHTML = errorText;
        setTimeout(() => {
            button.innerHTML = originalText;
        }, 2000);
    }
    
    clearFormFields(formType) {
        const fieldMappings = {
            resume: ['full-name', 'email', 'phone', 'address', 'summary', 'experience', 'education', 'skills'],
            email: ['email-subject', 'recipient-name', 'recipient-title', 'email-tone', 'email-purpose', 'email-context'],
            interview: ['job-title', 'experience-level', 'industry', 'job-description']
        };
        
        const fields = fieldMappings[formType];
        if (fields) {
            fields.forEach(fieldId => {
                const element = document.getElementById(fieldId);
                if (element) {
                    element.value = '';
                    // Remove any visual feedback classes
                    element.parentElement.classList.remove('has-value', 'focused');
                }
            });
        }
        
        // Clear localStorage for this form type
        this.saveToLocalStorage();
    }
    
    addClearButtons() {
        // Add clear button to resume form
        const resumeForm = document.getElementById('resume-form');
        if (resumeForm) {
            const clearBtn = document.createElement('button');
            clearBtn.type = 'button';
            clearBtn.className = 'clear-btn';
            clearBtn.innerHTML = '🗑️ Clear Form';
            clearBtn.onclick = () => {
                this.clearFormFields('resume');
                this.showNotification('📝 Resume form cleared', 'info');
            };
            resumeForm.appendChild(clearBtn);
        }
        
        // Add clear button to email form
        const emailForm = document.getElementById('email-form');
        if (emailForm) {
            const clearBtn = document.createElement('button');
            clearBtn.type = 'button';
            clearBtn.className = 'clear-btn';
            clearBtn.innerHTML = '🗑️ Clear Form';
            clearBtn.onclick = () => {
                this.clearFormFields('email');
                this.showNotification('📧 Email form cleared', 'info');
            };
            emailForm.appendChild(clearBtn);
        }
        
        // Add clear button to interview form
        const interviewForm = document.getElementById('interview-form');
        if (interviewForm) {
            const clearBtn = document.createElement('button');
            clearBtn.type = 'button';
            clearBtn.className = 'clear-btn';
            clearBtn.innerHTML = '🗑️ Clear Form';
            clearBtn.onclick = () => {
                this.clearFormFields('interview');
                this.showNotification('🎯 Interview form cleared', 'info');
            };
            interviewForm.appendChild(clearBtn);
        }
    }

    copyToClipboard(targetId) {
        const content = document.getElementById(targetId);
        const text = content.textContent || content.innerText;

        navigator.clipboard.writeText(text).then(() => {
            this.showNotification('📋 Copied to clipboard!', 'success');

            // Visual feedback
            const copyBtn = document.querySelector(`[data-target="${targetId}"]`);
            copyBtn.innerHTML = '✅ Copied!';
            copyBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            setTimeout(() => {
                copyBtn.innerHTML = '📋 Copy';
                copyBtn.style.background = '';
            }, 2000);

        }).catch(() => {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            this.showNotification('📋 Copied to clipboard!', 'success');
        });
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications to prevent spam
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notif => notif.remove());
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${this.getNotificationIcon(type)}</span>
                <span class="notification-message">${message}</span>
            </div>
            <button class="notification-close">&times;</button>
        `;

        document.body.appendChild(notification);

        // Optimized styling with CSS variables
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            info: '#3b82f6'
        };
        
        notification.style.cssText = `
            position: fixed;
            top: 30px;
            right: 30px;
            padding: 18px 25px;
            border-radius: 15px;
            color: white;
            font-weight: 600;
            z-index: 1001;
            display: flex;
            align-items: center;
            gap: 15px;
            max-width: 400px;
            background: ${colors[type]};
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255,255,255,0.2);
            animation: slideInNotification 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        `;

        // Close button functionality
        notification.querySelector('.notification-close').addEventListener('click', () => {
            this.removeNotification(notification);
        });

        // Auto remove after 4 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                this.removeNotification(notification);
            }
        }, 4000);
    }
    
    removeNotification(notification) {
        notification.style.animation = 'slideOutNotification 0.3s ease-out forwards';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }

    getNotificationIcon(type) {
        switch (type) {
            case 'success': return '✅';
            case 'error': return '❌';
            case 'info': return 'ℹ️';
            default: return '📢';
        }
    }

    // Enhanced mock responses with better formatting
    generateMockResume() {
        return `
        <div style="font-family: 'Inter', sans-serif; max-width: 800px; margin: 0 auto; line-height: 1.6;">
            <h1 style="color: #1e293b; font-size: 2.5rem; font-weight: 800; margin-bottom: 10px; border-bottom: 3px solid #3b82f6; padding-bottom: 10px;">
                ${document.getElementById('full-name').value || 'Your Name'}
            </h1>

            <div style="color: #64748b; font-size: 1rem; margin-bottom: 30px; display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                <div>📧 ${document.getElementById('email').value || 'your.email@example.com'}</div>
                <div>📞 ${document.getElementById('phone').value || '+1 (555) 123-4567'}</div>
                <div>📍 ${document.getElementById('address').value || 'City, State, Country'}</div>
            </div>

            ${document.getElementById('summary').value ? `
            <div style="margin-bottom: 30px; padding: 20px; background: #f8fafc; border-radius: 10px; border-left: 4px solid #3b82f6;">
                <h2 style="color: #1e293b; font-size: 1.4rem; margin-bottom: 10px; font-weight: 700;">Professional Summary</h2>
                <p style="color: #4b5563; font-style: italic; margin: 0;">${document.getElementById('summary').value}</p>
            </div>
            ` : ''}

            ${document.getElementById('experience').value ? `
            <div style="margin-bottom: 30px;">
                <h2 style="color: #1e293b; font-size: 1.4rem; margin-bottom: 15px; font-weight: 700; border-bottom: 2px solid #3b82f6; padding-bottom: 5px;">Work Experience</h2>
                <div style="padding: 15px; background: #f8fafc; border-radius: 10px; border-left: 4px solid #10b981;">
                    <p style="color: #4b5563; margin: 0; line-height: 1.8;">${document.getElementById('experience').value}</p>
                </div>
            </div>
            ` : ''}

            ${document.getElementById('education').value ? `
            <div style="margin-bottom: 30px;">
                <h2 style="color: #1e293b; font-size: 1.4rem; margin-bottom: 15px; font-weight: 700; border-bottom: 2px solid #3b82f6; padding-bottom: 5px;">Education</h2>
                <div style="padding: 15px; background: #f8fafc; border-radius: 10px; border-left: 4px solid #10b981;">
                    <p style="color: #4b5563; margin: 0; line-height: 1.8;">${document.getElementById('education').value}</p>
                </div>
            </div>
            ` : ''}

            ${document.getElementById('skills').value ? `
            <div style="margin-bottom: 30px;">
                <h2 style="color: #1e293b; font-size: 1.4rem; margin-bottom: 15px; font-weight: 700; border-bottom: 2px solid #3b82f6; padding-bottom: 5px;">Skills</h2>
                <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                    ${document.getElementById('skills').value.split(',').map(skill =>
                        `<span style="background: linear-gradient(135deg, #eff6ff, #dbeafe); color: #1d4ed8; padding: 8px 16px; border-radius: 25px; font-size: 0.9rem; font-weight: 600; border: 1px solid rgba(29, 78, 216, 0.2);">${skill.trim()}</span>`
                    ).join('')}
                </div>
            </div>
            ` : ''}
        </div>`;
    }

    setupEventListeners() {
        // Use event delegation for better performance
        document.addEventListener('click', (e) => {
            // Tab switching
            if (e.target.matches('.tab-btn')) {
                const tabName = e.target.dataset.tab;
                this.showTab(tabName);
                return;
            }
            
            // Copy buttons
            if (e.target.matches('.copy-btn')) {
                const targetId = e.target.dataset.target;
                this.copyToClipboard(targetId);
                return;
            }
            
            // Download buttons
            if (e.target.matches('.download-btn')) {
                this.downloadResumeAsPDF();
                return;
            }
        });

        // Form submissions with optimized event handling
        const forms = ['resume-form', 'email-form', 'interview-form'];
        const handlers = [this.generateResume.bind(this), this.generateEmail.bind(this), this.generateInterviewQuestions.bind(this)];
        
        forms.forEach((formId, index) => {
            const form = document.getElementById(formId);
            if (form) {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    handlers[index]();
                });
            }
        });

        // Optimized input change handling with debouncing
        document.addEventListener('input', (e) => {
            if (e.target.matches('input, textarea, select')) {
                this.saveToLocalStorage();
            }
        }, { passive: true });
        
        // Handle window resize for responsive adjustments
        window.addEventListener('resize', this.debounce(() => {
            this.handleResize();
        }, 250));
        
        // Add clear form buttons
        this.addClearButtons();
    }
    
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    handleResize() {
        // Adjust particle count based on screen size
        if (!this.perfMode) {
            const particleCount = window.innerWidth < 768 ? 4 : 6;
            const existingParticles = document.querySelectorAll('.particle');
            if (existingParticles.length !== particleCount) {
                existingParticles.forEach(p => p.remove());
                for (let i = 0; i < particleCount; i++) {
                    this.createParticle();
                }
            }
        }
    }


    showLoading() {
        this.loadingOverlay.classList.add('show');
    }

    hideLoading() {
        this.loadingOverlay.classList.remove('show');
    }

    // Optimized Groq API integration with caching and retry logic
    async callGroqAPI(prompt) {
        // Check cache first
        const cacheKey = this.hashString(prompt);
        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }
        
        const maxRetries = 3;
        let lastError;
        
        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout
                
                const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                    method: "POST",
                    headers: {
                        "Authorization": "Bearer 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",
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        model: "llama-3.1-8b-instant",
                        messages: [{ role: "user", content: prompt }],
                        max_tokens: 1000,
                        temperature: 0.7
                    }),
                    signal: controller.signal
                });
                
                clearTimeout(timeoutId);

                if (!response.ok) {
                    const errorData = await response.json().catch(() => ({}));
                    throw new Error(`HTTP ${response.status}: ${errorData.error?.message || response.statusText}`);
                }

                const data = await response.json();
                if (!data?.choices?.[0]?.message?.content) {
                    throw new Error('Empty response from API');
                }
                
                const result = data.choices[0].message.content;
                
                // Cache successful response
                this.cache.set(cacheKey, result);
                
                // Limit cache size
                if (this.cache.size > 50) {
                    const firstKey = this.cache.keys().next().value;
                    this.cache.delete(firstKey);
                }
                
                return result;
                
            } catch (error) {
                lastError = error;
                console.warn(`API attempt ${attempt} failed:`, error.message);
                
                if (attempt < maxRetries) {
                    // Exponential backoff
                    await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
                }
            }
        }
        
        throw new Error(`Groq API error after ${maxRetries} attempts: ${lastError.message}`);
    }
    
    hashString(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        return hash.toString();
    }

    getMockResponse(prompt) {
        // Mock responses based on the type of request
        if (prompt.includes('resume') || prompt.includes('cv')) {
            return this.generateMockResume();
        } else if (prompt.includes('email') || prompt.includes('subject')) {
            return this.generateMockEmail();
        } else if (prompt.includes('interview') || prompt.includes('question')) {
            return this.generateMockInterviewQA();
        }
        return 'Mock response generated successfully!';
    }


    displayResume(content, data) {
        const output = document.getElementById('resume-content');
        output.innerHTML = `
            <div class="resume-section">
                <h3>${data.name || 'Your Name'}</h3>
                <div class="resume-contact">
                    <div>${data.email || 'your.email@example.com'}</div>
                    <div>${data.phone || '+1 (555) 123-4567'}</div>
                    <div>${data.address || 'City, State, Country'}</div>
                </div>
            </div>

            ${data.summary ? `
            <div class="resume-section">
                <h3>Professional Summary</h3>
                <div class="resume-summary">${data.summary}</div>
            </div>
            ` : ''}

            ${data.experience ? `
            <div class="resume-section">
                <h3>Work Experience</h3>
                <div class="resume-item">
                    <div class="description">${data.experience}</div>
                </div>
            </div>
            ` : ''}

            ${data.education ? `
            <div class="resume-section">
                <h3>Education</h3>
                <div class="resume-item">
                    <div class="description">${data.education}</div>
                </div>
            </div>
            ` : ''}

            ${data.skills ? `
            <div class="resume-section">
                <h3>Skills</h3>
                <div class="resume-skills">
                    ${data.skills.split(',').map(skill =>
                        `<span class="skill-tag">${skill.trim()}</span>`
                    ).join('')}
                </div>
            </div>
            ` : ''}
        `;
    }

    async generateEmail() {
        if (this.isGenerating) return;
        this.isGenerating = true;
        
        this.showLoading();
        const button = document.querySelector('#email-form .generate-btn');
        const originalText = button.innerHTML;
        
        if (!this.perfMode) {
            button.style.transform = 'scale(0.95)';
        }
        button.innerHTML = '🚀 Generating Email...';
        button.disabled = true;

        const formData = this.getFormData('email');

        try {
            const prompt = this.buildEmailPrompt(formData);
            const response = await this.callGroqAPI(prompt);
            this.displayEmail(response, formData);
            this.showSuccessAnimation(button, '✅ Email Generated!', originalText);
            
            // Clear form fields after successful generation
            setTimeout(() => {
                this.clearFormFields('email');
                this.showNotification('📧 Form cleared for new email', 'info');
            }, 2500);

        } catch (error) {
            console.error('Error generating email:', error);
            this.displayError('email-content', 'Failed to generate email. Please try again.');
            this.showErrorAnimation(button, '❌ Generation Failed', originalText);
        } finally {
            this.isGenerating = false;
            button.disabled = false;
            this.hideLoading();
        }
    }
    
    buildEmailPrompt(formData) {
        return `Write a professional email with:
        Subject: ${formData.subject}
        To: ${formData['recipient-name']} (${formData['recipient-title']})
        Tone: ${formData.tone}
        Purpose: ${formData.purpose}
        Context: ${formData.context}

        Make it professional and appropriate for the specified purpose.`;
    }

    async generateInterviewQuestions() {
        if (this.isGenerating) return;
        this.isGenerating = true;
        
        this.showLoading();
        const button = document.querySelector('#interview-form .generate-btn');
        const originalText = button.innerHTML;
        
        if (!this.perfMode) {
            button.style.transform = 'scale(0.95)';
        }
        button.innerHTML = '🚀 Generating Questions...';
        button.disabled = true;

        const formData = this.getFormData('interview');

        try {
            const prompt = this.buildInterviewPrompt(formData);
            const response = await this.callGroqAPI(prompt);
            this.displayInterviewQA(response, formData);
            this.showSuccessAnimation(button, '✅ Questions Generated!', originalText);
            
            // Clear form fields after successful generation
            setTimeout(() => {
                this.clearFormFields('interview');
                this.showNotification('🎯 Form cleared for new questions', 'info');
            }, 2500);

        } catch (error) {
            console.error('Error generating interview questions:', error);
            this.displayError('interview-content', 'Failed to generate questions. Please try again.');
            this.showErrorAnimation(button, '❌ Generation Failed', originalText);
        } finally {
            this.isGenerating = false;
            button.disabled = false;
            this.hideLoading();
        }
    }
    
    buildInterviewPrompt(formData) {
        return `Generate interview questions and sample answers for:
        Job Title: ${formData['job-title']}
        Experience Level: ${formData['experience-level']}
        Industry: ${formData.industry}
        Job Description: ${formData['job-description']}

        Provide 5-7 relevant questions with detailed sample answers tailored to the experience level.`;
    }

    displayEmail(content, data) {
        const output = document.getElementById('email-content');
        output.innerHTML = `
            <div class="email-subject">📧 ${data.subject}</div>
            <div class="email-meta">
                <strong>To:</strong> ${data.recipientName} ${data.recipientTitle ? `(${data.recipientTitle})` : ''}<br>
                <strong>From:</strong> Your Name<br>
                <strong>Date:</strong> ${new Date().toLocaleDateString()}<br>
                <strong>Purpose:</strong> ${data.purpose}
            </div>
            <div class="email-body">
                ${content.replace(/\n/g, '<br>')}
            </div>
            <div class="email-signature">
                Best regards,<br>
                <strong>Your Name</strong><br>
                Your Contact Information
            </div>
        `;
    }

    displayInterviewQA(content, data) {
        const output = document.getElementById('interview-content');
        // Enhanced Q&A display with better formatting
        const qaPairs = this.parseInterviewResponse(content);

        output.innerHTML = qaPairs.map((qa, index) => `
            <div class="interview-qa">
                <div class="question">
                    <span class="question-number">${index + 1}.</span>
                    ${qa.question}
                </div>
                <div class="answer">
                    <strong>Sample Answer:</strong><br>
                    ${qa.answer}
                </div>
            </div>
        `).join('');
    }

    parseInterviewResponse(response) {
        // Enhanced mock Q&A with more professional content
        return [
            {
                question: "Tell me about yourself and why you're interested in this position.",
                answer: "I am a passionate professional with experience in [industry/field]. I'm excited about this opportunity because [specific reason related to company/job]. In my previous roles, I've successfully [key achievement]. I'm particularly drawn to your company's [company aspect] and I'm eager to bring my skills in [relevant skills] to contribute to your team's success."
            },
            {
                question: "What are your greatest strengths and how do they relate to this role?",
                answer: "My greatest strengths include [skill 1], [skill 2], and [skill 3]. For example, in my last project, I [specific example demonstrating skill]. These strengths directly align with this role's requirements for [relevant job requirement]. I'm also strong in [soft skill] and have a proven track record of [achievement]."
            },
            {
                question: "Describe a challenging situation you faced and how you handled it.",
                answer: "In a previous role, I encountered [specific challenge]. I approached it by [steps taken to analyze and address the situation]. Through [method/strategy], I was able to [positive outcome]. This experience taught me [lesson learned] and improved my ability to [skill improved]."
            },
            {
                question: "Where do you see yourself in 5 years?",
                answer: "In 5 years, I envision myself [career goal] while continuing to develop expertise in [field/industry]. I'm committed to continuous learning and growth, and I hope to take on [increased responsibility] and contribute to [company/team goals]. I'm particularly interested in [specific career interest]."
            },
            {
                question: "Why should we hire you over other candidates?",
                answer: "You should hire me because I bring [unique skill/experience] that aligns perfectly with your needs. My track record shows [specific achievement or metric]. Unlike other candidates, I have [unique differentiator]. I'm passionate about [company mission/aspect of job] and I'm excited to contribute to your team's success with my [relevant strengths]."
            },
            {
                question: "What questions do you have for us?",
                answer: "I have several questions: 1) What are the biggest challenges the team is facing right now? 2) How do you measure success in this role? 3) What opportunities are there for professional development? 4) Can you tell me more about the team I'd be working with? 5) What are the next steps in the hiring process?"
            }
        ];
    }

    downloadResumeAsPDF() {
        const resumeContent = document.getElementById('resume-content');
        if (!resumeContent || !resumeContent.innerHTML.trim()) {
            this.showNotification('❌ No resume content to download. Please generate a resume first.', 'error');
            return;
        }

        try {
            // Create a clean HTML document for the resume
            const htmlContent = `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="UTF-8">
                    <title>Resume</title>
                    <style>
                        body { 
                            font-family: 'Inter', Arial, sans-serif; 
                            line-height: 1.6; 
                            color: #333; 
                            max-width: 800px; 
                            margin: 0 auto; 
                            padding: 20px;
                        }
                        h1, h2, h3 { color: #1e293b; }
                        .resume-section { margin-bottom: 25px; }
                        .resume-contact { margin-bottom: 20px; }
                        .skill-tag { 
                            display: inline-block; 
                            background: #f1f5f9; 
                            padding: 4px 8px; 
                            margin: 2px; 
                            border-radius: 4px; 
                            font-size: 0.9em;
                        }
                    </style>
                </head>
                <body>
                    ${resumeContent.innerHTML}
                </body>
                </html>
            `;

            // Create and download the file
            const blob = new Blob([htmlContent], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'resume.html';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);

            this.showNotification('📥 Resume downloaded successfully!', 'success');
        } catch (error) {
            console.error('Download error:', error);
            this.showNotification('❌ Failed to download resume. Please try again.', 'error');
        }
    }

    displayEmail(content, data) {
        const output = document.getElementById('email-content');
        output.innerHTML = `
            <div class="email-subject">📧 ${data.subject}</div>
            <div class="email-meta">
                <strong>To:</strong> ${data.recipientName} ${data.recipientTitle ? `(${data.recipientTitle})` : ''}<br>
                <strong>From:</strong> Your Name<br>
                <strong>Date:</strong> ${new Date().toLocaleDateString()}<br>
                <strong>Purpose:</strong> ${data.purpose}
            </div>
            <div class="email-body">
                ${content.replace(/\n/g, '<br>')}
            </div>
            <div class="email-signature">
                Best regards,<br>
                <strong>Your Name</strong><br>
                Your Contact Information
            </div>
        `;
    }


    displayInterviewQA(content, data) {
        const output = document.getElementById('interview-content');
        // Parse mock Q&A or use actual API response
        const qaPairs = this.parseInterviewResponse(content);

        output.innerHTML = qaPairs.map((qa, index) => `
            <div class="interview-qa">
                <div class="question">${index + 1}. ${qa.question}</div>
                <div class="answer">${qa.answer}</div>
            </div>
        `).join('');
    }

    parseInterviewResponse(response) {
        // Mock parsing - in real implementation, you'd parse the actual API response
        return [
            {
                question: "Tell me about yourself and why you're interested in this position.",
                answer: "I am a passionate professional with X years of experience in [industry/field]. I'm excited about this opportunity because [specific reason related to company/job]. In my previous roles, I've [key achievement]. I'm eager to bring my skills in [relevant skills] to contribute to your team's success."
            },
            {
                question: "What are your greatest strengths?",
                answer: "My greatest strengths include [skill 1], [skill 2], and [skill 3]. For example, in my last project, I [specific example]. I'm also strong in [soft skill] and have a proven track record of [achievement]."
            },
            {
                question: "Describe a challenging situation you faced and how you handled it.",
                answer: "In a previous role, I encountered [challenge]. I approached it by [steps taken]. The result was [positive outcome]. This experience taught me [lesson learned] and improved my ability to [skill improved]."
            },
            {
                question: "Where do you see yourself in 5 years?",
                answer: "In 5 years, I envision myself [career goal] while [personal development goal]. I'm committed to continuous learning and growth in [field/industry]. I hope to take on [responsibility] and contribute to [company/team goals]."
            },
            {
                question: "Why should we hire you?",
                answer: "You should hire me because I bring [unique skill/experience] that aligns perfectly with your needs. My track record shows [achievement]. I'm passionate about [company mission/aspect of job] and I'm excited to contribute to your team's success."
            }
        ];
    }

    copyToClipboard(targetId) {
        const content = document.getElementById(targetId);
        const text = content.textContent || content.innerText;

        navigator.clipboard.writeText(text).then(() => {
            this.showNotification('Copied to clipboard!', 'success');
        }).catch(() => {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            this.showNotification('Copied to clipboard!', 'success');
        });
    }


    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;

        // Add styles if not already added
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 12px 20px;
                    border-radius: 8px;
                    color: white;
                    font-weight: 500;
                    z-index: 1001;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    max-width: 300px;
                    animation: slideIn 0.3s ease;
                }
                .notification-success { background: #10b981; }
                .notification-error { background: #ef4444; }
                .notification-info { background: #3b82f6; }
                .notification-close {
                    background: none;
                    border: none;
                    color: white;
                    cursor: pointer;
                    font-size: 18px;
                    padding: 0;
                    width: 20px;
                    height: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // Close button functionality
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });

        // Auto remove after 4 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 4000);
    }

    displayError(outputId, message) {
        const output = document.getElementById(outputId);
        output.innerHTML = `
            <div class="error-message" style="text-align: center; padding: 40px; color: #ef4444;">
                <p>❌ ${message}</p>
                <p style="margin-top: 10px; font-size: 0.9rem; color: #64748b;">
                    Please check your inputs and try again.
                </p>
            </div>
        `;
    }

    saveToLocalStorage() {
        // Debounce localStorage writes to improve performance
        const debounceKey = 'saveToLocalStorage';
        if (this.debounceTimers.has(debounceKey)) {
            clearTimeout(this.debounceTimers.get(debounceKey));
        }
        
        const timeoutId = setTimeout(() => {
            try {
                const data = {
                    currentTab: this.currentTab,
                    resume: this.getFormData('resume'),
                    email: this.getFormData('email'),
                    interview: this.getFormData('interview')
                };
                
                localStorage.setItem('aiAssistantData', JSON.stringify(data));
                this.debounceTimers.delete(debounceKey);
            } catch (error) {
                console.warn('Failed to save to localStorage:', error);
            }
        }, 500); // 500ms debounce
        
        this.debounceTimers.set(debounceKey, timeoutId);
    }

    loadFromLocalStorage() {
        try {
            const data = localStorage.getItem('aiAssistantData');
            if (!data) return;
            
            const parsed = JSON.parse(data);
            
            // Batch DOM updates for better performance
            const updates = [];
            
            // Load resume data
            if (parsed.resume) {
                Object.entries(parsed.resume).forEach(([key, value]) => {
                    const element = document.getElementById(key);
                    if (element) updates.push(() => element.value = value);
                });
            }

            // Load email data
            if (parsed.email) {
                Object.entries(parsed.email).forEach(([key, value]) => {
                    const element = document.getElementById('email-' + key);
                    if (element) updates.push(() => element.value = value);
                });
            }

            // Load interview data
            if (parsed.interview) {
                Object.entries(parsed.interview).forEach(([key, value]) => {
                    const element = document.getElementById(key);
                    if (element) updates.push(() => element.value = value);
                });
            }
            
            // Execute all updates in a single frame
            requestAnimationFrame(() => {
                updates.forEach(update => update());
                
                // Load current tab last
                if (parsed.currentTab) {
                    this.showTab(parsed.currentTab);
                }
            });
            
        } catch (error) {
            console.error('Error loading from localStorage:', error);
            // Clear corrupted data
            localStorage.removeItem('aiAssistantData');
        }
    }

    // Mock response generators for development
    generateMockResume() {
        return `Professional Resume generated successfully! This is a mock response that will be replaced with actual AI-generated content when you integrate the Groq API.`;
    }

    generateMockEmail() {
        return `Dear Hiring Manager,

I am writing to express my interest in the Software Engineer position at your company. With my background in software development and passion for creating innovative solutions, I am excited about the opportunity to contribute to your team.

In my previous roles, I have successfully [achievement]. I am particularly drawn to your company because [reason].

I would welcome the opportunity to discuss how my skills and experience align with your needs. Thank you for considering my application.

Best regards,
Your Name`;
    }

    generateMockInterviewQA() {
        return `Interview questions and answers generated successfully! This mock response will be replaced with tailored questions based on the job title and experience level you specify.`;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AIAssistant();
});
