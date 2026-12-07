/* =====================================================
   W3M2ENGENHARIAS
   ESTILIZAÇÃO PRINCIPAL
===================================================== */


/* =====================================================
   CONFIGURAÇÕES GERAIS
===================================================== */

:root {

    --azul-principal: #123b70;

    --azul-secundario: #1d5b9e;

    --azul-claro: #eaf2fb;

    --amarelo: #ffc107;

    --cinza-fundo: #f4f6f9;

    --cinza-texto: #6c757d;

    --branco: #ffffff;

}


* {

    box-sizing: border-box;

}


body {

    margin: 0;

    font-family: Arial, Helvetica, sans-serif;

    background: var(--cinza-fundo);

    color: #263445;

    min-height: 100vh;

}


/* =====================================================
   MENU PRINCIPAL
===================================================== */

.navbar {

    background: var(--azul-principal);

}


.navbar-brand {

    font-size: 1.25rem;

    letter-spacing: .3px;

}


.navbar .nav-link {

    color: rgba(255,255,255,.85);

    font-weight: 500;

    padding: 10px 13px;

    transition: .2s;

}


.navbar .nav-link:hover {

    color: var(--amarelo);

}


.navbar .nav-link.active {

    color: var(--amarelo);

}


/* =====================================================
   CONTEÚDO PRINCIPAL
===================================================== */

main {

    min-height: calc(100vh - 130px);

}


#app {

    width: 100%;

}


/* =====================================================
   PAINEL DE APRESENTAÇÃO
===================================================== */

.hero {

    background: linear-gradient(
        120deg,
        var(--azul-principal),
        var(--azul-secundario)
    );

    color: var(--branco);

    padding: 35px;

    border-radius: 12px;

    box-shadow: 0 5px 18px rgba(18,59,112,.15);

}


.hero h1 {

    font-size: clamp(1.6rem, 4vw, 2.4rem);

}


.hero p {

    color: rgba(255,255,255,.9);

    line-height: 1.7;

}


.hero-icon {

    font-size: 100px;

    color: rgba(255,255,255,.85);

}


/* =====================================================
   CARDS DE INDICADORES
===================================================== */

.indicador-card {

    border: none;

    border-radius: 10px;

    background: var(--branco);

    box-shadow: 0 3px 12px rgba(0,0,0,.06);

    transition: transform .2s, box-shadow .2s;

}


.indicador-card:hover {

    transform: translateY(-4px);

    box-shadow: 0 7px 18px rgba(0,0,0,.10);

}


.indicador-card .card-body {

    padding: 20px;

}


.indicador-icon {

    font-size: 30px;

    color: var(--azul-secundario);

    margin-bottom: 12px;

    display: block;

}


.indicador-card h3 {

    font-size: 1.8rem;

    font-weight: bold;

    color: var(--azul-principal);

    margin-bottom: 0;

}


/* =====================================================
   CARDS DOS MÓDULOS
===================================================== */

.modulo-card {

    border: none;

    border-radius: 10px;

    background: var(--branco);

    box-shadow: 0 3px 12px rgba(0,0,0,.06);

    transition: transform .2s, box-shadow .2s;

}


.modulo-card:hover {

    transform: translateY(-5px);

    box-shadow: 0 8px 20px rgba(0,0,0,.12);

}


.modulo-card .card-body {

    padding: 24px;

}


.modulo-icon {

    font-size: 35px;

    color: var(--azul-secundario);

}


.modulo-card h5 {

    color: var(--azul-principal);

}


.modulo-card p {

    min-height: 45px;

}


/* =====================================================
   CARDS E FORMULÁRIOS
===================================================== */

.card {

    border-radius: 10px;

}


.card-header {

    padding: 16px 20px;

    border-bottom: 1px solid #edf0f3;

}


.card-body {

    padding: 20px;

}


.form-label {

    font-weight: 600;

    color: #34445a;

}


.form-control,
.form-select {

    border-radius: 7px;

    padding: 10px 12px;

}


.form-control:focus,
.form-select:focus {

    border-color: var(--azul-secundario);

    box-shadow: 0 0 0 .2rem rgba(29,91,158,.15);

}


textarea.form-control {

    resize: vertical;

}


/* =====================================================
   BOTÕES
===================================================== */

.btn {

    border-radius: 7px;

    font-weight: 500;

    transition: .2s;

}


.btn-primary {

    background: var(--azul-principal);

    border-color: var(--azul-principal);

}


.btn-primary:hover {

    background: var(--azul-secundario);

    border-color: var(--azul-secundario);

}


/* =====================================================
   TABELAS
===================================================== */

.table {

    vertical-align: middle;

}


.table thead th {

    background: var(--azul-claro);

    color: var(--azul-principal);

    font-weight: 700;

    white-space: nowrap;

    padding: 13px;

}


.table tbody td {

    padding: 13px;

}


.table tbody tr:hover {

    background: #f6f9fd;

}


/* =====================================================
   BADGES
===================================================== */

.badge {

    font-weight: 600;

    padding: 7px 10px;

    border-radius: 6px;

}


/* =====================================================
   MENSAGENS
===================================================== */

.alert {

    border-radius: 8px;

}


/* =====================================================
   RODAPÉ
===================================================== */

footer {

    background: var(--branco);

    border-top: 1px solid #e5e9ef;

    color: var(--cinza-texto);

}


/* =====================================================
   IMPRESSÃO DE RELATÓRIOS
===================================================== */

@media print {

    nav,
    footer,
    #btnFiltrar,
    #btnLimpar,
    #btnImprimir,
    .navbar,
    button {

        display: none !important;

    }

    body {

        background: white;

    }

    main {

        padding: 0 !important;

    }

    .card {

        border: 1px solid #ddd !important;

        box-shadow: none !important;

    }

}


/* =====================================================
   RESPONSIVIDADE
===================================================== */

@media (max-width: 768px) {

    .hero {

        padding: 22px;

    }

    .hero h1 {

        font-size: 1.7rem;

    }

    .card-body {

        padding: 15px;

    }

    .indicador-card h3 {

        font-size: 1.5rem;

    }

    .table {

        font-size: .85rem;

    }

    .navbar-brand {

        font-size: 1.05rem;

    }

}


@media (max-width: 480px) {

    .hero .btn {

        display: block;

        width: 100%;

        margin: 8px 0 !important;

    }

}
