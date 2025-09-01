const { useState } = React;

// Mensaje final de la entrevista
const mensajeFinal = `
¡Gracias por completar la entrevista!
Recuerda que cada respuesta refleja tus habilidades y experiencia.
Te recomendamos revisar tus respuestas y preparar ejemplos claros para futuras entrevistas.
¡Éxito en tu proceso laboral!
`;

function SimuladorEntrevista() {
    const [step, setStep] = useState(0);
    const [jobType, setJobType] = useState('');
    const [answers, setAnswers] = useState([]);
    const [currentAnswer, setCurrentAnswer] = useState('');
    const [cvFile, setCvFile] = useState(null);

    const preguntasPorTrabajo = {
        "Administración": [
            "¿Por qué quieres trabajar en administración?",
            "¿Cómo manejas tu tiempo y prioridades?",
            "¿Qué software de oficina dominas?",
            "¿Cómo manejas situaciones de estrés?",
            "Describe una situación donde resolviste un problema administrativo.",
            "¿Prefieres trabajar solo o en equipo?",
            "¿Qué estrategias utilizas para organizar tu trabajo?",
            "¿Cómo manejas errores o equivocaciones en tu trabajo?",
            "¿Cómo te aseguras de cumplir los plazos?",
            "¿Qué esperas aprender en este puesto?"
        ],
        "Atención al público": [
            "¿Cómo manejas un cliente difícil?",
            "¿Qué importancia tiene la comunicación en tu trabajo?",
            "¿Cómo te aseguras de que el cliente quede satisfecho?",
            "Describe una situación donde ayudaste a un cliente con éxito.",
            "¿Qué haces si no sabes la respuesta a la consulta de un cliente?",
            "¿Cómo manejas múltiples clientes al mismo tiempo?",
            "¿Cuál es tu experiencia con quejas o reclamos?",
            "¿Cómo adaptas tu trato según el tipo de cliente?",
            "¿Qué opinas sobre la paciencia y empatía en tu trabajo?",
            "¿Cómo recibes retroalimentación de tus supervisores?"
        ],
        "EntyGamer": [
            "¿Qué experiencia tienes creando videojuegos?",
            "¿Qué motores de juego dominas?",
            "¿Cómo organizas un proyecto de desarrollo de juego?",
            "¿Tienes experiencia en diseño gráfico o animación?",
            "Describe un juego que hayas creado o participado.",
            "¿Qué lenguajes de programación dominas?",
            "¿Cómo trabajas en equipo en un proyecto de videojuegos?",
            "¿Has publicado algún juego en alguna plataforma?",
            "¿Cómo pruebas y depuras un juego?",
            "¿Qué tendencias de videojuegos te interesan más?"
        ],
        "Municipio": [
            "¿Por qué quieres trabajar en el municipio?",
            "¿Cómo manejarías tareas generales y administrativas?",
            "¿Tienes experiencia en trámites o gestión pública?",
            "¿Cómo priorizas actividades cuando hay varias urgentes?",
            "Describe una situación donde ayudaste a tu comunidad.",
            "¿Qué opinas sobre el trabajo en equipo en instituciones públicas?",
            "¿Cómo manejas documentación y archivos importantes?",
            "¿Qué estrategias utilizas para mantener todo organizado?",
            "¿Cómo manejas cambios repentinos en tu agenda de trabajo?",
            "¿Qué esperas aportar al municipio si te contratamos?"
        ]
    };

    const pasos = step === 0 ? ["Seleccionar puesto"] : preguntasPorTrabajo[jobType];

    function nextStep() {
        setAnswers([...answers, currentAnswer]);
        setCurrentAnswer('');
        setStep(step + 1);
    }

    function handleCvChange(e) {
        if (e.target.files.length > 0) {
            setCvFile(e.target.files[0]);
        }
    }

    // Paso 0: selección de trabajo y adjuntar CV
    if(step === 0) {
        return (
            <div>
                <h2>Selecciona el tipo de trabajo:</h2>
                {Object.keys(preguntasPorTrabajo).map((tipo) => (
                    <button key={tipo} onClick={() => { setJobType(tipo); setStep(1); }}>{tipo}</button>
                ))}
                <div style={{marginTop:"20px"}}>
                    <label>Adjuntar CV:</label>
                    <input type="file" onChange={handleCvChange} accept=".pdf,.txt" />
                    {cvFile && <p>Archivo seleccionado: {cvFile.name}</p>}
                </div>
            </div>
        )
    }

    // Paso final: mostrar respuestas y mensaje final
    if(step > pasos.length) {
        return (
            <div>
                <h2>¡Entrevista completada!</h2>

                {cvFile && <p><b>CV adjuntado:</b> {cvFile.name}</p>}

                <ul>
                    {answers.map((a,i) => <li key={i}><b>{pasos[i]}:</b> {a}</li>)}
                </ul>

                <div style={{
                    marginTop: "20px",
                    padding: "10px",
                    border: "1px solid #3b82f6",
                    borderRadius: "8px",
                    backgroundColor: "#e0f2fe"
                }}>
                    <p>{mensajeFinal}</p>
                </div>
            </div>
        )
    }

    // Paso de pregunta actual
    return (
        <div>
            <h3>{pasos[step-1]}</h3>
            <input value={currentAnswer} onChange={e => setCurrentAnswer(e.target.value)} />
            <button onClick={nextStep}>Siguiente</button>
        </div>
    )
}

ReactDOM.render(<SimuladorEntrevista />, document.getElementById('root'));
