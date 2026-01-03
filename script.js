// ═══════════════════════════════════════════════════════════
// STATE MANAGEMENT
// ═══════════════════════════════════════════════════════════

const assessmentState = {
    selections: {},
    totalIndicators: 15,
    get completedCount() {
        return Object.keys(this.selections).length;
    },
    get isComplete() {
        return this.completedCount === this.totalIndicators;
    },
    get totalScore() {
        return Object.values(this.selections).reduce((sum, val) => sum + val, 0);
    }
};

// ═══════════════════════════════════════════════════════════
// INSIGHT MESSAGES
// ═══════════════════════════════════════════════════════════

const insightMessages = [
    { threshold: 0, message: "Select indicators to build a clearer picture of your system." },
    { threshold: 1, message: "Initial patterns are beginning to emerge..." },
    { threshold: 3, message: "Building a more complete understanding of your system..." },
    { threshold: 5, message: "Key patterns are becoming visible across multiple areas..." },
    { threshold: 8, message: "A clearer picture is forming across regulation systems..." },
    { threshold: 11, message: "Nearly complete — final patterns are emerging..." },
    { threshold: 14, message: "Finalizing your system snapshot..." }
];

// ═══════════════════════════════════════════════════════════
// OUTCOME CONTENT
// ═══════════════════════════════════════════════════════════

