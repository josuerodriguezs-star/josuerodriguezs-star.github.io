/**
 * SENSORIUM COGNITIVO 4D - Logic (Local Data Version)
 */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    try {
        // Use the global constant from data.js instead of fetch
        if (typeof SENSORIUM_DATA === 'undefined') {
            throw new Error("La fuente de datos (data.js) no se ha cargado correctamente.");
        }

        const data = SENSORIUM_DATA;
        console.log("Sensorium Data Ready (Local Mode):", data);

        setupHero(data);
        populateTheory(data);
        populateEvidence(data);
        render4DMap(data);
        setupBibliography();
        setupNarrativeAnimations();

    } catch (error) {
        console.error("Initialization Failed:", error);
        showError(error.message);
    }
}

function showError(msg) {
    const errDiv = document.createElement('div');
    errDiv.style = "position:fixed; top:20px; left:50%; transform:translateX(-50%); background:rgba(255,0,0,0.9); color:white; padding:15px; border-radius:10px; z-index:10000; font-family:sans-serif; box-shadow: 0 0 20px rgba(0,0,0,0.5); border: 2px solid white;";
    errDiv.innerHTML = `<strong>Error de Carga:</strong><br>${msg}`;
    document.body.appendChild(errDiv);
}

function setupHero(data) {
    const heroBg = document.getElementById('hero-bg'); // ID exacto del HTML
    window.addEventListener('scroll', () => {
        if (heroBg) {
            let offset = window.pageYOffset;
            heroBg.style.backgroundPositionY = offset * 0.7 + "px";
        }
    });
}

function populateTheory(data) {
    const theoryGrid = document.getElementById('theory-grid');
    if (!theoryGrid || !data.historical_validation) return;

    theoryGrid.innerHTML = data.historical_validation.map(info => `
        <div class="theory-card glass-pane reveal" style="padding: 25px; border-top: 2px solid var(--accent-cian);">
            <div style="font-size: 0.7rem; color: var(--accent-cian); font-family: monospace; margin-bottom: 10px;">[ADN_TEÓRICO_ID_${info.year}]</div>
            <h3 class="glow-cian" style="font-size: 1.4rem;">${info.author} (${info.year})</h3>
            <p style="font-size: 0.85rem; color: #fff; font-weight: 700; margin: 10px 0;">${info.event}</p>
            <p style="font-size: 0.8rem; color: #aaa; line-height: 1.6;">${info.desc}</p>
        </div>
    `).join('');
}

function populateEvidence(data) {
    const results = data.audit_results;
    const hierarchy = data.research_hierarchy;
    const evidenceContainer = document.getElementById('evidence-data');
    const evolucionMetrics = document.getElementById('evolucion-metrics');

    // Update Evolution Cards
    const evolContainer = document.querySelector('.evolution-container');
    if (evolContainer) {
        const ancestorCard = evolContainer.querySelector('.ancestor-card');
        const evolutionCard = evolContainer.querySelector('.evolution-card-real');

        if (ancestorCard) {
            ancestorCard.innerHTML = `
                <h3>Modelo Ancestral</h3>
                <p class="glow-magenta" style="font-weight: 700;">${hierarchy.ancestor.name}</p>
                <div class="divider" style="margin: 20px 0; width: 40px; background: #444;"></div>
                <ul style="list-style: none; line-height: 1.8;">
                    <li><strong>Estatus:</strong> ${hierarchy.ancestor.status}</li>
                    <li><strong>Capacidad:</strong> ${hierarchy.ancestor.capacity}</li>
                    <li><strong>Enfoque:</strong> ${hierarchy.ancestor.focus}</li>
                </ul>
            `;
        }

        if (evolutionCard) {
            evolutionCard.innerHTML = `
                <h3>Propuesta Consolidada</h3>
                <p class="glow-cian" style="font-weight: 700;">${hierarchy.evolution.name}</p>
                <div class="divider" style="margin: 20px 0; width: 40px; background: var(--accent-cian);"></div>
                <ul style="list-style: none; line-height: 1.8;">
                    <li><strong>Estatus:</strong> ${hierarchy.evolution.status}</li>
                    <li><strong>Parsimonia:</strong> ${results.parsimony} (Optimizado)</li>
                    <li class="glow-lime" style="font-size: 0.85rem; margin-top:10px;"><em>${hierarchy.evolution.innovation}</em></li>
                </ul>
            `;
        }
    }

    const metricsHTML = `
        <div class="stats-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px;">
            <div class="stat-item glass-pane" style="border-top: 2px solid var(--accent-magenta);">
                <span class="stat-value glow-magenta" style="font-size: 2.5rem; display: block;">${results.cronbach_alpha}</span>
                <span class="stat-label">Alfa de Cronbach</span>
                <p style="font-size: 0.7rem; margin-top: 10px;">Sello de Consistencia Interna.</p>
            </div>
            <div class="stat-item glass-pane" style="border-top: 2px solid var(--accent-cian);">
                <span class="stat-value glow-cian" style="font-size: 2.5rem; display: block;">${results.factor_loading}</span>
                <span class="stat-label">Carga Factorial</span>
                <p style="font-size: 0.7rem; margin-top: 10px;">Análisis Factorial Exploratorio (Varimax)</p>
            </div>
            <div class="stat-item glass-pane" style="border-top: 2px solid var(--accent-lime);">
                <span class="stat-value glow-lime" style="font-size: 2.5rem; display: block;">${results.parsimony}</span>
                <span class="stat-label">Principio de Parsimonia</span>
                <p style="font-size: 0.7rem; margin-top: 10px;">Reducción de ${results.n_original} a ${results.n_optimized} reactivos.</p>
            </div>
        </div>
    `;

    if (evidenceContainer) evidenceContainer.innerHTML = metricsHTML;
    if (evolucionMetrics) evolucionMetrics.innerHTML = metricsHTML;
}

