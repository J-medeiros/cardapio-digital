# Cardápio (Projeto de Web)

Resumo
- Aplicação React + Tailwind para exibir cardápio, carrinho e fluxo simples de pedidos.
- Autenticação local simulada (localStorage + cookie `authUser`). Login é opcional — apenas protege a rota da área administrativa e permite finalizar pedidos.

Requisitos
- Node.js (>= 14) e npm
- VS Code (opcional)

Instalação (Windows)
1. Abrir terminal na pasta do projeto:
   cd "c:\Users\jv624\Desktop\Projetos\Facu\Periodo 25-02\DESENVOLVIMENTO DE SOFTWARE PARA WEB - GABRIEL\N3\cardapio"
2. Instalar dependências:
   npm install
3. Rodar em desenvolvimento:
   npm start
   ou (se for Vite)
   npm run dev

Rotas principais
- /               — Home
- /cardapio        — Lista de produtos
- /cardapio/:id    — Detalhe do produto
- /carrinho        — Carrinho (só finaliza se usuário estiver logado)
- /pedido          — Lista de pedidos do usuário (requer login para ver seus pedidos)
- /pedido/:id      — Status / detalhe do pedido
- /login           — Login (também acesso a cadastro e esqueceu senha)
- /register        — Cadastro
- /forgot          — Redefinir senha
- /area-admin      — Protegida por ProtectedRoute (requer cookie `authUser`)

Arquivos importantes
- src/pages/Login.jsx, Register.jsx, ForgotPassword.jsx — fluxos de autenticação
- src/pages/Carrinho.jsx — lógica do carrinho e finalização do pedido
- src/pages/OrderStatus.jsx — lista e detalhe de pedidos do usuário
- src/pages/Cardapio.jsx — adicionar produtos ao carrinho (salva em localStorage)
- src/data/usuarios.js — usuários iniciais (ex.: cliente@demo.com / 123456)
- src/utils/cookies.js — helpers setCookie/getCookie/deleteCookie
- src/routes/ProtectedRoute.jsx — protege rotas lendo cookie `authUser`
- src/components/Navbar.jsx — mostra link /pedido e badge do carrinho

Persistência e chaves localStorage / cookie
- localStorage "usuarios"  — usuários cadastrados adicionais
- localStorage "authUser"  — dados do usuário autenticado (simples)
- cookie "authUser"        — usado por ProtectedRoute
- localStorage "carrinho"  — itens do carrinho
- localStorage "orders"    — pedidos criados (cada pedido tem userId, itens, status)

Usuários de teste
- cliente@demo.com / 123456
- admin@demo.com / admin123

Fluxo de compra (teste)
1. Em /cardapio, clique "Adicionar" — item é salvo em localStorage "carrinho".
2. Vá para /carrinho — ajuste quantidades e clique "Finalizar Pedido".
3. Se não estiver logado, o app solicita login e redireciona de volta ao carrinho.
4. Ao finalizar, um pedido é criado em "orders" e você é redirecionado para /pedido/:id.
5. Em /pedido (sem id) o usuário logado vê a lista dos seus pedidos.

Observações
- "Entrar com Google" é apenas simulado e cria um usuário fictício local.
- Autenticação aqui é local e para fins de demonstração — não use em produção.
- Para integrar OAuth real ou backend, substitua a lógica de cookies/localStorage por chamadas ao servidor.
- Estilos usam Tailwind; ajuste classes conforme sua necessidade.

Licença
- MIT (ou remover/alterar conforme necessário)

Quer que eu crie/apply esse README.md diretamente no seu workspace?// filepath: c:\Users\jv624\Desktop\Projetos\Facu\Periodo 25-02\DESENVOLVIMENTO DE SOFTWARE PARA WEB - GABRIEL\N3\cardapio\README.md
# Cardápio (Projeto de Web)

Resumo
- Aplicação React + Tailwind para exibir cardápio, carrinho e fluxo simples de pedidos.
- Autenticação local simulada (localStorage + cookie `authUser`). Login é opcional — apenas protege a rota da área administrativa e permite finalizar pedidos.

Requisitos
- Node.js (>= 14) e npm
- VS Code (opcional)

Instalação (Windows)
1. Abrir terminal na pasta do projeto:
   cd "c:\Users\jv624\Desktop\Projetos\Facu\Periodo 25-02\DESENVOLVIMENTO DE SOFTWARE PARA WEB - GABRIEL\N3\cardapio"
2. Instalar dependências:
   npm install
3. Rodar em desenvolvimento:
   npm start
   ou (se for Vite)
   npm run dev

Rotas principais
- /               — Home
- /cardapio        — Lista de produtos
- /cardapio/:id    — Detalhe do produto
- /carrinho        — Carrinho (só finaliza se usuário estiver logado)
- /pedido          — Lista de pedidos do usuário (requer login para ver seus pedidos)
- /pedido/:id      — Status / detalhe do pedido
- /login           — Login (também acesso a cadastro e esqueceu senha)
- /register        — Cadastro
- /forgot          — Redefinir senha
- /area-admin      — Protegida por ProtectedRoute (requer cookie `authUser`)

Arquivos importantes
- src/pages/Login.jsx, Register.jsx, ForgotPassword.jsx — fluxos de autenticação
- src/pages/Carrinho.jsx — lógica do carrinho e finalização do pedido
- src/pages/OrderStatus.jsx — lista e detalhe de pedidos do usuário
- src/pages/Cardapio.jsx — adicionar produtos ao carrinho (salva em localStorage)
- src/data/usuarios.js — usuários iniciais (ex.: cliente@demo.com / 123456)
- src/utils/cookies.js — helpers setCookie/getCookie/deleteCookie
- src/routes/ProtectedRoute.jsx — protege rotas lendo cookie `authUser`
- src/components/Navbar.jsx — mostra link /pedido e badge do carrinho

Persistência e chaves localStorage / cookie
- localStorage "usuarios"  — usuários cadastrados adicionais
- localStorage "authUser"  — dados do usuário autenticado (simples)
- cookie "authUser"        — usado por ProtectedRoute
- localStorage "carrinho"  — itens do carrinho
- localStorage "orders"    — pedidos criados (cada pedido tem userId, itens, status)

Usuários de teste
- cliente@demo.com / 123456
- admin@demo.com / admin123

Fluxo de compra (teste)
1. Em /cardapio, clique "Adicionar" — item é salvo em localStorage "carrinho".
2. Vá para /carrinho — ajuste quantidades e clique "Finalizar Pedido".
3. Se não estiver logado, o app solicita login e redireciona de volta ao carrinho.
4. Ao finalizar, um pedido é criado em "orders" e você é redirecionado para /pedido/:id.
5. Em /pedido (sem id) o usuário logado vê a lista dos seus pedidos.

Observações
- "Entrar com Google" é apenas simulado e cria um usuário fictício local.
- Autenticação aqui é local e para fins de demonstração — não use em produção.
- Para integrar OAuth real ou backend, substitua a lógica de cookies/localStorage por chamadas ao servidor.
- Estilos usam Tailwind; ajuste classes conforme sua necessidade.

Licença
- MIT (ou remover/alterar conforme necessário)

Quer que eu crie/apply esse README.md diretamente no seu workspace?