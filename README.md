# Cupido (Painel de Usuários)

## Objetivo

Aplicação web de página única (SPA) feita com React que consome o recurso **Usuários** da API pública DummyJSON, com cara de app de relacionamento. Dá pra buscar e filtrar pessoas, ver perfis, passar perfis estilo Tinder, criar o próprio perfil e (como admin) cadastrar e editar pessoas.

## Telas

| Rota | Tela | Quem acessa |
|---|---|---|
| / | Pessoas Perto (lista com busca, filtro e paginação) | Todos (fotos e nomes só aparecem para PRO) |
| /usuarios/:id | Perfil completo | Só PRO |
| /descobrir | Passar perfis com ♥, ✕ e super like, com filtros e match | Só quem finalizou o perfil |
| /chat e /chat/:id | Conversa com quem deu match | Só quem finalizou o perfil, e só com matches |
| /meu-perfil | Criar e editar o próprio perfil | Todos |
| /conta | Assinar PRO (simulado) e entrar como admin | Todos |
| /novo | Cadastrar pessoa | Só admin |
| /usuarios/:id/editar | Editar pessoa | Só admin |

## Plano PRO e admin

O plano PRO e o modo admin ficam guardados no `localStorage` e são controlados pelo `contexts/ContaContext.jsx`. As rotas protegidas usam os componentes `RotaPro` e `RotaAdmin`. Como não existe back-end, isso é só uma simulação na interface e não é segurança de verdade.

## Endpoints utilizados

Base: https://dummyjson.com/users

| Ação | Método | Endpoint |
|---|---|---|
| Listar com paginação | GET | /users?limit=12&skip=0 |
| Buscar por nome | GET | /users/search?q=texto |
| Filtrar por gênero | GET | /users/filter?key=gender&value=female |
| Detalhes | GET | /users/{id} |
| Cadastrar | POST | /users/add |
| Editar | PUT | /users/{id} |
| Excluir | DELETE | /users/{id} |

## Fotos dos usuários

A DummyJSON devolve uma imagem de baixa qualidade. No arquivo `services/imagensService.js` a foto de cada usuário é trocada por um avatar cartoon da API DiceBear (`https://api.dicebear.com/9.x/adventurer/svg?seed=...`), usando o nome e o id como semente. Assim o mesmo usuário sempre tem o mesmo desenho.

## Descobrir

Mostra uma pessoa por vez com foto, nome, idade, bairro, cidade, distância e descrição. Os perfis são carregados de uma vez e ficam rodando em ciclo, então não tem limite. Já aparecem só pessoas com interesse mútuo (a preferência sexual de um combina com o gênero do outro).

**Filtros de busca:** distância, cidade, bairro, sexualidade e idade mínima e máxima. A DummyJSON não tem distância, bairro nem sexualidade, então esses dados são gerados a partir do id do usuário (`services/extrasService.js`).

**Match:** ao curtir (♥) existe uma chance baixa de dar match, calculada em `services/matchService.js` com base no perfil de quem está usando. Começa em 8% e sobe com idade parecida, proximidade, mesma cidade, mesmo bairro e mesma universidade. Fica entre 2% e 40%. Os matches ficam salvos no `localStorage`.

**Super like (★):** só para PRO, dá match na hora e pode ser usado uma vez por dia.

**Bloqueio:** a tela só abre se o perfil estiver completo (nome, idade, cidade, bairro e preferência sexual), controlado pelo componente `RotaPerfil`.

## Chat

Só dá pra conversar com quem deu match. Se alguém tentar abrir `/chat/id` de uma pessoa sem match, aparece um aviso. As conversas ficam salvas no `localStorage`.

As respostas vêm da API gratuita da Pollinations (`POST https://text.pollinations.ai/openai`), que não precisa de cadastro nem de chave, mas tem limite de requisições por IP. A IA recebe um texto dizendo quem é a pessoa do match (nome, idade, bairro, cargo e universidade) e responde com mensagens românticas em português. Se a API falhar ou estourar o limite, o chat usa respostas românticas prontas (`services/chatService.js`) e avisa na tela.

As mensagens e o primeiro nome de quem usa o app são enviados para a Pollinations. E-mail, telefone e outros dados não são enviados.

## Meu perfil

Formulário com os dados que a DummyJSON oferece (dados pessoais, aparência, endereço, estudo e trabalho). O perfil fica salvo no `localStorage` do navegador e também é enviado por POST para `/users/add`.

## Como instalar e executar

```
npm install
npm run dev
```

Depois é só abrir o endereço que aparecer no terminal (normalmente http://localhost:5173).

## Estrutura

```
src/
  pages/        PessoasPerto, DetalhesUsuario, NovoUsuario, EditarUsuario, Descobrir, Chat, MeuPerfil, Conta
  components/   CardUsuario, CardDescobrir, Busca, FiltrosDescobrir, ModalMatch, FormUsuario, FormPerfil, Campo, Mensagem, Carregando, RotaPro, RotaAdmin, RotaPerfil
  contexts/     ContaContext.jsx
  services/     usuariosService.js, imagensService.js, perfilService.js, extrasService.js, matchService.js, chatService.js
  App.jsx       rotas e menu
```

## Integrantes

- Alexandre
- Vitão

## Limitações da API

A DummyJSON apenas simula o POST, PUT e DELETE. Ela responde como se a operação tivesse dado certo, mas nada é salvo de verdade. Por isso um usuário criado não aparece na lista depois, uma edição não muda os dados e um usuário excluído continua existindo. A aplicação mostra na tela o retorno da API para o usuário ver o resultado.
