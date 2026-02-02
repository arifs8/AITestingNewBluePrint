import { TestGeneratorAgent } from './agent.js';
import { OllamaTool } from './ollama_tool.js';

const state = {
    selectedType: 'Functional',
    isGenerating: false,
    agent: new TestGeneratorAgent(),
    currentSuite: null
};

const UI = {
    statusDot: document.querySelector('.dot'),
    statusText: document.getElementById('status-text'),
    generateBtn: document.getElementById('generate-btn'),
    input: document.getElementById('user-input'),
    output: document.getElementById('output-area'),
    chips: document.querySelectorAll('.chip'),
    copyBtn: document.getElementById('copy-btn'),
    downloadBtn: document.getElementById('download-btn'),
    toast: document.getElementById('toast'),
    toastMsg: document.getElementById('toast-message')
};

// 1. Initialization & Handshake (Layer 3 Call)
async function checkOllamaConnection() {
    const isConnected = await OllamaTool.checkConnection();
    if (isConnected) {
        UI.statusDot.classList.add('connected');
        UI.statusText.textContent = 'Ollama Connected';
    } else {
        UI.statusDot.classList.remove('connected');
        UI.statusText.textContent = 'Ollama Offline';
    }
}

// 2. Chip Selection
UI.chips.forEach(chip => {
    chip.addEventListener('click', () => {
        UI.chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state.selectedType = chip.dataset.type;
    });
});

// 3. Generation Logic (Layer 2 Call)
UI.generateBtn.addEventListener('click', async () => {
    const requirement = UI.input.value.trim();
    if (!requirement) return showToast('Please enter a requirement.', 'error');

    setLoading(true);
    UI.output.innerHTML = `
        <div class="placeholder-state">
            <i data-lucide="loader-2" class="spin"></i>
            <p>Analyzing requirements and generating BLAST strategy...</p>
        </div>
    `;
    lucide.createIcons();

    try {
        // Delegate to Agent (Layer 2)
        const tests = await state.agent.execute(requirement, state.selectedType);
        state.currentSuite = tests;
        renderTests(tests);
        showToast('Test suite generated successfully!');
    } catch (error) {
        showToast('Generation failed: ' + error.message, 'error');
        renderPlaceholder();
    } finally {
        setLoading(false);
    }
});

// 4. Action Buttons
UI.copyBtn.addEventListener('click', () => {
    if (!state.currentSuite) return showToast('Nothing to copy', 'error');
    const json = JSON.stringify(state.currentSuite, null, 2);
    navigator.clipboard.writeText(json);
    showToast('JSON copied to clipboard!');
});

UI.downloadBtn.addEventListener('click', () => {
    if (!state.currentSuite) return showToast('Nothing to download', 'error');

    // Create Markdown version
    const suite = state.currentSuite;
    let md = `# ${suite.test_suite_name}\n\n`;
    suite.test_cases.forEach(tc => {
        md += `## ${tc.id}: ${tc.title}\n`;
        md += `**Description:** ${tc.description}\n`;
        md += `**Priority:** ${tc.priority}\n`;
        md += `**Expected Result:** ${tc.expected_result}\n\n`;
        md += `### Steps\n`;
        tc.steps.forEach((s, i) => md += `${i + 1}. ${s}\n`);
        md += `\n---\n\n`;
    });

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${suite.test_suite_name.replace(/\s+/g, '_')}.md`;
    a.click();
    showToast('Markdown report downloaded!');
});

// 5. Rendering (View Logic)
function renderTests(data) {
    if (!data.test_cases) return renderPlaceholder();

    UI.output.innerHTML = '';
    const suiteTitle = document.createElement('h3');
    suiteTitle.className = 'tc-title';
    suiteTitle.style.marginBottom = '1.5rem';
    suiteTitle.style.textAlign = 'center';
    suiteTitle.style.borderBottom = '1px solid var(--border)';
    suiteTitle.style.paddingBottom = '1rem';
    suiteTitle.textContent = data.test_suite_name || 'Generated Suite';
    UI.output.appendChild(suiteTitle);

    data.test_cases.forEach((tc, index) => {
        const card = document.createElement('div');
        const typeClass = state.selectedType.toLowerCase().split(' ')[0];
        card.className = `test-card ${typeClass}`;
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <div class="tc-header">
                <span class="tc-id">${tc.id || 'TC-' + (index + 1)}</span>
                <span class="badge" style="background: ${getPriorityColor(tc.priority)}">${tc.priority || 'Medium'}</span>
            </div>
            <div class="tc-title">${tc.title}</div>
            <div class="tc-content">${tc.description}</div>
            <div class="tc-meta">
                <div class="tc-content"><strong><i data-lucide="crosshair" style="width:14px; height:14px; vertical-align: middle; margin-right:4px"></i> Expected:</strong> ${tc.expected_result}</div>
            </div>
            ${renderSteps(tc.steps)}
        `;
        UI.output.appendChild(card);
    });
    lucide.createIcons();
}

function renderSteps(steps) {
    if (!steps || !steps.length) return '';
    return `
        <div class="step-list">
            <div style="font-size: 0.8rem; font-weight: 700; color: var(--text-muted); margin-bottom: 0.5rem; text-transform: uppercase;">Execution Steps</div>
            <ol>
                ${steps.map(s => `<li>${s}</li>`).join('')}
            </ol>
        </div>
    `;
}

function renderPlaceholder() {
    UI.output.innerHTML = `
        <div class="placeholder-state">
            <i data-lucide="bot"></i>
            <p>Awaiting requirements to begin analysis...</p>
        </div>
    `;
    lucide.createIcons();
}

function getPriorityColor(priority) {
    const p = (priority || '').toLowerCase();
    if (p.includes('high')) return 'var(--error)';
    if (p.includes('low')) return 'var(--success)';
    return 'var(--warning)';
}

function setLoading(isLoading) {
    state.isGenerating = isLoading;
    UI.generateBtn.disabled = isLoading;
    if (isLoading) {
        UI.generateBtn.innerHTML = '<i data-lucide="loader-2" class="spin"></i> Analyzing Strategy...';
        lucide.createIcons();
    } else {
        UI.generateBtn.innerHTML = '<span class="btn-text">Execute BLAST Strategy</span><i data-lucide="sparkles"></i>';
        lucide.createIcons();
    }
}

function showToast(message, type = 'success') {
    UI.toastMsg.textContent = message;
    UI.toast.classList.remove('hidden');
    UI.toast.style.borderLeft = `4px solid ${type === 'success' ? 'var(--success)' : 'var(--error)'}`;

    setTimeout(() => {
        UI.toast.classList.add('hidden');
    }, 3000);
}

// Check on load
checkOllamaConnection();
setInterval(checkOllamaConnection, 10000); // Poll every 10s
