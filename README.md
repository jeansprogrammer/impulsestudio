# Impulse Studio — Landing Page

Site de apresentação da Impulse Studio: sobre, produtos filtráveis por tipo e setor, busca, diferenciais e contato.

## Estrutura

```
impulse-studio/
├── static/
│   ├── modelos/<slug>.jpg           print de cada modelo (card)
│   └── sistemas/<slug>/             1.jpg, 2.jpg... e video.mp4
├── index.html
├── sistema.html
├── style.css
├── script.js
├── produtos.js
└── .gitignore
```

## Rodar no computador

```bash
npx serve .
```

Abra o endereço mostrado no terminal (normalmente `http://localhost:3000`).

## Adicionar ou editar um produto

Edite `produtos.js` e copie o formato de um item existente.

- **Site:** preencha `url` com o link. O botão abre o site em outra aba.
- **Sistema:** deixe `url` vazio. O botão abre `sistema.html?m=<slug>`.

O **slug** é o nome do produto em minúsculas, sem acento e com hifens. Exemplo: `Agendamento para Barbearia` vira `agendamento-para-barbearia`. Use o mesmo slug em todos os nomes de arquivo e pasta.

> Antes de exibir o site de um cliente como exemplo, confirme a autorização dele.

## Imagens

Use JPG ou WebP com até 300 KB cada.

| Arquivo | Uso |
|---|---|
| `static/LOGO_01.png`, `LOGO_04.png`, `LOGO_05.png` | Logos |
| `static/hero-bg.jpg`, `cta-bg.jpg` | Fundos desfocados |
| `static/hero.jpg`, `jean.jpg`, `sobre-1.jpg` a `sobre-3.jpg`, `diferencial.jpg` | Fotos humanizadas |
| `static/tipo-*.jpg` | Uma foto por tipo de produto |
| `static/modelos/<slug>.jpg` | Print do modelo |
| `static/sistemas/<slug>/1.jpg`... | Fotos do sistema (até 12) |
| `static/sistemas/<slug>/video.mp4` | Vídeo do sistema (até uns 10 MB) |

Sem a imagem, o site mostra um bloco escuro com legenda e nada quebra.

## Publicar

### 1. GitHub

```bash
git init
git add .
git commit -m "Landing page Impulse Studio"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/impulse-studio.git
git push -u origin main
```

### 2. Vercel

1. Acesse [vercel.com](https://vercel.com) e entre com o GitHub.
2. Clique em **Add New → Project** e importe o repositório.
3. Não mude nada: sem framework e sem build. Clique em **Deploy**.
4. Cada `git push` na `main` publica uma nova versão.

### 3. Domínio próprio (opcional)

Na Vercel, abra **Settings → Domains**, adicione o domínio e siga as instruções de DNS.

## Checklist antes de divulgar

- [ ] Logos e fotos salvas em `static/`
- [ ] Número de WhatsApp conferido
- [ ] `url` dos modelos que são sites preenchidos
- [ ] Prints em `static/modelos/`
- [ ] Teste no celular e no tablet
- [ ] Todos os botões e links abrem