function render4DMap(data) {
    const container = document.getElementById('plotly-map');
    const dimensiones = [
        { name: 'Planeación', color: '#00E5FF' },
        { name: 'Monitoreo', color: '#FF00E5' },
        { name: 'Evaluación', color: '#CCFF00' }
    ];

    const traces = dimensiones.map(dim => {
        const items = data.items_validado.filter(it => it.dimension === dim.name);
        return {
            x: items.map(it => it.coordinates.b),
            y: items.map(it => it.coordinates.a),
            z: items.map(it => it.coordinates.latency),
            mode: 'markers',
            name: dim.name,
            text: items.map(it => it.id),
            hoverinfo: 'text',
            hovertext: items.map(it => `<b>REACTIVO ${it.id}</b><br>${it.text.substring(0, 80)}...<br><i>Validez: ${(it.coordinates.metacognition * 100).toFixed(0)}%</i>`),
            marker: {
                size: items.map(it => it.coordinates.metacognition * 30),
                color: dim.color,
                opacity: 0.9,
                line: { color: 'white', width: 1 }
            },
            type: 'scatter3d'
        };
    });

    // PLANO DE UMBRAL PSICOMÉTRICO (a > 1.3)
    traces.push({
        type: 'surface',
        x: [[-2, 2], [-2, 2]], y: [[1.3, 1.3], [1.3, 1.3]], z: [[0, 20], [0, 20]],
        showscale: false, opacity: 0.2, colorscale: [[0, '#ff0000'], [1, '#ff0000']],
        name: 'Umbral de Calidad (a > 1.3)'
    });

    const layout = {
        template: 'plotly_dark',
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)',
        scene: {
            xaxis: { title: 'DIFICULTAD (b)', color: '#fff', gridcolor: '#333' },
            yaxis: { title: 'DISCRIMINACIÓN (a)', color: '#fff', gridcolor: '#333' },
            zaxis: { title: 'TIEMPO (s)', color: '#fff', gridcolor: '#333' },
            camera: { eye: { x: 1.8, y: 1.8, z: 1.2 } },
            aspectmode: 'cube'
        },
        margin: { l: 0, r: 0, b: 0, t: 0 },
        legend: { font: { color: '#fff' }, bgcolor: 'rgba(0,0,0,0.5)' }
    };

    const config = { responsive: true, displayModeBar: false };

    if (container) {
        Plotly.newPlot('plotly-map', traces, layout, config);

        container.on('plotly_click', (clickData) => {
            if (clickData.points[0].data.type === 'scatter3d') {
                const itemID = clickData.points[0].text;
                const item = data.items_validado.find(it => it.id === itemID);
                if (item) showTechnicalSheet(item);
            }
        });
    }
}

function showTechnicalSheet(item) {
    const details = document.getElementById('item-details');
    if (!details) return;
    details.classList.remove('hidden');
    details.innerHTML = `
        <h3 class="glow-cian">Ficha Reactivo: ${item.id}</h3>
        <p><em>${item.dimension}</em></p>
        <p style="margin: 15px 0; font-size: 1.1rem; line-height: 1.4;">"${item.text}"</p>
        <div class="params-sheet" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; font-family: monospace; border-top: 1px solid #444; padding-top: 15px;">
            <div class="param"><span>a (Disc):</span> ${item.coordinates.a}</div>
            <div class="param"><span>b (Dif):</span> ${item.coordinates.b}</div>
            <div class="param"><span>Latencia:</span> ${item.coordinates.latency}s</div>
            <div class="param"><span>M-Ratio:</span> ${item.coordinates.metacognition}</div>
        </div>
        <button onclick="document.getElementById('item-details').classList.add('hidden')" style="margin-top:20px; background:var(--accent-magenta); color:white; border:none; padding:8px 20px; border-radius:5px; cursor:pointer; font-weight:700;">Cerrar Ficha</button>
    `;
    details.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function setupBibliography() {
    const bibContainer = document.getElementById('bib-accordion');
    if (!bibContainer) return;

    if (SENSORIUM_DATA.bibliography && Array.isArray(SENSORIUM_DATA.bibliography)) {
        bibContainer.innerHTML = SENSORIUM_DATA.bibliography.map(ref => `
            <div class="bib-entry glass-pane" style="margin-bottom:10px; padding: 15px;">
                <p>${ref}</p>
            </div>
        `).join('');
    } else {
        console.warn("Bibliography data is missing or invalid in SENSORIUM_DATA.");
    }
}

function setupNarrativeAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.glass-pane, .theory-card, .evolution-card').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}
