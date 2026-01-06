# 🎉 Implementação de Confetti nos Cards de Projetos

## 📋 Resumo

Este documento explica como a funcionalidade de **confetes** foi implementada no portfolio, acionada quando o usuário passa o mouse sobre as imagens dos projetos.

---

## 🎯 O que foi feito?

Quando você passa o mouse sobre a **imagem de qualquer projeto**, uma animação de confetes (papéis coloridos) explode na tela, criando um efeito visual festivo que destaca o projeto.

**Antes:**

- Apenas a imagem desatingia (grayscale → cor) e aumentava de tamanho

**Depois:**

- Imagem desatingia + aumentava + **dispara confetes** 🎊

---

## 📦 Pacotes Instalados

```bash
npm install canvas-confetti
```

**Biblioteca:** `canvas-confetti` v1.x+

- Cria efeitos de confete em canvas HTML
- Leve e performático
- Totalmente customizável

---

## 📁 Arquivos Criados/Modificados

### 1️⃣ **`src/hooks/useConfetti.ts`** (NOVO)

Hook customizado para reutilizar a lógica de confetti em qualquer componente.

```typescript
import confetti from "canvas-confetti";

interface ConfettiOptions {
  particleCount?: number; // Quantidade de confetes (padrão: 50)
  spread?: number; // Dispersão em graus (padrão: 70)
  origin?: { x: number; y: number }; // Posição (0.5 = centro)
}

export const useConfetti = () => {
  const triggerConfetti = (options: ConfettiOptions = {}) => {
    const defaultOptions = {
      particleCount: 50,
      spread: 70,
      origin: { x: 0.5, y: 0.5 },
      ...options,
    };

    confetti(defaultOptions);
  };

  return { triggerConfetti };
};
```

**Como usar:**

```typescript
const { triggerConfetti } = useConfetti();

// Disparar confetti
triggerConfetti({ particleCount: 60, spread: 80 });
```

---

### 2️⃣ **`src/components/sections/ProjectGrid.tsx`** (MODIFICADO)

Componente que renderiza a grid de projetos. **Mudanças:**

#### Antes:

```tsx
export const ProjectGrid = () => <section>{/* conteúdo */}</section>;
```

#### Depois:

```tsx
export const ProjectGrid = () => {
  const { triggerConfetti } = useConfetti(); // ← Importa hook

  return (
    <section>
      {PROJECTS.map((p, i) => (
        // ...
        <img
          src={p.image}
          alt={p.title}
          onMouseEnter={() =>
            triggerConfetti({ particleCount: 60, spread: 80 })
          } // ← Dispara confetti
          className="... cursor-pointer" // ← Mudou cursor
        />
        // ...
      ))}
    </section>
  );
};
```

**Mudanças específicas:**

1. ✅ Importou `useConfetti` do hook
2. ✅ Desestruturou `triggerConfetti` dentro do componente
3. ✅ Adicionou `onMouseEnter` na `<img>` que dispara confetti
4. ✅ Mudou `className` para incluir `cursor-pointer` (melhor UX)
5. ✅ Adicionou `alt` na imagem (acessibilidade)
6. ✅ Converteu de arrow function simples para function component com return (pra poder usar hooks)

---

## 🔄 Fluxo de Execução

```
User: Passa mouse sobre imagem do projeto
        ↓
onMouseEnter é disparado na <img>
        ↓
triggerConfetti({ particleCount: 60, spread: 80 })
        ↓
useConfetti chama confetti() da biblioteca
        ↓
Canvas renderiza confetes na posição x=0.5, y=0.5 (centro)
        ↓
Animação de ~2-3 segundos com efeito de queda
```

---

## ⚙️ Parâmetros de Customização

### `particleCount`

- **O que é:** Quantidade de confetes
- **Padrão:** 50
- **Ajuste:**
  - Valores menores (20-30) = mais leve, sutil
  - Valores maiores (100+) = mais intenso, festa total

### `spread`

