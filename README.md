# Meus gastos pessoais

Aplicativo simples para controlar gastos fixos e variáveis, por mês e por dia. Não precisa instalar nada: é só HTML e JavaScript.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie **os arquivos desta pasta** (não o .zip) em *Add file > Upload files*.
2. Abra *Settings > Pages*.
3. Em *Source*, escolha *Deploy from a branch*, selecione `main` e `/ (root)` e salve.
4. Após alguns minutos, o endereço do app aparece nessa mesma página.

## Instalar no iPhone

1. Abra o endereço do app no **Safari**.
2. Toque em **Compartilhar** e em **Adicionar à Tela de Início**.
3. Abra pelo **ícone novo** e só então use **Restaurar backup**. O ícone guarda os dados separado do Safari.

Depois da primeira abertura, funciona também sem internet.

## Seus dados

- Os gastos ficam salvos só no navegador em que você usa o app. Não vão para o GitHub nem para outros aparelhos.
- Para levar os dados a outro aparelho, use **Baixar backup** e depois **Restaurar backup**.
- Limpar os dados do navegador apaga os gastos. Guarde backups.
- **Não envie o arquivo de backup para o repositório.**

## Arquivos

- `index.html`: o aplicativo
- `armazenamento.js`: salva os dados no navegador
- `sw.js`: permite abrir sem internet
- `manifest.webmanifest` e `icon-*.png`: nome e ícone na tela inicial