const outcomeRanges = {
    regulated: {
        range: [15, 25],
        title: "Relatively Regulated",
        content: `
            <h3>Overall Pattern</h3>
            <p>Your snapshot suggests a system that is generally maintaining balance and responding appropriately to daily demands. Most regulatory mechanisms appear to be functioning within expected parameters.</p>
            
            <h3>What This Often Reflects</h3>
            <p>People in this range typically show:</p>
            <ul>
                <li>Effective stress response and recovery patterns</li>
                <li>Adequate sleep quality and circadian alignment</li>
                <li>Balanced inflammatory and immune responses</li>
                <li>Stable cognitive and emotional regulation</li>
            </ul>
            
            <h3>Common Patterns</h3>
            <p>At this level, minor fluctuations are normal and expected. The body's regulatory systems are generally adaptive and resilient to typical stressors.</p>
            
            <h3>Supportive Approaches</h3>
            <p>People in this range often benefit from:</p>
            <ul>
                <li>Maintaining current healthy routines and sleep hygiene</li>
                <li>Continuing regular physical activity and movement</li>
                <li>Preventive stress management practices</li>
                <li>Nutrient-dense whole foods to support ongoing balance</li>
                <li>Regular check-ins to monitor any emerging patterns</li>
            </ul>
        `
    },
    mild: {
        range: [26, 35],
        title: "Mild Dysregulation",
        content: `
            <h3>Overall Pattern</h3>
            <p>Your snapshot suggests some areas of your regulatory systems are experiencing mild strain. While not severe, these patterns indicate your body is working harder to maintain balance in certain areas.</p>
            
            <h3>What This Often Reflects</h3>
            <p>People in this range typically show:</p>
            <ul>
                <li>Occasional difficulty with stress recovery</li>
                <li>Some sleep disruption or energy fluctuations</li>
                <li>Mild inflammatory or digestive irregularities</li>
                <li>Periodic cognitive fog or emotional reactivity</li>
            </ul>
            
            <h3>Common Patterns</h3>
            <p>At this level, symptoms may come and go, often linked to specific triggers like poor sleep, increased demands, or dietary factors. The body is still compensating effectively most of the time.</p>
            
            <h3>Supportive Approaches</h3>
            <p>People in this range often benefit from:</p>
            <ul>
                <li>Prioritizing sleep consistency and quality</li>
                <li>Implementing regular stress-reduction practices (breathwork, gentle movement)</li>
                <li>Identifying and reducing inflammatory dietary triggers</li>
                <li>Supporting nervous system regulation through routine and rhythm</li>
                <li>Targeted nutritional support for identified areas of strain</li>
                <li>Monitoring patterns to prevent progression</li>
            </ul>
        `
    },
    ongoing: {
        range: [36, 45],
        title: "Ongoing Strain",
        content: `
            <h3>Overall Pattern</h3>
            <p>Your snapshot suggests multiple regulatory systems are experiencing persistent strain. Your body is working significantly harder to maintain basic functions, and compensatory mechanisms may be becoming less effective.</p>
            
            <h3>What This Often Reflects</h3>
            <p>People in this range typically show:</p>
            <ul>
                <li>Chronic stress activation with poor recovery</li>
                <li>Significant sleep disruption and energy depletion</li>
                <li>Elevated inflammation and immune dysregulation</li>
                <li>Frequent digestive issues and gut-brain axis disruption</li>
                <li>Notable cognitive impairment and emotional volatility</li>
            </ul>
            
            <h3>Common Patterns</h3>
            <p>At this level, symptoms are more persistent and interconnected. Multiple systems are affecting each other, creating cascading effects. Daily functioning may be noticeably impacted.</p>
            
            <h3>Supportive Approaches</h3>
            <p>People in this range often benefit from:</p>
            <ul>
                <li>Comprehensive assessment of underlying physiological imbalances</li>
                <li>Structured nervous system regulation protocols</li>
                <li>Aggressive sleep optimization strategies</li>
                <li>Anti-inflammatory dietary interventions</li>
                <li>Targeted supplementation to support depleted systems</li>
                <li>Reduction of physical and cognitive load where possible</li>
                <li>Professional guidance to address root causes systematically</li>
                <li>Regular monitoring and adjustment of interventions</li>
            </ul>
        `
    },
    high: {
        range: [46, 60],
        title: "High System Load",
        content: `
            <h3>Overall Pattern</h3>
            <p>Your snapshot suggests severe and widespread dysregulation across multiple physiological systems. Compensatory mechanisms appear significantly compromised, and your body is under substantial ongoing strain.</p>
            
            <h3>What This Often Reflects</h3>
            <p>People in this range typically show:</p>
            <ul>
                <li>Severe chronic stress with minimal recovery capacity</li>
                <li>Profound sleep disruption and chronic fatigue</li>
                <li>Widespread inflammation and immune compromise</li>
                <li>Significant pain and physical dysfunction</li>
                <li>Severe cognitive impairment and emotional dysregulation</li>
                <li>Multiple interconnected system failures</li>
            </ul>
            
            <h3>Common Patterns</h3>
            <p>At this level, symptoms are severe, persistent, and significantly impact quality of life. The body's ability to self-regulate is substantially impaired, and professional intervention is strongly recommended.</p>
            
            <h3>Supportive Approaches</h3>
            <p>People in this range often benefit from:</p>
            <ul>
                <li>Immediate professional medical and integrative care assessment</li>
                <li>Comprehensive testing to identify root physiological imbalances</li>
                <li>Intensive nervous system restoration protocols</li>
                <li>Strict sleep hygiene and circadian rhythm restoration</li>
                <li>Therapeutic-grade anti-inflammatory interventions</li>
                <li>Targeted nutritional and supplemental support for multiple systems</li>
                <li>Significant reduction of all non-essential stressors</li>
                <li>Structured, supervised recovery program</li>
                <li>Regular professional monitoring and intervention adjustment</li>
                <li>Consideration of underlying chronic conditions or triggers</li>
            </ul>
            
            <p style="margin-top: 1.5rem; padding: 1rem; background: #FFF4E6; border-left: 3px solid #C68642; border-radius: 6px;">
                <strong>Important:</strong> This level of dysregulation warrants professional attention. We strongly recommend scheduling a consultation to develop a comprehensive, personalized recovery plan.
            </p>
        `
    }
};

// ═══════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
    initializeAssessment();
});

function initializeAssessment() {
    // Attach event listeners to all option buttons
    const optionButtons = document.querySelectorAll('.option-btn');
    optionButtons.forEach(button => {
        button.addEventListener('click', handleOptionClick);
    });

    // Initialize CTA buttons
    const primaryCTA = document.querySelector('.cta-btn.primary');
    const secondaryCTA = document.querySelector('.cta-btn.secondary');

    primaryCTA.addEventListener('click', () => {
        alert('Consultation scheduling would open here. This is a demo.');
    });

    secondaryCTA.addEventListener('click', () => {
        alert('Question form would open here. This is a demo.');
    });
}

