const SENSORIUM_DATA = {
    "project_id": "ANAHUAC-METAC-2026-V1",
    "metadata": {
        "title": "Sensorium Cognitivo 4D: Arquitectura del Pensamiento",
        "author": "Josué Salvador Rodríguez Sánchez",
        "position": "Arquitectura Instruccional",
        "institution": "Anáhuac Online",
        "version": "1.0.0",
        "copyright": "© 2026 - Propiedad Intelectual Exclusiva"
    },
    "bibliography": [
        "Vygotsky, L. S. (1978). Mind in society: The development of higher psychological processes. Harvard University Press.",
        "Luria, A. R. (1976). The working brain: An introduction to neuropsychology. Basic Books.",
        "Minsky, M. (1985). The Society of Mind. Simon & Schuster.",
        "Goldhammer, F. (2012). Measuring capacity, effort, and style: The use of reaction time of digital items. Psychological Test and Assessment Modeling.",
        "Maniscalco, B., & Lau, (2012). A signal detection theoretic approach for estimating metacognitive sensitivity from confidence ratings. Consciousness and Cognition.",
        "Dent & Koenka (2016). The relation between self-regulated learning and academic achievement: A meta-analysis and review.",
        "Greiff, S. (2015). Computer-based assessment of complex problem solving and metacognition."
    ],
    "audit_results": {
        "cronbach_alpha": 0.810,
        "factor_loading": 0.82,
        "parsimony": "65%",
        "n_original": 52,
        "n_optimized": 18
    },
    "research_hierarchy": {
        "ancestor": {
            "name": "Modelo Ortiz Saavedra (2020)",
            "status": "Ancestro Directo / Antesala",
            "capacity": "52 ítems",
            "focus": "Evaluación General de Autorregulación"
        },
        "evolution": {
            "name": "Propuesta Josué Salvador Rodríguez Sánchez (2026)",
            "status": "Evolución Validada",
            "capacity": "18 ítems optimizados",
            "focus": "Psicometría Computacional del Proceso Superior",
            "innovation": "Reducción estratégica del 65% de la carga cognitiva (Parsimonia)."
        }
    },
    "mathematical_modeling": {
        "tri_3pl": {
            "name": "Item Response Theory 3PL",
            "description": "Implementación del Modelo TRI 3PL: Probabilidad de acierto condicionada al rasgo latente (θ), considerando el control de azar (c).",
            "equation": "P_i(θ) = c_i + (1 - c_i) * [exp(a_i(θ - b_i)) / (1 + exp(a_i(θ - b_i)))]"
        },
        "audit_metrics": {
            "consistency": {
                "metric": "Alfa de Cronbach",
                "value": 0.810,
                "label": "Sello de Consistencia Interna"
            },
            "factor_structure": {
                "method": "EFA (Análisis Factorial Exploratorio)",
                "rotation": "Varimax",
                "average_loading": 0.82
            },
            "parsimony_principle": {
                "concept": "Principio de Parsimonia",
                "optimization": "Reducción del 65% (52 a 18 reactivos)",
                "impact": "Máxima potencia estadística con mínima fatiga cognitiva."
            }
        }
    },
    "historical_validation": [
        { "event": "Fundamentos de Mediación Semiótica", "author": "Vygotsky", "year": 1978, "desc": "Bases de la autorregulación superior." },
        { "event": "Bloques Funcionales del Cerebro", "author": "Luria", "year": 1976, "desc": "Evaluación del tercer bloque funcional (regulación)." },
        { "event": "La Sociedad de la Mente (Agentes)", "author": "Minsky", "year": 1985, "desc": "Modelado de agentes de monitoreo cognitivo." },
        { "event": "Medición de Capacidad y Latencia", "author": "Goldhammer", "year": 2012, "desc": "La latencia como variable crítica del proceso." },
        { "event": "Eficiencia Metacognitiva (Meta-d')", "author": "Maniscalco & Lau", "year": 2012, "desc": "Precisión del monitoreo sobre el acierto." },
        { "event": "Meta-Análisis de Autorregulación", "author": "Dent & Koenka", "year": 2016, "desc": "Capacidad predictiva del éxito académico." },
        { "event": "Solución de Problemas Complejos", "author": "Greiff", "year": 2015, "desc": "Evaluación dinámica mediada por computadora." },
        { "event": "Evaluación de Autorregulación (UNAM)", "author": "Ortiz Saavedra", "year": 2020, "desc": "Ancestro directo: 52 reactivos midiendo Planeación, Monitoreo y Evaluación." }
    ],
    "items_validado": [
        { "id": "P_01", "dimension": "Planeación", "text": "Antes de comenzar, defino claramente qué quiero lograr con esta tarea.", "coordinates": { "a": 1.5, "b": -1.0, "latency": 4.2, "metacognition": 0.85 } },
        { "id": "P_02", "dimension": "Planeación", "text": "Pienso en varias formas de resolver el problema antes de elegir una.", "coordinates": { "a": 0.8, "b": -0.5, "latency": 6.8, "metacognition": 0.62 } },
        { "id": "P_03", "dimension": "Planeación", "text": "Identifico los materiales o información que necesito para completar el trabajo.", "coordinates": { "a": 1.2, "b": -0.8, "latency": 3.5, "metacognition": 0.78 } },
        { "id": "P_04", "dimension": "Planeación", "text": "Calculo cuánto tiempo me tomará terminar la actividad antes de iniciar.", "coordinates": { "a": 1.1, "b": 0.2, "latency": 15.1, "metacognition": 0.55 } },
        { "id": "P_05", "dimension": "Planeación", "text": "Recuerdo lo que ya sé sobre el tema para facilitar mi aprendizaje.", "coordinates": { "a": 1.4, "b": -1.5, "latency": 2.1, "metacognition": 0.92 } },
        { "id": "P_06", "dimension": "Planeación", "text": "Diseño un plan paso a paso antes de empezar a trabajar.", "coordinates": { "a": 1.3, "b": 0.1, "latency": 12.4, "metacognition": 0.70 } },
        { "id": "M_01", "dimension": "Monitoreo", "text": "Me doy cuenta cuando dejo de prestar atención a lo que estoy leyendo o haciendo.", "coordinates": { "a": 2.1, "b": 0.0, "latency": 2.3, "metacognition": 0.95 } },
        { "id": "M_02", "dimension": "Monitoreo", "text": "Si una estrategia no me está funcionando, busco una alternativa de inmediato.", "coordinates": { "a": 1.9, "b": 0.5, "latency": 8.9, "metacognition": 0.88 } },
        { "id": "M_03", "dimension": "Monitoreo", "text": "Me detengo periódicamente para verificar si estoy entendiendo el material.", "coordinates": { "a": 1.8, "b": -0.2, "latency": 5.4, "metacognition": 0.82 } },
        { "id": "M_04", "dimension": "Monitoreo", "text": "Ajusto mi ritmo de trabajo dependiendo de la dificultad de la tarea.", "coordinates": { "a": 1.6, "b": 0.3, "latency": 4.7, "metacognition": 0.79 } },
        { "id": "M_05", "dimension": "Monitoreo", "text": "Me pregunto si estoy cumpliendo con los objetivos mientras avanzo.", "coordinates": { "a": 1.7, "b": 0.6, "latency": 3.1, "metacognition": 0.84 } },
        { "id": "M_06", "dimension": "Monitoreo", "text": "Corrijo mis errores en el momento en que los detecto.", "coordinates": { "a": 2.0, "b": 0.1, "latency": 1.8, "metacognition": 0.98 } },
        { "id": "E_01", "dimension": "Evaluación", "text": "Al terminar, comparo mis resultados con los objetivos que me planteé al inicio.", "coordinates": { "a": 1.2, "b": 1.5, "latency": 9.2, "metacognition": 0.65 } },
        { "id": "E_02", "dimension": "Evaluación", "text": "Reflexiono sobre cómo puedo aplicar lo aprendido en otras áreas o materias.", "coordinates": { "a": 1.7, "b": -1.2, "latency": 18.5, "metacognition": 0.81 } },
        { "id": "E_03", "dimension": "Evaluación", "text": "Analizo si las estrategias que utilicé fueron las más efectivas.", "coordinates": { "a": 1.5, "b": 0.8, "latency": 7.3, "metacognition": 0.74 } },
        { "id": "E_04", "dimension": "Evaluación", "text": "Identifico qué aspectos de mi forma de trabajar puedo mejorar en el futuro.", "coordinates": { "a": 1.4, "b": 0.4, "latency": 5.9, "metacognition": 0.77 } },
        { "id": "E_05", "dimension": "Evaluación", "text": "Evalúo si el esfuerzo realizado valió la pena respecto al resultado obtenido.", "coordinates": { "a": 1.1, "b": 1.1, "latency": 4.1, "metacognition": 0.68 } },
        { "id": "E_06", "dimension": "Evaluación", "text": "Resumo mentalmente las ideas principales después de finalizar la tarea.", "coordinates": { "a": 1.3, "b": 0.7, "latency": 2.8, "metacognition": 0.72 } }
    ],
    "thresholds": {
        "quality_confidence_plane": { "a": 1.3, "color": "red", "label": "Plano de Confianza Crítica" }
    }
};
