# 📚 Estante Encantada

Site para avaliar livros infantis e indicar se cada um é mais recomendado para **crianças**, **adolescentes** ou **adultos**. Projeto individual, feito com HTML, CSS e JavaScript puros, sem frameworks.

## ✨ Funcionalidades

- Cadastro de avaliações com título, autor, faixa etária recomendada, nota (1 a 5 estrelas clicáveis) e comentário
- "Carimbo" visual colorido indicando a faixa etária de cada livro avaliado
- Filtro por faixa etária (Todos / Crianças / Adolescentes / Adultos)
- Busca em tempo real por título ou autor
- Remoção de avaliações
- Estatísticas no topo da página (total de livros e nota média)
- Dados salvos no `localStorage` do navegador — persistem entre visitas
- Layout 100% responsivo (celular, tablet e desktop)

## 🛠️ Tecnologias

- **HTML5** — estrutura semântica da página
- **CSS3** — design responsivo com Grid, Flexbox, variáveis CSS e media queries
- **JavaScript (Vanilla)** — toda a interatividade, sem bibliotecas externas
- **localStorage** — persistência dos dados no navegador

## 📁 Estrutura do projeto

```
estante-encantada/
├── index.html      # estrutura da página
├── style.css        # estilos e responsividade
├── script.js         # lógica e interatividade
└── README.md         # este arquivo
```

## ▶️ Como rodar localmente

Não precisa instalar nada. Basta abrir o `index.html` no navegador, ou, se preferir usar um servidor local:

```bash
# Python 3
python -m http.server 8000
# depois acesse http://localhost:8000
```

## 🚀 Como publicar

Veja o passo a passo completo de como subir este projeto para o GitHub e publicá-lo online na conversa onde este projeto foi criado, ou siga o resumo:

1. Crie um repositório público no GitHub.
2. Suba os arquivos com `git init`, `git add .`, `git commit`, `git push`.
3. Ative o GitHub Pages em Settings → Pages, branch `main`, pasta `/root`.

## 📄 Licença

Projeto de uso livre para fins de estudo.