// ═══════════════════════════════════════════════════════════
// INTERACTION HANDLERS
// ═══════════════════════════════════════════════════════════

function handleOptionClick(event) {
    const button = event.currentTarget;
    const card = button.closest('.status-card');
    const indicator = card.dataset.indicator;
    const value = parseInt(button.dataset.value);

    // Remove previous selection in this card
    const siblings = card.querySelectorAll('.option-btn');
    siblings.forEach(btn => btn.classList.remove('selected'));

    // Add selection to clicked button
    button.classList.add('selected');

    // Mark card as completed
    card.classList.add('completed');

    // Update state
    assessmentState.selections[indicator] = value;

    // Module 1 Completion Check (Specific to Regulation & Stress)
    const mod1Indicators = ['stress-response', 'recovery-capacity', 'nervous-system'];
    const mod1Complete = mod1Indicators.every(ind => assessmentState.selections[ind]);

    if (mod1Complete) {
        const reinforcement = document.getElementById('mod1-reinforcement');
        if (reinforcement && reinforcement.style.display === 'none') {
            reinforcement.style.display = 'block';
            reinforcement.style.opacity = '0';
            setTimeout(() => {
                reinforcement.style.transition = 'opacity 0.5s ease';
                reinforcement.style.opacity = '1';
            }, 10);
        }
    }

    // Update UI
    updateLiveInsight();
    updateProgress();

    // Check if assessment is complete
    if (assessmentState.isComplete) {
        revealOutcome();
    }
}

// ═══════════════════════════════════════════════════════════
// UI UPDATES
// ═══════════════════════════════════════════════════════════

function updateLiveInsight() {
    const count = assessmentState.completedCount;
    const insightText = document.getElementById('insightText');

    // Find appropriate message
    let message = insightMessages[0].message;
    for (let i = insightMessages.length - 1; i >= 0; i--) {
        if (count >= insightMessages[i].threshold) {
            message = insightMessages[i].message;
            break;
        }
    }

    // Smooth text transition
    insightText.style.opacity = '0.5';
    setTimeout(() => {
        insightText.textContent = message;
        insightText.style.opacity = '1';
    }, 150);
}

function updateProgress() {
    const count = assessmentState.completedCount;
    const total = assessmentState.totalIndicators;
    const percentage = (count / total) * 100;

    const progressFill = document.getElementById('progressFill');
    const progressLabel = document.getElementById('progressLabel');

    progressFill.style.width = `${percentage}%`;
    progressLabel.textContent = `${count} of ${total} indicators selected`;
}

function revealOutcome() {
    const score = assessmentState.totalScore;
    const outcomePanel = document.getElementById('outcomePanel');
    const outcomeContent = document.getElementById('outcomeContent');

    // Determine outcome range
    let outcomeData = null;
    for (const [key, data] of Object.entries(outcomeRanges)) {
        const [min, max] = data.range;
        if (score >= min && score <= max) {
            outcomeData = data;
            break;
        }
    }

    if (!outcomeData) {
        console.error('Score out of expected range:', score);
        return;
    }

    // Populate content
    outcomeContent.innerHTML = `
        <div style="background: #F0F7FA; padding: 1.5rem; border-radius: 8px; margin-bottom: 1.5rem;">
            <h3 style="margin-top: 0; color: #2C5F7C;">${outcomeData.title}</h3>
            <p style="margin-bottom: 0; font-size: 0.9rem; color: #4A5F6B;">Based on your selections across all 15 indicators</p>
        </div>
        ${outcomeData.content}
    `;

    // Reveal panel with smooth animation
    setTimeout(() => {
        outcomePanel.classList.add('visible');

        // Smooth scroll to outcome
        setTimeout(() => {
            outcomePanel.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 300);
    }, 500);
}

// ═══════════════════════════════════════════════════════════
// SMOOTH SCROLL BEHAVIOR
// ═══════════════════════════════════════════════════════════

// Add smooth scroll behavior for the entire page
document.documentElement.style.scrollBehavior = 'smooth';

// Optional: Add subtle scroll progress indicator
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercentage = (scrollTop / scrollHeight) * 100;

    // Could add a subtle progress indicator here if desired
});
