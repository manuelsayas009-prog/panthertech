<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PantherTech</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Exo+2:wght@300;400;500&display=swap" rel="stylesheet">
</head>
<body>

    <!-- NAVBAR -->
    <nav class="navbar" id="navbar">
        <div class="nav-container">
            <a href="#inicio" class="nav-logo">
                <img src="logotipo.png" alt="PantherTech" class="logo-img">
            </a>
            <ul class="nav-links" id="navLinks">
                <li><a href="#inicio" class="nav-link">Inicio</a></li>
                <li><a href="#productos" class="nav-link">Productos</a></li>
                <li><a href="#contacto" class="nav-link">Contacto</a></li>
            </ul>
            <button class="hamburger" id="hamburger" aria-label="Menú">
                <span></span><span></span><span></span>
            </button>
        </div>
    </nav>

    <!-- HERO -->
    <section class="hero" id="inicio">
        <div class="hero-bg"></div>
        <div class="hero-content">
            <p class="hero-tag">Tecnología de alto rendimiento</p>
            <h1 class="hero-title">El poder de la<br><span class="hero-accent">tecnología</span><br>en tus manos</h1>
            <p class="hero-subtitle">Computadoras, componentes y periféricos de última generación. Calidad y rendimiento para profesionales y gamers.</p>
            <div class="hero-buttons">
                <a href="#productos" class="btn-primary">Ver Productos</a>
                <a href="#contacto" class="btn-secondary">Contáctanos</a>
            </div>
        </div>
        <div class="hero-visual">
            <div class="hex-grid">
                <div class="hex h1"><span>CPU</span></div>
                <div class="hex h2"><span>GPU</span></div>
                <div class="hex h3"><span>RAM</span></div>
                <div class="hex h4"><span>SSD</span></div>
                <div class="hex h5"><span>PC</span></div>
            </div>
        </div>
    </section>

    <!-- STATS -->
    <section class="stats">
        <div class="stats-container">
            <div class="stat-item">
                <span class="stat-number" data-target="500">0</span><span class="stat-plus">+</span>
                <p class="stat-label">Productos</p>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
                <span class="stat-number" data-target="1200">0</span><span class="stat-plus">+</span>
                <p class="stat-label">Clientes satisfechos</p>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
                <span class="stat-number" data-target="5">0</span><span class="stat-plus">+</span>
                <p class="stat-label">Años de experiencia</p>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
                <span class="stat-number" data-target="24">0</span><span class="stat-slash">/7</span>
                <p class="stat-label">Soporte técnico</p>
            </div>
        </div>
    </section>

    <!-- PRODUCTOS -->
    <section class="productos" id="productos">
        <div class="section-header">
            <p class="section-tag">Nuestro catálogo</p>
            <h2 class="section-title">Productos <span class="accent">Destacados</span></h2>
            <p class="section-subtitle">Encuentra todo lo que necesitas para potenciar tu equipo</p>
        </div>

        <div class="filter-bar">
            <button class="filter-btn active" data-filter="all">Todos</button>
            <button class="filter-btn" data-filter="computadoras">Computadoras</button>
            <button class="filter-btn" data-filter="componentes">Componentes</button>
            <button class="filter-btn" data-filter="perifericos">Periféricos</button>
        </div>

        <div class="productos-grid" id="productosGrid">

            <div class="producto-card" data-category="computadoras">
                <div class="card-badge">Más vendido</div>
                <div class="card-icon">&#128187;</div>
                <h3 class="card-title">PC Gamer Panther X1</h3>
                <p class="card-desc">Intel Core i7, RTX 4060, 16GB RAM, 512GB SSD. Rendimiento brutal para gaming AAA.</p>
                <div class="card-specs">
                    <span>i7-13700K</span>
                    <span>RTX 4060</span>
                    <span>16GB</span>
                </div>
                <div class="card-footer">
                    <span class="card-price">S/ 3,499</span>
                    <button class="card-btn">Ver más</button>
                </div>
            </div>

            <div class="producto-card" data-category="computadoras">
                <div class="card-icon">&#128187;</div>
                <h3 class="card-title">Laptop UltraThin Pro</h3>
                <p class="card-desc">Diseño delgado y potente. Ryzen 7, 16GB RAM, pantalla IPS Full HD. Ideal para trabajo y estudio.</p>
                <div class="card-specs">
                    <span>Ryzen 7</span>
                    <span>16GB RAM</span>
                    <span>FHD</span>
                </div>
                <div class="card-footer">
                    <span class="card-price">S/ 2,899</span>
                    <button class="card-btn">Ver más</button>
                </div>
            </div>

            <div class="producto-card" data-category="componentes">
                <div class="card-badge new">Nuevo</div>
                <div class="card-icon">&#9881;</div>
                <h3 class="card-title">RTX 4070 Super</h3>
                <p class="card-desc">Tarjeta gráfica NVIDIA de última generación. Ray tracing, DLSS 3.0 y 12GB GDDR6X.</p>
                <div class="card-specs">
                    <span>12GB GDDR6X</span>
                    <span>DLSS 3.0</span>
                    <span>4K</span>
                </div>
                <div class="card-footer">
                    <span class="card-price">S/ 2,199</span>
                    <button class="card-btn">Ver más</button>
                </div>
            </div>

            <div class="producto-card" data-category="componentes">
                <div class="card-icon">&#9881;</div>
                <h3 class="card-title">RAM DDR5 32GB Kit</h3>
                <p class="card-desc">Memoria de alto rendimiento 6000MHz. Compatible con Intel 12ª, 13ª gen y AMD Ryzen 7000.</p>
                <div class="card-specs">
                    <span>DDR5</span>
                    <span>6000MHz</span>
                    <span>RGB</span>
                </div>
                <div class="card-footer">
                    <span class="card-price">S/ 549</span>
                    <button class="card-btn">Ver más</button>
                </div>
            </div>

            <div class="producto-card" data-category="perifericos">
                <div class="card-icon">&#128377;</div>
                <h3 class="card-title">Monitor Curvo 27" 165Hz</h3>
                <p class="card-desc">Panel VA curvo 1500R, 2K QHD, 165Hz y 1ms. Colores vibrantes para gaming y diseño.</p>
                <div class="card-specs">
                    <span>2K QHD</span>
                    <span>165Hz</span>
                    <span>1ms</span>
                </div>
                <div class="card-footer">
                    <span class="card-price">S/ 1,099</span>
                    <button class="card-btn">Ver más</button>
                </div>
            </div>

            <div class="producto-card" data-category="perifericos">
                <div class="card-icon">&#9000;</div>
                <h3 class="card-title">Teclado Mecánico RGB</h3>
                <p class="card-desc">Switches ópticos de alta velocidad, retroiluminación RGB personalizable. Full size 104 teclas.</p>
                <div class="card-specs">
                    <span>Óptico</span>
                    <span>RGB</span>
                    <span>104 teclas</span>
                </div>
                <div class="card-footer">
                    <span class="card-price">S/ 349</span>
                    <button class="card-btn">Ver más</button>
                </div>
            </div>

        </div>
    </section>

    <!-- CONTACTO -->
    <section class="contacto" id="contacto">
        <div class="contacto-container">
            <div class="contacto-info">
                <p class="section-tag">Estamos aquí para ti</p>
                <h2 class="section-title">¿Tienes alguna<br><span class="accent">pregunta?</span></h2>
                <p class="contacto-desc">Nuestro equipo de expertos está listo para asesorarte en la compra perfecta para tus necesidades.</p>
                <div class="info-items">
                    <div class="info-item">
                        <span class="info-icon">&#128222;</span>
                        <div>
                            <p class="info-label">Teléfono</p>
                            <p class="info-value">+51 999 888 777</p>
                        </div>
                    </div>
                    <div class="info-item">
                        <span class="info-icon">&#9993;</span>
                        <div>
                            <p class="info-label">Email</p>
                            <p class="info-value">info@panthertech.pe</p>
                        </div>
                    </div>
                    <div class="info-item">
                        <span class="info-icon">&#128205;</span>
                        <div>
                            <p class="info-label">Dirección</p>
                            <p class="info-value">Lima, Perú</p>
                        </div>
                    </div>
                </div>
            </div>

            <form class="contacto-form" id="contactoForm">
                <div class="form-group">
                    <label for="nombre">Nombre completo</label>
                    <input type="text" id="nombre" placeholder="Tu nombre" required>
                </div>
                <div class="form-group">
                    <label for="email">Correo electrónico</label>
                    <input type="email" id="email" placeholder="tu@correo.com" required>
                </div>
                <div class="form-group">
                    <label for="asunto">Asunto</label>
                    <select id="asunto">
                        <option value="">Selecciona un tema</option>
                        <option value="ventas">Consulta de ventas</option>
                        <option value="soporte">Soporte técnico</option>
                        <option value="garantia">Garantía / Devolución</option>
                        <option value="otro">Otro</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="mensaje">Mensaje</label>
                    <textarea id="mensaje" rows="4" placeholder="Escribe tu mensaje aquí..." required></textarea>
                </div>
                <button type="submit" class="btn-primary full-width">Enviar mensaje &#10148;</button>
                <p class="form-success" id="formSuccess">&#10004; ¡Mensaje enviado! Te contactaremos pronto.</p>
            </form>
        </div>
    </section>

    <!-- FOOTER -->
    <footer class="footer">
        <div class="footer-container">
            <div class="footer-logo">
                <img src="logotipo.png" alt="PantherTech" class="logo-img">
            </div>
            <p class="footer-desc">Tecnología de alto rendimiento para profesionales, gamers y empresas en el Perú.</p>
            <div class="footer-links">
                <a href="#inicio">Inicio</a>
                <a href="#productos">Productos</a>
                <a href="#contacto">Contacto</a>
            </div>
            <p class="footer-copy">&copy; 2025 PantherTech. Todos los derechos reservados.</p>
        </div>
    </footer>

    <script src="index.js"></script>
</body>
</html>