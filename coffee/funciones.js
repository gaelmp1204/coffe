document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. DESPLAZAMIENTO SUAVE EN EL MENÚ
    // ==========================================
    const enlacesNav = document.querySelectorAll("nav a");
    
    enlacesNav.forEach(enlace => {
        enlace.addEventListener("click", (e) => {
            e.preventDefault();
            const destinoId = enlace.getAttribute("href");
            const seccionDestino = document.querySelector(destinoId);
            
            if (seccionDestino) {
                seccionDestino.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // ==========================================
    // 2. ESTADO DE HORARIO EN TIEMPO REAL
    // ==========================================
    const seccionContacto = document.querySelector("#contacto");
    const horaActual = new Date().getHours();
    // Horario de 8:00 AM (8) a 9:00 PM (21)
    const estaAbierto = horaActual >= 8 && horaActual < 21;

    const badgeEstado = document.createElement("p");
    badgeEstado.style.fontWeight = "bold";
    badgeEstado.style.padding = "8px 15px";
    badgeEstado.style.borderRadius = "20px";
    badgeEstado.style.display = "inline-block";
    badgeEstado.style.marginTop = "10px";

    if (estaAbierto) {
        badgeEstado.textContent = "● Abierto ahora — ¡Te esperamos!";
        badgeEstado.style.backgroundColor = "#d4edda";
        badgeEstado.style.color = "#155724";
    } else {
        badgeEstado.textContent = "● Cerrado ahora (Abrimos a las 8:00 AM)";
        badgeEstado.style.backgroundColor = "#f8d7da";
        badgeEstado.style.color = "#721c24";
    }
    seccionContacto.appendChild(badgeEstado);

    // ==========================================
    // 3. SIMULADOR DE PEDIDO AL TOCAR TARJETAS
    // ==========================================
    const tarjetas = document.querySelectorAll(".tarjeta");
    let totalCuenta = 0;
    let cantidadProductos = 0;

    // Creamos una barra flotante inferior acorde a tus colores (#442c20)
    const barraPedido = document.createElement("div");
    barraPedido.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #442c20;
        color: white;
        padding: 12px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        display: none;
        align-items: center;
        gap: 15px;
        z-index: 1000;
        font-size: 14px;
    `;
    document.body.appendChild(barraPedido);

    const actualizarBarra = () => {
        if (cantidadProductos === 0) {
            barraPedido.style.display = "none";
            return;
        }
        barraPedido.style.display = "flex";
        barraPedido.innerHTML = `
            <span>🛒 <strong>${cantidadProductos}</strong> café(s) | Total: <strong>$${totalCuenta} MXN</strong></span>
            <button id="btn-limpiar" style="background: orange; border: none; color: #442c20; font-weight: bold; padding: 5px 10px; border-radius: 5px; cursor: pointer;">Vaciar</button>
        `;

        document.querySelector("#btn-limpiar").addEventListener("click", () => {
            totalCuenta = 0;
            cantidadProductos = 0;
            actualizarBarra();
        });
    };

    tarjetas.forEach(tarjeta => {
        // Indicamos visualmente que se puede hacer clic
        tarjeta.style.cursor = "pointer";
        tarjeta.title = "Haz clic para agregar a tu pedido";

        // Agregamos una pequeña etiqueta de ayuda dentro de cada tarjeta
        const pista = document.createElement("small");
        pista.textContent = "+ Agregar al pedido";
        pista.style.color = "#8c5a3c";
        pista.style.fontWeight = "bold";
        tarjeta.appendChild(pista);

        tarjeta.addEventListener("click", () => {
            const nombre = tarjeta.querySelector("h3").textContent;
            const precioTexto = tarjeta.querySelector("p").textContent; // Ej: "$45 MXN"
            // Extraemos solo el número del precio
            const precio = parseFloat(precioTexto.replace(/[^0-9.]/g, ""));

            totalCuenta += precio;
            cantidadProductos++;
            actualizarBarra();

            // Efecto visual rápido al hacer clic
            tarjeta.style.backgroundColor = "#fff3e0";
            setTimeout(() => {
                tarjeta.style.backgroundColor = "white";
            }, 200);
        });
    });

    // ==========================================
    // 4. ANIMACIÓN SUAVE AL HACER SCROLL
    // ==========================================
    const secciones = document.querySelectorAll("section");
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.style.opacity = "1";
                entrada.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.15 });

    secciones.forEach(sec => {
        sec.style.opacity = "0";
        sec.style.transform = "translateY(20px)";
        sec.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        observador.observe(sec);
    });
});