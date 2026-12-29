# AquiTchê Turismo e Viagens

Site da AquiTchê Turismo: ingressos para os parques da Serra Gaúcha, com atendimento pelo WhatsApp.

## Abrir no computador

Precisa ter o [Node.js](https://nodejs.org) instalado.

```bash
npm install
npm run dev
```

O site abre em `http://localhost:3000`. Para gerar a versão de publicação, na pasta `dist`:

```bash
npm run build
```

## Publicar

O site está em [site-aqui-tch.vercel.app](https://site-aqui-tch.vercel.app). A Vercel publica sozinha tudo o que entra na versão principal (`main`) e monta uma cópia de teste, em outro endereço, para as outras versões.

## Onde mudar cada coisa

| O que | Onde |
| --- | --- |
| Telefone, e-mail e Instagram | `constants.ts`, em `COMPANY_INFO` |
| Parques: nome, texto, fotos e destaques | `constants.ts`, em `PARKS_DATA` |
| Nomes na faixa laranja | `constants.ts`, em `PARTNER_PARKS` |
| Avaliações de clientes | `constants.ts`, em `REVIEWS_DATA` |
| Cores e letras | `tailwind.config.js` |
| Logo (PNG com fundo transparente e versões menores) | `public/logo` |
| Fotos | `public/fotos`, com miniaturas quadradas de 240 px em `public/fotos/mini` |

### Avaliações

Só entram avaliações reais, com o texto que a pessoa escreveu. Enquanto `REVIEWS_DATA` está vazio, o computador de quem edita mostra cartões marcados como "Exemplo". O site publicado não mostra esses cartões, só o formulário para o cliente avaliar.

```ts
{ name: 'Nome da pessoa', city: 'Cidade, UF', rating: 5, text: 'Comentário', park: 'Mini Mundo', source: 'Google' }
```

Se `park` for igual ao nome de um parque do site, o cartão usa a foto dele.

### Quando o domínio novo estiver no ar

1. Trocar o e-mail em `COMPANY_INFO`.
2. Em `index.html`, trocar `site-aqui-tch.vercel.app` pelo domínio novo em `og:url` e `og:image`. É essa imagem que aparece quando alguém manda o link no WhatsApp.

Projeto criado no [AI Studio](https://ai.studio/apps/07eb5bcc-1c9c-4274-ac94-451b841ce010).
