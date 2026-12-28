# Embalo

Loja virtual de artigos esportivos, com cara de aplicativo no celular, feita pela [Orvion Web](https://orvionweb.com).

## [Abrir a loja: decristony.github.io/Embalo](https://decristony.github.io/Embalo/)

[![Página inicial da Embalo no computador e no celular](docs/embalo.webp)](https://decristony.github.io/Embalo/)

> A Embalo é uma marca fictícia, criada para demonstração. Nada é vendido.

## Acessos de demonstração

| Área | Link | Usuário | Senha |
|---|---|---|---|
| Loja | [decristony.github.io/Embalo](https://decristony.github.io/Embalo/) | não precisa | não precisa |
| Área do cliente | [decristony.github.io/Embalo/conta](https://decristony.github.io/Embalo/conta/) | `user` | `user` |
| Painel do administrador | [decristony.github.io/Embalo/admin](https://decristony.github.io/Embalo/admin/) | `admin` | `admin` |

Estes acessos só existem na demonstração. Clientes e pedidos são inventados.

## Telas

### No computador

[![Lista de produtos e página do tênis, no computador](docs/computador.webp)](https://decristony.github.io/Embalo/busca/)

### No celular

[![Início, lista, produto e sacola, no celular](docs/celular.webp)](https://decristony.github.io/Embalo/)

### Área do cliente

[![Conta do cliente com a lista de pedidos e, no celular, o detalhe de um pedido](docs/area-do-cliente.webp)](https://decristony.github.io/Embalo/conta/)

Pedidos com situação e rastreio, dados pessoais e endereços. Em [Acompanhar pedido](https://decristony.github.io/Embalo/pedido/), use o número `1038` e o e-mail `cliente@exemplo.com`.

### Painel do administrador

[![Visão geral do painel com vendas e estoque e, no celular, a edição rápida de preços](docs/painel.webp)](https://decristony.github.io/Embalo/admin/)

Vendas, pedidos, produtos, preços rápidos, clientes, relatório em CSV, banners e textos da loja, tudo com a identidade da marca, nos modos claro e escuro.

[![Lista de produtos do painel no modo escuro](docs/painel-escuro.webp)](https://decristony.github.io/Embalo/admin/)

## O que funciona no link

O link é uma versão estática, no GitHub Pages, sem servidor. As mudanças ficam só no navegador de quem visita e não passam do painel para a loja.

| Funciona no link | Só na loja completa |
|---|---|
| Capa com banners, categorias e páginas de produto | Compra: endereço, entrega, pagamento e revisão |
| Tamanhos com estoque, guia de medidas, sacola, favoritos, busca e filtros | Criar conta, recuperar senha e cupom de desconto |
| Conta do cliente: pedidos, dados e endereços | Busca do endereço pelo CEP |
| Painel: ver todas as telas, mudar preços, editar dados e situação do produto, capturar pagamento, baixar o relatório de vendas | Painel: criar e importar produtos, enviar imagens, despachar pedidos e gerenciar usuários |

## O que tem no projeto

- **Loja** (`apps/storefront`): Next.js 16, React 19 e Tailwind CSS 4. O visual da marca está em `src/themes/embalo` e `src/components/boutique`.
- **Painel e API** (`apps/backend`): Medusa 2.23.2, com a marca da loja no painel, edição rápida de preços, importação de produtos e edição de banners e textos.
- **Marca** (`clients/embalo`): cores, textos, logotipo, fontes do painel e créditos das fotos.
- **Demonstração** (`apps/storefront/demo`): dados, fotos, o painel sem servidor (`painel`) e o gerador da versão estática.

O projeto traz também os temas Aurora, Terra e Geada, da mesma base.

## Rodar a loja completa

Precisa de Node.js 22.23.4 ou mais novo, Docker e Git.

```bash
cp .env.example .env
cp apps/backend/.env.template apps/backend/.env     # preencha JWT_SECRET, COOKIE_SECRET e STORE_CLIENT=embalo
npm install
npm run infra:up                                    # Postgres, Valkey e armazenamento de imagens
npm run db:migrate -w apps/backend
STORE_CONFIG=../../clients/embalo/store.config.json npm run setup:store -w apps/backend   # mostra a chave da loja
./infra/scripts/create-admin.sh voce@exemplo.com    # no Windows: create-admin.ps1
npm run backend:dev                                 # painel em http://localhost:9000/app
```

Copie `apps/storefront/.env.template` para `apps/storefront/.env.local`, preencha a chave que o `setup:store` mostrou e rode `npm run dev -w apps/storefront` (loja em http://localhost:8000). O banco começa sem produtos: cadastre ou importe pelo painel. O pagamento que vem ligado é de teste.

## Gerar a demonstração

```bash
npm install
npm run demo -w apps/storefront
```

O resultado sai em `apps/storefront/demo/site`, pronto para qualquer hospedagem de arquivos. O endereço padrão é `/Embalo`; para servir na raiz do domínio, rode com `BASE_PATH=` vazio. O que está no ar fica na branch `gh-pages`.

## Créditos e licença

Código sob a licença [MIT](LICENSE), sobre o Medusa DTC Starter. Fotos do Pexels, com os autores em [CREDITOS.txt](clients/embalo/CREDITOS.txt); as pessoas nas fotos não têm relação com a marca. Fontes Big Shoulders e Barlow (SIL Open Font License).
