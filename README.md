# 🏥 Instituto Ronald McDonald - Protótipo MVP

Um protótipo moderno e minimalista para o Instituto Ronald McDonald, focado na experiência de doação e engajamento dos doadores.

## ✨ Características Principais

### 🎨 Design
- **Estilo**: Minimalista, moderno e clean
- **Paleta de Cores**: 
  - Azul marinho (#003366) - Cor principal
  - Amarelo (#FFCC00) - Destaque e ações
  - Vermelho coral (#E03C31) - Gradientes e acentos
  - Verde suave (#7BBF6A) - Sucesso e confirmação
  - Cinza claro (#F5F5F5) - Fundos e elementos neutros
- **Tipografia**: Montserrat (Google Fonts)
- **Responsivo**: Design adaptável para todos os dispositivos

### 🚀 Funcionalidades Implementadas

#### 1. **Tela Inicial**
- Header fixo com navegação minimalista
- Banner principal com mensagem inspiradora
- Estatísticas em tempo real
- Botão de destaque "Doe Agora"

#### 2. **Fluxo de Doação**
- Modal de confirmação de doação (R$2)
- Estados de carregamento e processamento
- Modal de sucesso com feedback visual
- Animação de coração pulsante
- Contadores de impacto em tempo real

#### 3. **Portal do Doador**
- Dashboard personalizado com estatísticas
- Sistema de pontos e conquistas
- Ranking de doadores com medalhas
- Gráficos de impacto mensal
- Sistema de gamificação (Bronze, Prata, Ouro)

#### 4. **🛍️ Catálogo Livelo**
- Troca de pontos por produtos e vouchers
- Filtros por categoria e valor em pontos
- Modal de confirmação de troca
- Sistema de validação de pontos disponíveis
- Recibo digital após troca realizada
- Produtos: Vouchers, Produtos Físicos, Experiências

#### 5. **Card Digital de Agradecimento**
- Visualização do impacto da doação
- Números de famílias, refeições e estados beneficiados
- Botões de ação para doar novamente ou ver portal

#### 6. **🔐 Sistema de Autenticação**
- Login e cadastro de usuários
- Validação de força de senha em tempo real
- Login social (Google e Facebook)
- Persistência de sessão no navegador
- Modal de boas-vindas após login

#### 7. **Footer Completo**
- Links rápidos para navegação
- Redes sociais integradas
- Informações de contato

### 🎯 Funcionalidades Técnicas

- **Persistência de Dados**: LocalStorage para salvar progresso
- **Animações**: CSS e JavaScript para feedback visual
- **Responsividade**: Design mobile-first
- **Acessibilidade**: Navegação por teclado e semântica HTML
- **Performance**: Lazy loading e otimizações CSS

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Grid, Flexbox, CSS Variables, Animations
- **JavaScript ES6+**: Modulos, Async/Await, LocalStorage
- **Font Awesome**: Ícones modernos
- **Google Fonts**: Tipografia Montserrat

## 📱 Responsividade

O protótipo é totalmente responsivo e funciona perfeitamente em:
- 📱 Dispositivos móveis (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1200px+)

## 🚀 Como Executar

1. **Clone ou baixe** os arquivos do projeto
2. **Abra** o arquivo `index.html` em um navegador moderno
3. **Teste** as funcionalidades:
   - Clique em "Doe Agora"
   - Complete o fluxo de doação
   - Explore o Portal do Doador
   - Teste a responsividade
   - **🔐 Teste o Login**: Use `admin@teste.com` / `123456`
   - **📝 Teste o Cadastro**: Crie uma nova conta

## 🎮 Funcionalidades Interativas

### Sistema de Doação
- Clique em "Doe Agora" para iniciar
- Confirme a doação de R$2
- Veja o feedback de sucesso
- Acompanhe seu impacto no portal

### Sistema de Conquistas
- **Bronze**: 5 doações
- **Prata**: 10 doações  
- **Ouro**: 20 doações

### Dashboard Interativo
- Estatísticas em tempo real
- Ranking dinâmico
- Gráficos de impacto
- Sistema de pontos

### 🛍️ Sistema de Troca Livelo
- Catálogo de produtos com filtros
- Validação automática de pontos
- Confirmação de troca com modal
- Recibo digital após transação
- Atualização automática do saldo

### 🔐 Sistema de Autenticação
- Formulários de login e cadastro
- Validação de força de senha em tempo real
- Alternância entre visibilidade de senha
- Login social integrado
- Persistência de sessão
- Interface adaptativa baseada no estado de login

## 🔮 Funcionalidades Futuras

- [ ] Integração com APIs de pagamento
- [ ] Sistema de login e autenticação
- [ ] Notificações push
- [ ] Compartilhamento social
- [ ] Relatórios detalhados
- [ ] Integração com CRM
- [ ] Sistema de recompensas
- [ ] Gamificação avançada

## 📊 Estrutura do Projeto

```
MCdonald/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidades JavaScript
└── README.md           # Documentação
```

## 🎨 Componentes de Design

### Botões
- **Primário**: Amarelo com hover branco
- **Sucesso**: Verde para confirmações
- **Secundário**: Cinza para ações neutras
- **Outline**: Transparente com borda

### Cards
- Cantos arredondados (12px)
- Sombras suaves
- Hover states interativos
- Animações de entrada

### Modais
- Backdrop com blur
- Animações de slide
- Fechamento por clique fora ou ESC
- Estados de carregamento

## 🔧 Personalização

### Cores
As cores podem ser facilmente alteradas editando as variáveis CSS em `:root`:

```css
:root {
    --navy-blue: #003366;
    --yellow: #FFCC00;
    --coral-red: #E03C31;
    --soft-green: #7BBF6A;
    --light-gray: #F5F5F5;
}
```

### Conteúdo
- Textos podem ser editados no HTML
- Imagens podem ser substituídas
- Links podem ser atualizados

## 📈 Métricas e Analytics

O protótipo inclui:
- Contadores de doações
- Sistema de pontos
- Tracking de conquistas
- Estatísticas de impacto
- Dados persistentes no navegador

## 🤝 Contribuição

Este é um protótipo funcional que pode ser expandido com:
- Backend real
- Banco de dados
- APIs de pagamento
- Sistema de usuários
- Analytics avançados

## 📞 Suporte

Para dúvidas ou sugestões sobre o protótipo:
- **Email**: contato@institutoronald.org.br
- **Telefone**: (11) 3528-7000

## 📄 Licença

Este protótipo foi desenvolvido para o Instituto Ronald McDonald como demonstração de funcionalidades e design.

---

**Desenvolvido com ❤️ para transformar pequenas ações em grandes sorrisos**
