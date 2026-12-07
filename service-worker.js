const CACHE_NAME = 'w3m2engenharias-v2';

const ARQUIVOS_CACHE = [
    '/',
    '/index.html',
    '/manifest.webmanifest'
];

// Instalação
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(async cache => {
                for (const arquivo of ARQUIVOS_CACHE) {
                    try {
                        await cache.add(arquivo);
                    } catch (erro) {
                        console.warn('Não foi possível armazenar:', arquivo);
                    }
                }
            })
            .then(() => self.skipWaiting())
    );
});

// Ativação
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(nomes => Promise.all(
                nomes
                    .filter(nome => nome.startsWith('w3m2engenharias-') &&
                                    nome !== CACHE_NAME)
                    .map(nome => caches.delete(nome))
            ))
            .then(() => self.clients.claim())
    );
});

// Interceptação das requisições
self.addEventListener('fetch', event => {
    const requisicao = event.request;

    if (requisicao.method !== 'GET') return;

    const url = new URL(requisicao.url);

    // Não interceptar API ou serviços externos
    if (url.origin !== self.location.origin) return;

    // Não armazenar módulos de desenvolvimento do Vite
    if (
        url.pathname.startsWith('/@vite/') ||
        url.pathname.startsWith('/src/') ||
        url.pathname.startsWith('/node_modules/')
    ) return;

    // Navegação: priorizar a versão atual do servidor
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
                .catch(() => caches.match('/') )
        );
        return;
    }

    // Outros arquivos: cache primeiro
    event.respondWith(
        caches.match(requisicao).then(respostaCache => {
            return respostaCache || fetch(requisicao).then(resposta => {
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
