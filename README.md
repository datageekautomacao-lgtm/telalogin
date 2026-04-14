# WW-TELALOGIN

Elemento Vue para WeWeb com layout de tela de login (dark + glassmorphism).

Este projeto segue o mesmo fluxo oficial dos elementos WeWeb (por exemplo [navigation-menu](https://github.com/datageekautomacao-lgtm/navigation-menu)): usa `@weweb/cli` com `weweb serve` e `weweb build`.

## Estrutura

- `src/wwElement.vue` — componente do elemento
- `ww-config.js` — propriedades editáveis no editor WeWeb
- `.eslintrc`, `.prettierrc` — lint e formatação

## Requisitos

- Node.js **18 ou superior** (exigido pelo `@weweb/cli`)

## Instalação

```bash
npm install
```

## Desenvolvimento local

```bash
npm run serve
```

No editor WeWeb, abra o painel de desenvolvedor e adicione o endereço local (porta exibida no terminal) como **custom wwObject**.

## Build

O CLI do WeWeb exige **nome** e **tipo** do componente (ja configurados no script):

```bash
npm run build
```

Isso executa internamente `weweb build name=ww-telalogin type=wwobject`. Para outro nome ou tipo (`section`, `wwobject`, `plugin`), ajuste o script em `package.json`.

Use o artefato gerado em `dist/` para importar o elemento no WeWeb conforme a documentação oficial.
