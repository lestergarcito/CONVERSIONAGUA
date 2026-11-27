// ==========================================
// 1. OBTENER LOS ELEMENTOS DE LA PAGINA
// ==========================================

const form = document.getElementById("temperatureForm");
const celsiusInput = document.getElementById("celsius");
const fahrenheitOutput = document.getElementById("fahrenheit");
const stateOutput = document.getElementById("waterState");
const explanationOutput = document.getElementById("explanation");
const inputError = document.getElementById("inputError");
const clearButton = document.getElementById("clearButton");

const graphMarker = document.getElementById("graphMarker");
const graphMarkerLine = document.getElementById("graphMarkerLine");


// ==========================================
// 2. CLASIFICAR EL ESTADO DEL AGUA
// ==========================================

function getWaterState(celsius) {
    if (celsius > 100) {
        return {
            state: "Gaseoso",
            explanation: "El agua está en forma de vapor porque supera los 100 °C."
        };
    }

    if (celsius === 100) {
        return {
            state: "Condensación: gas y líquido",
            explanation: "A 100 °C ocurre el cambio entre gas y líquido, según la gráfica."
        };
    }

    if (celsius > 0) {
        return {
            state: "Líquido",
            explanation: "El agua permanece líquida porque está entre 0 °C y 100 °C."
        };
    }

    if (celsius === 0) {
        return {
            state: "Solidificación: líquido y sólido",
            explanation: "A 0 °C ocurre el cambio entre líquido y sólido, según la gráfica."
        };
    }

    return {
        state: "Sólido",
        explanation: "El agua está en estado sólido (hielo) porque está por debajo de 0 °C."
    };
}


// ==========================================
// 3. UBICAR LA TEMPERATURA EN LA GRAFICA
// ==========================================

function moveGraphMarker(celsius) {
    let x;
    let y;

    if (celsius > 100) {
        const value = Math.min(celsius, 120);
        x = 180 - ((value - 100) * 4.25);
        y = 125 - ((value - 100) * 2.5);
    } else if (celsius === 100) {
        x = 255;
        y = 125;
    } else if (celsius > 0) {
        x = 455 - (celsius * 1.25);
        y = 260 - (celsius * 1.35);
    } else if (celsius === 0) {
        x = 522;
        y = 260;
    } else {
        const value = Math.max(celsius, -20);
        x = 590 + (Math.abs(value) * 3.75);
        y = 260 + (Math.abs(value) * 4.5);
    }

    x = Math.max(95, Math.min(665, x));
    y = Math.max(60, Math.min(345, y));

    graphMarker.setAttribute("cx", x);
    graphMarker.setAttribute("cy", y);

    graphMarkerLine.setAttribute("x1", x);
    graphMarkerLine.setAttribute("x2", x);
    graphMarkerLine.setAttribute("y1", 60);
    graphMarkerLine.setAttribute("y2", y);

    graphMarker.setAttribute("visibility", "visible");
    graphMarkerLine.setAttribute("visibility", "visible");
}


// ==========================================
// 4. CONVERTIR Y MOSTRAR LOS RESULTADOS
// ==========================================

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const rawValue = celsiusInput.value.trim();

    if (rawValue === "") {
        showError("Por favor, escribe una temperatura.");
        return;
    }

    const celsius = Number(rawValue);

    if (!Number.isFinite(celsius)) {
        showError("Ingresa un valor numérico válido.");
        return;
    }

    inputError.textContent = "";
    celsiusInput.removeAttribute("aria-invalid");

    const fahrenheit = (celsius * 9 / 5) + 32;
    fahrenheitOutput.textContent = fahrenheit.toFixed(2) + " °F";

    const result = getWaterState(celsius);
    stateOutput.textContent = result.state;
    explanationOutput.textContent = result.explanation;

    moveGraphMarker(celsius);
});


// ==========================================
// 5. MOSTRAR MENSAJES DE ERROR
// ==========================================

function showError(message) {
    inputError.textContent = message;
    celsiusInput.setAttribute("aria-invalid", "true");
    fahrenheitOutput.textContent = "— °F";
    stateOutput.textContent = "Dato no válido";
    explanationOutput.textContent = "Revisa el valor ingresado.";

    graphMarker.setAttribute("visibility", "hidden");
    graphMarkerLine.setAttribute("visibility", "hidden");

    celsiusInput.focus();
}


// ==========================================
// 6. BOTON PARA LIMPIAR EL FORMULARIO
// ==========================================

clearButton.addEventListener("click", function() {
    form.reset();

    fahrenheitOutput.textContent = "— °F";
    stateOutput.textContent = "Esperando temperatura";
    explanationOutput.textContent = "Ingresa un valor y presiona Convertir.";

    inputError.textContent = "";
    celsiusInput.removeAttribute("aria-invalid");

    graphMarker.setAttribute("visibility", "hidden");
    graphMarkerLine.setAttribute("visibility", "hidden");

    celsiusInput.focus();
});
