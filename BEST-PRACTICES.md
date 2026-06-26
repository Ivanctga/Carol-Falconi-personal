# 🎯 GUIA DE BOAS PRÁTICAS — Projeto Ana Lima

## Convenções de Código

### 1. **CSS — Nomenclatura BEM**

```css
.block {
} /* Componente principal */
.block__element {
} /* Parte do componente */
.block--modifier {
} /* Variação do componente */
.block__element--modifier {
} /* Variação de elemento */
```

**Exemplo:**

```css
.btn {
} /* Botão base */
.btn__text {
} /* Texto dentro do botão */
.btn--primary {
} /* Botão primário */
.btn--secondary {
} /* Botão secundário */
.btn__text--small {
} /* Texto pequeno no botão */
```

### 2. **Variáveis CSS**

Sempre use variáveis CSS para:

- Cores
- Espaçamento
- Tipografia
- Animações
- Z-index

```css
/* ✅ CORRETO */
color: var(--aqua);
padding: var(--spacing-md);

/* ❌ INCORRETO */
color: #2bb4c8;
padding: 1.5rem;
```

### 3. **JavaScript — Estrutura**

```javascript
"use strict";

// 1. Seleção de elementos
const element = document.getElementById("element");

// 2. Funções auxiliares
function minhaFuncao() {
  /* ... */
}

// 3. Event listeners
element.addEventListener("click", minhaFuncao);

// 4. Inicialização
document.addEventListener("DOMContentLoaded", () => {
  // Iniciar scripts
});
```

### 4. **HTML — Semântica**

```html
<!-- ✅ CORRETO - Semântico -->
<header>
  <nav role="navigation">
    <section id="hero" role="region">
      <button type="button">Clique aqui</button>

      <!-- ❌ INCORRETO -->
      <div id="header">
        <div id="nav" onclick="toggleMenu()">
          <div id="hero">
            <div onclick="clique()">Clique aqui</div>
          </div>
        </div>
      </div>
    </section>
  </nav>
</header>
```

---

## 📝 Padrões de Desenvolvimento

### 1. **Criar Nova Seção**

**HTML:**

```html
<section id="minha-secao" role="region" aria-label="Descrição">
  <div class="section-tag"><i class="fas fa-icon"></i> Tag</div>
  <h2 class="section-title">Título <em>destaque</em></h2>
  <p class="section-body">Descrição</p>
</section>
```

**CSS (em layout.css):**

```css
#minha-secao {
  background: var(--white);
}
#minha-secao .section-title {
  /* estilos */
}
```

### 2. **Criar Novo Card/Componente**

**HTML:**

```html
<div class="card reveal">
  <div class="card-icon"><i class="fas fa-icon"></i></div>
  <h3 class="card-title">Título</h3>
  <p class="card-text">Descrição</p>
</div>
```

**CSS (em components.css):**

```css
.card {
  /* estilos base */
}
.card:hover {
  /* efeito hover */
}
.card-icon {
  /* estilos */
}
```

### 3. **Adicionar Animação**

**CSS (em animations.css):**

```css
@keyframes minha-animacao {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.elemento {
  animation: minha-animacao 0.6s ease both;
}
```

### 4. **Media Query**

**CSS (em responsive.css):**

```css
@media (max-width: 900px) {
  /* Estilos para tablets */
  #minha-secao {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 580px) {
  /* Estilos para mobile */
  #minha-secao {
    padding: 2rem 3%;
  }
}
```

---

## 🔍 Checklist Antes de Fazer Deploy

### HTML

- [ ] Todos os links funcionam?
- [ ] Meta tags preenchidas corretamente?
- [ ] Favicon configurado?
- [ ] Estrutura semântica correta?
- [ ] ARIA labels presente?
- [ ] Nenhum console error?

### CSS

- [ ] Sem estilos inline (exceto necessários)?
- [ ] Usando variáveis CSS?
- [ ] Media queries testadas?
- [ ] Sem !important (exceto necessário)?
- [ ] Cores com contraste adequado?

