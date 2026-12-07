
/* =====================================================
   W3M2ENGENHARIAS
   APLICAÇÃO PRINCIPAL
   SPA + PWA + BOOTSTRAP
===================================================== */

import { carregarRota } from './router.js';

// =====================================================
// INICIALIZAÇÃO
// =====================================================

async function iniciarAplicacao() {

    console.log('W3M2Engenharias iniciado!');

    try {

        await carregarRota();

        console.log('Aplicação carregada com sucesso!');

    } catch (erro) {

        console.error('Erro ao iniciar aplicação:', erro);

        const app = document.getElementById('app');

        if (app) {

            app.innerHTML = `
                <div class="alert alert-danger">

                    <h4>
                        <i class="bi bi-exclamation-triangle"></i>
                        Erro ao carregar o sistema
                    </h4>

                    <p>
                        Não foi possível carregar o módulo solicitado.
                    </p>

                    <button
                        class="btn btn-primary"
                        onclick="location.reload()">
                        Tentar novamente
                    </button>

                </div>
            `;

        }

    }

}

// =====================================================
// REGISTRAR SERVICE WORKER
// =====================================================

async function registrarServiceWorker() {

    if (!('serviceWorker' in navigator)) {

        console.warn('Service Worker não suportado.');

        return;

    }

    try {

        const caminhoSW = new URL(
            '../service-worker.js',
            import.meta.url
        );

        const caminhoBase = new URL(
            '../',
            import.meta.url
        );

        const registro = await navigator.serviceWorker.register(
            caminhoSW,
            {
                scope: caminhoBase.pathname
            }
        );

        console.log(
            'Service Worker registrado:',
            registro.scope
        );

    } catch (erro) {

        console.error(
            'Erro ao registrar Service Worker:',
            erro
        );

    }

}

// =====================================================
// INICIALIZAÇÃO DO SISTEMA
// =====================================================

document.addEventListener('DOMContentLoaded', async () => {

    await iniciarAplicacao();

    await registrarServiceWorker();

});
