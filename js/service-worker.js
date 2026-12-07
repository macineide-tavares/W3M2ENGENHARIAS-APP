/* =====================================================
   W3M2ENGENHARIAS
   SERVICE WORKER - PWA
===================================================== */

const CACHE_NAME = 'w3m2engenharias-v1';


// =====================================================
// ARQUIVOS ESSENCIAIS
// =====================================================

const ARQUIVOS_CACHE = [
    '/',
    '/index.html',
    '/manifest.webmanifest',
    '/css/style.css'
];


// =====================================================
// INSTALAÇÃO
// =====================================================

self.addEventListener('install', event => {

    event.waitUntil(

        caches.open(CACHE_NAME)

            .then(cache => cache.addAll(ARQUIVOS_CACHE))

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

    // Somente requisições GET

    if (requisicao.method !== 'GET') return;

    const url = new URL(requisicao.url);

    // Não armazenar APIs ou serviços externos

    if (url.origin !== self.location.origin) return;

    // Navegação: servidor primeiro, cache como alternativa

    if (requisicao.mode === 'navigate') {

        event.respondWith(

            fetch(requisicao)

                .then(resposta => {

                    if (resposta.ok) {

                        const copia = resposta.clone();

                        caches.open(CACHE_NAME)
                            .then(cache => cache.put('/', copia));

                    }

                    return resposta;

                })

                .catch(async () => {

                    return await caches.match('/')
                        || new Response(
                            'Aplicativo indisponível offline.',
                            {
                                headers: {
                                    'Content-Type': 'text/plain; charset=utf-8'
                                }
                            }
                        );

                })

        );

        return;

    }


    // Demais arquivos: cache primeiro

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