### JavaScript

- [ ] Sem console errors/warnings?
- [ ] Funciona em todos os navegadores?
- [ ] Mobile menu funciona?
- [ ] Scroll to top funciona?
- [ ] Links smooth scroll funcionam?

### Performance

- [ ] Imagens otimizadas?
- [ ] CSS/JS minificados?
- [ ] Fonts carregando via CDN?
- [ ] Sem requests lentos?
- [ ] Lighthouse score > 90?

### Acessibilidade

- [ ] Navegável por teclado?
- [ ] Screen reader friendly?
- [ ] Contraste de cores OK?
- [ ] Sem conteúdo visual-only?

---

## ⚠️ Erros Comuns a Evitar

### 1. **Não usar variáveis CSS**

```css
/* ❌ RUIM */
.elemento {
  color: #2bb4c8;
  margin: 1rem;
}

/* ✅ BOM */
.elemento {
  color: var(--aqua);
  margin: var(--spacing-sm);
}
```

### 2. **Estilos inline no HTML**

```html
<!-- ❌ RUIM -->
<div style="color: red; font-size: 16px;">Texto</div>

<!-- ✅ BOM -->
<div class="meu-texto">Texto</div>
```

### 3. **Não testar responsividade**

```css
/* ❌ RUIM - sem media queries */
.grid {
  grid-template-columns: repeat(4, 1fr);
}

/* ✅ BOM - responsivo */
.grid {
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}
```

### 4. **JavaScript sem null checks**

```javascript
/* ❌ RUIM */
element.addEventListener("click", () => {});

/* ✅ BOM */
if (element) {
  element.addEventListener("click", () => {});
}
```

### 5. **Sem atributos de acessibilidade**

```html
<!-- ❌ RUIM -->
<button onclick="menuToggle()">Menu</button>

<!-- ✅ BOM -->
<button
  role="button"
  aria-label="Menu de navegação"
  aria-expanded="false"
  onclick="menuToggle()"
>
  Menu
</button>
```

---

## 📚 Recursos Úteis

### Documentação

- [MDN Web Docs](https://developer.mozilla.org/)
- [Web.dev](https://web.dev/)
- [CSS-Tricks](https://css-tricks.com/)

### Ferramentas

- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [WAVE (Acessibilidade)](https://wave.webaim.org/)
- [WebAIM Contrast](https://webaim.org/resources/contrastchecker/)

### Validadores

- [W3C HTML Validator](https://validator.w3.org/)
- [W3C CSS Validator](https://jigsaw.w3.org/css-validator/)

---

## 🚀 Performance Tips

1. **Lazy Loading de Imagens**

   ```html
   <img loading="lazy" src="imagem.jpg" alt="Descrição" />
   ```

2. **Minificação CSS/JS**
   - Usar ferramentas como cssnano, terser

3. **Gzip Compression**
   - Configurar no servidor

4. **Cache Busting**
   - Adicionar versão em assets: `style.css?v=1.0.0`

5. **Critical CSS**
   - Inlinar CSS crítico para acima da dobra

---

## 🔐 Segurança

1. **HTTPS sempre**
   - Usar certificado SSL

2. **Content Security Policy (CSP)**
   - Configurar headers corretos

3. **Proteção contra XSS**
   - Não usar innerHTML com dados de usuário

4. **Validação de Formulários**
   - Validar frontend E backend

---

## 📞 Dúvidas Frequentes

### Como adicionar nova cor?

Edite `css/base.css` e adicione à seção `:root { }`.

### Como fazer dark mode?

Use media query: `@media (prefers-color-scheme: dark)`

### Como otimizar imagens?

Use TinyPNG, ImageOptim ou similar. Considere WebP.

### Como melhorar SEO?

- Meta tags completas
- Heading structure correto
- Content relevante
- Mobile-first

---

**Mantendo estes padrões, o projeto permanecerá escalável e profissional! 🎯**
