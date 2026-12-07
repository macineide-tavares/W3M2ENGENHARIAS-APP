/* =====================================================
   W3M2ENGENHARIAS
   SERVICE WORKER - PWA
   COMPATÍVEL COM GITHUB PAGES
===================================================== */

const CACHE_NAME = 'w3m2engenharias-v2';

// Identifica automaticamente a pasta do projeto
const BASE_URL = new URL('./', self.location.href);

// Arquivos essenciais
const ARQUIVOS_CACHE = [
    './',
    './index.html',
    './manifest.json',
    './css/style.css',
    './js/app.js',
    './js/router.js'
];

// =====================================================
// INSTALAÇÃO
// =====================================================

self.addEventListener('install', event => {

    event.waitUntil(

        caches.open(CACHE_NAME)

            .then(async cache => {

                const resultados = await Promise.allSettled(
                    ARQUIVOS_CACHE.map(arquivo => {
                        const url = new URL(arquivo, BASE_URL);
                        return cache.add(url);
                    })
                );

                resultados.forEach((resultado, indice) => {

                    if (resultado.status === 'rejected') {
                        console.warn(
                            'Não foi possível armazenar:',
                            ARQUIVOS_CACHE[indice]
                        );
                    }

                });

            })

            .then(() => self.skipWaiting())

    );

});

// =====================================================
// ATIVAÇÃO
// =====================================================

self.addEventListener('activate', event => {

    event.waitUntil(

        caches.keys()

            .then(nomes => {

                return Promise.all(

                    nomes

                        .filter(nome =>
                            nome.startsWith('w3m2engenharias-') &&
                            nome !== CACHE_NAME
                        )

                        .map(nome => caches.delete(nome))

                );

            })

            .then(() => self.clients.claim())

    );

});

// =====================================================
// INTERCEPTAR REQUISIÇÕES
// =====================================================

self.addEventListener('fetch', event => {

    const requisicao = event.request;

    if (requisicao.method !== 'GET') return;

    const url = new URL(requisicao.url);

    // Não interceptar bibliotecas e serviços externos
    if (url.origin !== self.location.origin) return;

    // Não interceptar caminhos fora da pasta do projeto
    if (!url.pathname.startsWith(BASE_URL.pathname)) return;

    // Navegação: rede primeiro, cache como alternativa
    if (requisicao.mode === 'navigate') {

        event.respondWith(

            fetch(requisicao)

                .then(resposta => resposta)

                .catch(async () => {

                    const cache = await caches.open(CACHE_NAME);

                    return await cache.match(
                        new URL('./index.html', BASE_URL)
                    ) || new Response(
                        'W3M2Engenharias indisponível offline.',
                        {
                            status: 503,
                            headers: {
                                'Content-Type': 'text/plain; charset=utf-8'
                            }
                        }
                    );

                })

        );

        return;

    }

    // Arquivos estáticos: cache primeiro
    event.respondWith(

        caches.match(requisicao)

            .then(respostaCache => {

                if (respostaCache) {
                    return respostaCache;
                }

                return fetch(requisicao).then(resposta => {

                    if (resposta.ok) {

                        const copia = resposta.clone();

                        caches.open(CACHE_NAME)
                            .then(cache => cache.put(requisicao, copia));

                    }

                    return resposta;

                });

            })

    );

});