- **O que é:** Ângulo de dispersão (em graus)
- **Padrão:** 70
- **Ajuste:**
  - 30-50 = mais concentrado, linear
  - 70-120 = dispersão normal
  - 180+ = explode em todas as direções

### `origin`

- **O que é:** Posição inicial dos confetes
- **Padrão:** `{ x: 0.5, y: 0.5 }` (centro)
- **Valores:** x e y entre 0 e 1
  - `x: 0` = esquerda, `x: 1` = direita
  - `y: 0` = topo, `y: 1` = bottom

---

## 💡 Exemplos de Customização

### Confetti Suave (menos intrusivo)

```typescript
triggerConfetti({
  particleCount: 25,
  spread: 50,
});
```

### Confetti Explosivo (máximo hype!)

```typescript
triggerConfetti({
  particleCount: 150,
  spread: 180,
});
```

### Confetti Chuva (caindo do topo)

```typescript
triggerConfetti({
  particleCount: 80,
  spread: 60,
  origin: { x: 0.5, y: 0 }, // Começa no topo
});
```

### Confetti Lateral (explode da direita)

```typescript
triggerConfetti({
  particleCount: 60,
  spread: 120,
  origin: { x: 1, y: 0.5 }, // Vem da direita
});
```

---

## 🚀 Como Reutilizar em Outro Lugar

A beleza do hook `useConfetti` é que pode ser usado **em qualquer componente**:

```tsx
import { useConfetti } from "../hooks/useConfetti";

export const MeuComponente = () => {
  const { triggerConfetti } = useConfetti();

  const handleClick = () => {
    triggerConfetti(); // Dispara confetti ao clicar
  };

  return <button onClick={handleClick}>Celebrar!</button>;
};
```

---

## 📊 Estrutura de Dependências

```
project/
├── src/
│   ├── hooks/
│   │   ├── useConfetti.ts          ← Hook com lógica
│   │   ├── useActiveSection.ts
│   │   └── useReveal.ts
│   ├── components/
│   │   ├── sections/
│   │   │   ├── ProjectGrid.tsx     ← Usa useConfetti
│   │   │   ├── Hero.tsx
│   │   │   └── TimelineSection.tsx
│   │   ├── layout/
│   │   └── ui/
│   └── ...
├── package.json                    ← canvas-confetti adicionado
└── ...
```

---

## ✅ Checklist de Implementação

- [x] Instalou `canvas-confetti`
- [x] Criou `useConfetti.ts` hook
- [x] Importou hook em `ProjectGrid.tsx`
- [x] Adicionou `onMouseEnter` na imagem
- [x] Mudou `className` para `cursor-pointer`
- [x] Adicionou `alt` text na imagem
- [x] Testou no browser (localhost:3000)
- [x] Deploy no Netlify

---

## 🎓 Conceitos Aprendidos

1. **Custom Hooks:** Abstrair lógica repetida em hooks reutilizáveis
2. **Event Handlers:** `onMouseEnter` para detectar hover
3. **Composição:** Hook `useConfetti` pode ser usado em múltiplos componentes
4. **Canvas API:** Biblioteca simplifica renderização de gráficos
5. **TypeScript Interfaces:** Tipagem de opções customizáveis

---

## 🐛 Troubleshooting

**Confetti não aparece?**

- Verifique se o navegador permite canvas
- Inspecione console para erros: `F12` → Console

**Performance lenta?**

- Reduza `particleCount` (padrão já é otimizado)
- Verifique se não há outros efeitos pesados rodando

**Quer mais confeti?**

- Aumente `particleCount` para 100+
- Combine com `spread: 180` para máximo visual

---

## 📚 Referências

- [canvas-confetti GitHub](https://github.com/catdad/canvas-confetti)
- [React Hooks Documentation](https://react.dev/reference/react)
- [MDN: Mouse Events](https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent)

---

**Criado em:** 6 de janeiro de 2026  
**Versão:** 1.0  
**Status:** ✅ Implementado e em produção
