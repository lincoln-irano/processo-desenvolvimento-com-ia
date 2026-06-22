# Processo de desenvolvimento com IA

**Um percentual alto de códigos gerados por IA, NÃO QUER DIZER QUE VOCÊ ESTÁ SENDO PRODUTIVO. Especialmente quando a maior parte do tempo é gasto parado, vendo a IA escrever o código.**

## O que será explorado
- 01. LLMs, Harness e Engenharia de Prompt - Desenhar prompts, estruturar contexto e usar harness.
- 02. Engenharia de Contexto e Harness, Regras, Skills - Estruturar o comportamento do agente com regras, skills e integração reutilizáveis.
- 03. MCP e Spec-Driven Development: Fase de Planejamento - Transformar intenções em specs, planos, restrições e tarefas prontas para execução.
- 04. Spec-Driven Development: Fase de Execução - Implementar a partir de specs de verificação, feedback e iteração controlada.

## Aula 01 - LLMs, Harness e Engenharia de Prompt

## As 5 fases de adoção da Inteligencia Artificial
- <b>Hater</b> - Sem IA no fluxo de trabalho. Cada etapa é planejada, codificada, testada е revisada por humanos. Autonomia ZERO.
- <b>Copy and Paste</b> - Copia e cola do ChatGPT e usa autocomplete ocasionalmente. Parece adoção de IA, mas a maior parte do trabalho ainda é manual. Autonomia 5%.
- <b>Babá</b> - Usa o modo agente, mas aprova cada etapa para sentir controle. a maior parte do tempo é gasta esperando enquanto a IA trabalha. Autonomia 30%.
- <b>GERENTE</b> - Usa SDD (Spec-Driven Development) e confia na IA para executar o plano. Humanos focam em planejamento, tarefas paralelas e revisão final do pull request. Autonomia 80%.
- <b>FABRICA</b> - Pipelines autônomos cuidam de correções, QA, protótipos e fluxos repetíveis. O time confia mais no harness do que em revisão individual de código. Autonomia 100%.

## Paradigmas sobre pessoas que usam IA e são muito mais produtivas e entragam com muito mais qualidade
- Mais testes automatizados.
- Código padronizado.
- Menos problemas de segurança.
- Modernização de código legado.
- Depuração e análise de causa raiz mais rápidas.
- Revisao de código melhorada.
- Menos carga cognitiva em atividades repetitivas.
- Documentação melhor.
- Colaboração multifuncional melhor.

**O novo desenvolvedor com IA é uma mistura de <b>anaista de negócios</b> e <b>líder técnico</b>. Mais foco em PLANEJAMENTO, especialmente DESIGN e ARQUITETURA. Menos em detalhes de implementação.**

## O que é um LLM?
Um LLM é basicamente um **Gerador de tokens** que usa a entrada para gerar a saída mais provável com base em um conjutno de **equações matemáticas**.
A LLM pode ser reconhecida como o modelo do produto, exemplo, no caso da Anthropic sua LLM é o Opus, no caso da OpenAI é o GPT-5.5 e assim para as demais fabricantes. 

### Limpeza de Context
Quem aqui tem o costume de limpar a janela de contexto sempre que vai iniciar uma nova task? Existe uma resposta certa para isso? Eu diria que depende do caso, se for num modelo de tarefas por prompt, sim, vale a pena sempre que for para uma nova tarefa limpar o cantexto independente de ter 1M na janela e ter usado pouco, porem nos casos de SDD ou uma Tarefa que rodará por algumas horas pela frente não teria tanta necessidade por conta da complexidade de ficar limpando todo momento.
Outro ponto muito importante e que devemos sempre levar em consideração é o tamanho do Contexto da LLM, no caso a maioria dos players estão hoje trabalhando com 1M de contexto, **mas isso significa que devo usar esse 1M de token?** Em linhas gerais eu diria que a resposta é NÃO, algumas pesquisas que estão sendo produzidas dizem que mesmo com 1M de tokens, quando chega o contexto por volta de 400mil tokens começa uma degradação progressiva da capacidade de raciocínio, sendo ideal para configurarmos um Compact Context por volta desse número.

## Nível de Raciocínio
Raciocínio mais alto significa mais pensamento antes da resposta: melhor para tarefas difíceis, geralmente mais lento e com mais uso de tokens.

- <b>low</b> - Respostas rápidas para tarefas pequenas e bem delimitadas quando o campinho já está claro.
- <b>medium</b> - Padrão equilibrado para programação, refatoração e tarefas agênticas do dia a dia.
- <b>high</b> - Raciocínio mais profundo para depuração complexa, arquitetura, planejamento e tarefas ambíguas.
- <b>xhigh</b> - Profundidade máxima para as tarefas de código mais difícei e longas, quando qualidade importa mais que velocidade.
**O PREÇO DO MODELO É O MESMO, MAS O USO DE TOKENS NÃO É.** Raciocínio mais alto gera mais tokens internos de raciocínio, deixando as respostas mais lentas e mais caras na prática. Use quando a tarefa for complexa o suficiente para justificar a profundidade extra.

## HARNESS

### O que é HARNESS
Simplificando muito é o código do modelo.

![Exemplo de harness](template/img/exemplo-harness.png)

### Qual a diferença entre o Modelo e o Harness?
Harness é todo o ferramental em volta do modelo, ou seja, o modelo esta envolto do harness que tem toda parte de controle, contexto, guardrails, tool calls, tool returns entre outras ferramentas que auxiliam o modelo a responder as suas questões.

Diferente por exemplo, se fizermos uma implementação básica direto com o módelo do chatGPT:
```javascript
  async function main() {
    const response = await fetch('htpps://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer sk-xpto-xporowelaidasd',
        'Context-Type': 'application/json',
      },
      body: JSON.stringfy({
        model: 'gpt-5.5',
        input: 'existe um bug no cálculo de desconto, corrija'
      }),
    });

    const output = await response.json()
    console.log(output.output_text)
  }
```

```bash
  Você pode fornecer o código? Não consigo acessar seu sistema de arquivos.
```

## Loop Agêntico
```bash
  O código não esta funcionando, corrija.
```

```javascript
  const msg = 'Hello World';
  console.log(message) 
```

### Debug do Harness
```
 - USER: O código não está funcionando, corrija;
 - Assistant: Chamada de ferramenta: **read_dir**
 - Harness: resultado de **read_dir** ["package.json", "helloWorld.js"]
 - Assistant: Chamada de ferramenta - **read_files** ["package.json", "helloWorld.js"]
 - Harness: resultado do read_file - lê o package.json e adiciona o contexto do projeto
 - Harness: resultado do read_file - lê o helloWorld.js e adiciona o contexto do projeto
 - Assistant: Chamada de ferramenta: **edit_file** helloWorld.js
 - Harness: resultado de **edit_file** - altera console.log(message); para console.log(msg)
 - Assistant: Chamada de ferramenta - **execute_bash** node helloWorld.js
 - Harness: resultado de **execute_bash** - "Hello World"
 - Assistant: Sucesso. O problema foi corrigido.
```

### Principais **harnesses** de desenvolvimento com IA do mercado
ClaudeCode, Cursor, Copilot, Codex, Windsurf, Antigravity, Kiro, OpenCode...

OBS: Modelo e Harness não são suficientes. Você precisa usar a **técnica certa** e fornecer **contexto suficiente**.

## Prompt RUIM vs. Prompt BOM
### Prompt ruim - é isso que acontece
```bash
  Corrija o cálculo de desconto
```
```javascript
  export default class Coupon {
    constructor(code: string, percentage: number) {
      this.code = code;
      this.percentage = percentage;
    }

    calculateDiscount(total: number) {
      return (total + this.percentage) / 100;
    }
  }
```
```
  - User: Corrija o cálculo de desconto
  - Assistant: "Chamada de ferramenta: read_dir "**/*.ts" "
  - Harness: "resultado de read_dir entra no contexto"
  - Assistant: "Chamada de ferramenta: read_file financial.ts"
  - Harness: "resultado de read_file entra no contexto"
  - Assistant: "Chamada de ferramenta: read_file invoice.ts"
  - Harness: "resultado de read_file entra no contexto"
  - Assistant: "Chamada de ferramenta: read_file payment.ts"
  - Harness: "resultado de read_file entra no contexto"
  - Assistant: "Chamada de ferramenta: read_file coupon.ts"
  - Harness: "resultado de read_file entra no contexto"
  - Assistant: "Chamada de ferramenta: write_file ""total * discount"""
  - Harness: "resultado de write_file: ""ok"""
  - Assistant: "Chamada de ferramenta: execute_bash npm run test"
  - Harness: "resultado de execute_bash: "testes passaram" "
  - Assistant: "Sucesso. O problema foi corrigido."
```
OBS: Esse prompt precisou que a LLM fizesse **7 chamadas de ferramenta** para corrigir o problema;

### Prompt BOM - ajudar a reduzir drasticamente o número de chamadas de ferramentas
```bash
  Em coupon.ts, dentro de calculateDiscount, existe um problema no cálculo de desconto. Analise e corrija
```
```javascript
  export default class Coupon {
    constructor(code: string, percentage: number) {
      this.code = code;
      this.percentage = percentage;
    }

    calculateDiscount(total: number) {
      return (total + this.percentage) / 100;
    }
  }
```
```
  - User: Em **coupon.ts**, dentro de calculateDiscount, existe um problema de calculo de desconto
  - Assistant: "Chamada de ferramenta: read_file coupon.ts"
  - Harness: "resultado de read_file entra no contexto"
  - Assistant: "Chamada de ferramenta: write_file ""total * discount"""
  - Harness: "resultado de write_file: ""ok"""
  - Assistant: "Chamada de ferramenta: execute_bash npm run test"
  - Harness: "resultado de execute_bash: "testes passaram" "
  - Assistant: "Sucesso. O problema foi corrigido."
```

### Desenvolvendo um sistema de Clima com a API do Open-meteo
#### Prompt 01
```markdown
  Implemente um painel de clima no frontend e backend existente.

  O usuário deve poder digitar uma cidade e ver o clima atual.

  Para obter os dados, utilize a API Open-Meteo (gratuita, sem necessidade de API key):

  - Geocoding API: https://geocoding-api.open-meteo.com/v1/search (converter cidade em coordenadas)
  - Weather API: https://api.open-meteo.com/v1/forecast (obter dados do clima)

  O frontend deve buscar os dados somente do backend. Opcionalmente, o frontend pode tentar obter a localização do usuário pelo navegador (geolocation) e sugerir a cidade automaticamente. 

  Crie um endpoint no backend para o frontend consumir e exiba os dados no painel.
```
O que podemos dizer do prompt apresentado acima? Se voce tentar rodar ele no Claude, Codex e outros ele sim, vai rodar, mas qual será a qualidade que a LLM vai nos entregar? Vai ser bom? Vai ser ruim?
Analisando friamente e com base em algumas coisas que ja aprendemos esse prompt apresenta alguns problemas como:

  1. Requisitos de UI valos - Não definimos quais campos de clima, layout ou interações que devemos apresentar na interface.
  2. Sem direção técnica - Não especifica o contrato do endpoint, tratamento de erros, estamos de carregamento ou como a fronteira front/back deve funcionar.
  3. Sem restrições - a LLM pode escolher qualquer arquitetura, dependência, abstração ou fluxo, o que pode adicionar complexidade sem melhorar o resultado.
  4. Sem orientação do projeto - Sem regras, skills ou exemplos, a LLM depende principalmente dos dados de treinamento em vez de preferências prévias, padrões e convenções locais.

### Aplicando a Engenharia de Prompt
Um template de prompt reutilizável pode misturar Markdown e tags parecidas com XML para deixar a tarefa explícita.
```markdown
  <task>
    [Nome curto da funcionalidade]
  </task>

  <goal>
    [Uma ou duas frases, descrevendo o resultado para o usuário.]
  </goal>

  <requirements>
    Negócio:
    - [Capacidade principal 1]
    - [Capacidade principal 2]
    - [Capacidade principal 3]

    Arquitetura:
    - [Onda a funcionalidade deve ser implementada]
    - [Qual camada é dona de cada responsabilidade]
    - [Regra de integração, fluxo de dados ou fronteira de dependência]

    UI/UX:
    - [Tela / estado importante 1]
    - [Tela / estado importante 2]
    - [Interaçao ou feedback importante]
  </requirements>

  <api_contracts>
    API externas:
    - [Nome do serviço externo]: [endpoint ou capacidade]

    APIs de backend:
    - [MÉTODO] [caminho] - [propósito]
    - Resposta de sucesso: [formato ou fonte]
    - Respostas de erro: [status codes e significado]
  </api_contracts>

  <accepetance_criteria>
    - Dado [estado/contexto], quando [ação], então [resultado esperado].
    - Dado [estado/contexto], quando [ação], então [resultado esperado].
    - Dado [erro/caso de borda], quando [ação], então [resultado esperado].
  </accepetance_criteria>

  <constraints>
    - FAÇA: [decisão técnica ou de produto obrigatória]
    - NÃO FAÇA: [comportamento explicitamente proibido]
    - NUNCA: [fronteiras criticas que não podem ser violadasß]
  </constraints>
```

Fazendo melhorias no nosso primeiro prompt, para que se adeque ao template. Incrementando algumas coisas com UI, tratamento de erros, contratos.

```markdown
  <task>
    Painel de clima
  </task>

  <goal>
    Permitir que o usuario digite uma cidade no frontend e visualize o clima atual e a previsao dos proximos 7 dias dessa localidade. Os dados devem ser obtidos pelo backend a partir da API Open-Meteo.
  </goal>

  <requirements>
    Negocio:
    - Permitir que o usuario informe uma cidade para consulta do clima atual.
    - Exibir no painel as principais informacoes climaticas atuais da cidade encontrada.
    - Exibir a previsao de 7 dias com temperatura minima e maxima de cada dia.
    - Exibir velocidade do vento e indice UV junto aos dados climaticos.
    - Exibir sensacao termica, umidade relativa do ar, probabilidade de chuva e condicao do tempo com icone.
    - Opcionalmente sugerir uma cidade automaticamente usando a geolocalizacao do navegador.

    Arquitetura:
    - Implementar a funcionalidade no frontend e no backend existentes.
    - O backend deve ser responsavel por integrar com a Open-Meteo, converter cidade em coordenadas e buscar os dados climaticos.
    - O frontend deve consumir somente o endpoint do backend, sem chamar diretamente as APIs externas.

    UI/UX:
    - Exibir um campo de busca para o usuario digitar a cidade.
    - Exibir um painel com o clima atual apos uma consulta bem-sucedida.
    - Adotar uma estetica inspirada no app Weather da Apple, com fundo contextual, hierarquia visual forte, cards translucidos e tipografia limpa.
    - Aplicar um background dinamico em gradiente de acordo com a condicao do clima, como ceu limpo, nublado, chuva, tempestade ou noite.
    - Exibir velocidade do vento, indice UV, sensacao termica, umidade e probabilidade de chuva em area de destaque ou indicadores do painel.
    - Exibir a condicao do tempo com texto e icone correspondente.
    - Renderizar a previsao de 7 dias em uma visualizacao semelhante a um grafico, destacando temperaturas minimas e maximas.
    - Exibir a previsao de 7 dias como uma lista grafica horizontal ou vertical, com barras de amplitude entre temperatura minima e maxima.
    - Usar cores e icones para comunicar rapidamente condicao do tempo, chuva, UV, vento e variacao de temperatura.
    - Garantir layout responsivo com experiencia mobile-first.
    - Exibir feedback de carregamento, cidade nao encontrada ou erro na consulta.
  </requirements>

  <api_contracts>
    APIs externas:
    - Open-Meteo Geocoding API: https://geocoding-api.open-meteo.com/v1/search para converter cidade em coordenadas.
    - Open-Meteo Weather API: https://api.open-meteo.com/v1/forecast para obter dados atuais do clima, sensacao termica, umidade, velocidade do vento, indice UV, probabilidade de chuva, condicao do tempo e previsao diaria de 7 dias com temperaturas minima e maxima.

    APIs de backend:
    - GET /weather?city={cidade} - Buscar o clima atual e a previsao de 7 dias de uma cidade informada pelo usuario.
    - Resposta de sucesso: JSON contendo dados da cidade encontrada, informacoes atuais do clima, sensacao termica, umidade, velocidade do vento, indice UV, probabilidade de chuva, condicao do tempo com identificador para icone e previsao diaria de 7 dias com temperatura minima e maxima retornadas pela Open-Meteo.
    - Respostas de erro: 400 para cidade ausente ou invalida, 404 para cidade nao encontrada, 502 para falha na integracao com a Open-Meteo.
  </api_contracts>

  <acceptance_criteria>
    - Dado que o usuario esta no painel de clima, quando digitar uma cidade valida e enviar a busca, entao o sistema deve exibir o clima atual da cidade.
    - Dado que a consulta retornar dados validos, quando o painel for renderizado, entao o sistema deve exibir velocidade do vento, indice UV, sensacao termica, umidade e probabilidade de chuva.
    - Dado que a consulta retornar a condicao do tempo, quando o painel for renderizado, entao o sistema deve exibir um texto e um icone correspondente a essa condicao.
    - Dado que o usuario pesquisou uma cidade valida, quando os dados forem carregados, entao o sistema deve exibir um grafico com a previsao de 7 dias e as temperaturas minima e maxima de cada dia.
    - Dado que a cidade informada existe, quando o frontend buscar os dados, entao a requisicao deve ser feita ao backend e o backend deve consultar a Open-Meteo.
    - Dado que a cidade nao for encontrada ou ocorrer erro na API externa, quando o usuario fizer a busca, entao o frontend deve exibir uma mensagem de erro clara.
  </acceptance_criteria>

  <constraints>
    - FAÇA: criar um endpoint no backend para o frontend consumir.
    - FAÇA: utilizar a API Open-Meteo sem API key para geocodificacao e dados climaticos.
    - FAÇA: solicitar na Weather API os campos necessarios para sensacao termica, umidade, velocidade do vento, indice UV, probabilidade de chuva, condicao do tempo e temperaturas minima e maxima diarias.
    - FAÇA: mapear os codigos de condicao do tempo da Open-Meteo para textos e icones compreensiveis no frontend.
    - FAÇA: usar a estetica da Apple Weather como referencia de qualidade visual, sem copiar marca, assets proprietarios ou identidade visual oficial.
    - FAÇA: variar o gradiente de fundo conforme a condicao climatica retornada pela API.
    - NÃO FAÇA: expor chamadas diretas do frontend para as APIs externas da Open-Meteo.
    - NUNCA: depender de chave de API ou servico pago para obter os dados de clima.
  </constraints>
```

## Aula 02 - Engenharia de Contexto e Harness, Regras, Skills e MCPs
Para **confiar em agentes de codificação** e permitir que eles trabalhem com menos supervisão, precisamos de formas de **aumentar nossas confiança** no resultado deles.

**ENGENHARIA DE CONTEXTO E HARNESS** existe para orientar a LLM com a informação certa, na quantidade certa, no momento certo, além de permitir a interação com sensores que criam um ciclo de feedback capax de autocorrigir o máximo possível antes que os problemas cheguem até nós.

### Arquitetura do Harness

![alt text](template/img/engenharia-harness.png)

**Relembrando brevemente o que é o HARNESS**: nada mais é que a ferramenta, exemplo Gemini, ClaudeCode, Copilot entre outros. O conceito de AGENTE é sempre um MODELO (cerebro) + o Harness da empresa, ou seja, a caixa de ferramentas que aquela empresa usa em seu modelo, vale ressaltar que o modelo é STATELESS - sozinho nao faz nada, apenas te responde. O Harness são as ferramentas que faz a diferença para o modelo.
Hoje estamos conhecendo um conceito novo em que o HARNESS é dividido em duas camadas:
  - PROVIDER HARNESS - é a camada mais interna, ou seja, são os códigos e ferramentas ligados direto ao modelo que faz com que ele seja uma ferramenta completa. Um exemplo de PROVIDER HARNESS foi o código vazado do ClaudeCode, então isso significa que a Anthropic não sabenada sobre voce e nem sobre o seu projeto, o que nos leva a segunda camada e mais externa,
  - USER HARNESS - Esta é a camada externa à LLM, composta por todos os guias (guides) e sensores (sensors) que configuramos para que a LLM compreenda o contexto específico do nosso projeto. Isso inclui as diretrizes que implementamos, como habilidades (skills), regras de padrões de código (code standards), estrutura de pastas, boas práticas, entre outras configurações que personalizam a atuação do agente.

### Feedforward e Feedback
O Objetivo é antecipar saídas indesejadas e tentar preveni-las, junto ao sensores que permitem ao agente se autocorrigir

  * Guias - Antecipam o comportamento do agente e direcionam sua ação antes que ele atue, aumentando a chande de um bom resultado na primeira tentativa.
    - Informações básicas como comandos, portas e dependências;
    - Padrões de código;
    - Estrutura de pastas;
    - Blueprints de design e arquitetura;
    - Boas práticas;
    - Anti-patterns;

  * Sensores - Observam o resultado depois que oa gente atua e ajudam na autocorreção. Eles funcionam melhor quando produzem sinal amigáveis a LLM, como mensagens customizadas de linter como instruções claras de reparo.
    - Testes automatizados;
    - Compiladores e transpiladores;
    - Linters;
    - Navegador;
    - Logs;
    - Banco de dados;

![Exemplo de contexto e harness](template/img/engenharia-contexto-harness.png)

### Regras (RULES)

A ideia de Rules é como se fosse os guardrails (famosos cercadinhos) quando estamos lidando com as LLMs, para que a gente consiga ter mais confiança no output final, precisamos garantir uma série de coisas pré execução da LLM, ou seja, quando queremos algumas especificações e que a IA não saia fazendo coisas da "cabeça" dela, essa série de guardrails, ou cercadinhos faz com que ela siga a risca e sempre tenha uma referência, ou para não fazer DEMAIS ou fazer DE MENOS.
As rules fazem parte da memória de longo prazo da LLM e representam um conjunto menor de instruções que deve sempre ser incluído na janela de contexto do prompt

Exemplo de AGENTS.md / CLAUDE.md
```markdown
  ## Ambiente de Execução

  - Aplicação: http://localhost:3000
  - Banco de dados: PostgreSQL em localhost:5432
  - Fila: Redis em localhost:6379

  ## Comandos

  ```bash
    # Desenvolvimento
    npm run dev           # Inicia todos os servidores dev (frontend + backend via Turbo)
    npm run build         # Compila todos os workspaces

    # Qualidade 
    npm run lint          # Formata o código
    npm run typecheck     # Verifica tipos com tsc
    npm run format        # Formata os arquivos
    npm run test          # Executa testes (Vitest)

    # Banco de dados
    docker compose up -d  # Inicia serviços (PostegreSQL + extras opicionais)
    npm run db:generate   # Gera migrations do Drizzle
    npm run db:migrate    # Aplica as migrations

    # Atalhos do Makefile
    make check            # Executa format + lint-fix + typecheck + test
    make commit           # Executa checks + git add + opencommit
    make clean            # remove node_modules, artefatos e caches

    ...
  ```
```

Para que o arquivo não fique com uma quantidade muito grande de linhas podemos refinar e fazer o exemplo abaixo mais sucinto.

#### Referência de Regras
Você pode definir regras onde quiser e fazer a referencia a partir do arquivo principal, exemplo o AGENTES.md
```markdown
  ...

  Regras podem ficar em qualquer lugar do repositório.
  Mantenha-as perto do domínio que descrevem e referencie-as neste arquivo principal.

  Carregue esses arquivos de regras antes de fazer mudanças:

  - @docs/code-standards.md
  - @docs/database.md
  - @docs/tests.md
  - @docs/http.md
  - @docs/anti-patterns.md
  - @docs/ddd.md
  - @docs/security.md
  - @docs/git.md
  - @docs/frontend.md
  - @docs/observability.md
```

Quando você aplica e mantem um bom set de rules, você consegue garantir facilmente um bom code quality do teu projeto. Quando juntamos tudo em relação a um bom Tooling no seu projeto, exemplo um bom linting, outra boa prática é fornecer os comandos do projeto disponiveis no AGENTS.md e também é importante reforçarmos o comportamento da LLM - "Sempre que finalizar uma tarefa, você deve garantir que o lint e os testes estejam passando", "Sempre que fechar uma tarefa, faça commit dessa maneira "xpto" " - assim se o projeto tem um bom set de rules, tooling forte (lint, typecheck, teste, padrão de arquitetura) e está colocando as coisas nos devidos lugares, o seu padrão de código resultante sera muito bom.

Como falado acima, essa é a parte do "USER HARNESS" e esse set deve ser algo vivo, sempre tendo manutenções periódicas, para que sempre fique afiado para que esteja 100% em relação ao seu projeto

#### Dividindo regras em diversos arquivos - Exemplo 03
Voce pode dividir regras em arquivos diferentes para melhorar a legibilidade e a manutenção.

Vamos trabalhar como .claude/rules primeiro para termos ideia de como funciona e depois vamos aprimorando os nossos conhecimentos e vamos migrar essas rules para um novo formato, novo padrão, mais usado e mais moderno que são as SKILLS.

OBS: Exemplos estão em @template/.claude/rules

Um ponto muito importante e que precisamos sempre ficar atentos é que como toda regra é inserida na janela de contexto, por exemplo no caso que viemos na pasta @template/.claude/rules/react.md, ela é específica para o front, mas também sera carregada no seu sistem prompt, porque toda rule é mergeada e injetada no seu system prompt + tudo que colocar no AGENTS, ou seja, independente se você estiver fazendo uma tarefa de backend, essa rule de frontend também será injetada no prompt. E aqui começamos a ver os problemas das rules.

Para deixar claro **TODA REGRA É INSERIDA NA JANELA DE CONTEXTO**.

Apos rodarmos o novo exemplo, pudemos ver que apenas as RULES não fazem milagres. Precisamos também implementar o AGENTS/CLAUDE.md - Exemplo 04

Obs: é uma boa prática ter CLAUDE.md recursivo, exemplo, um no frontend e outro no backend, a maioria dos HARNESS faz essa leitura recursiva. Para projetos pequenos, não tem tanta necessidade ou por exemplo, meu back e meu front é em typescript, ou seja, é a mesma linguagem - MENOS É MAIS - porem, se voce analisar e vê que com o aumento do projeto, esta começando a bagunçar algumas coisas, ai sim faz sentido separar em mais AGENTS/CLAUDE.md

### Skills - Exemplo 05
As Skills sao muito parecidas com as regras (rules), com a diferença principal de que podem ser carregadas dinamicamente via "lazy loading" quando a LLM determina que são necessárias. Com o surgimento das skills, certa de 80% das rules foram substituídos.

Esse novo padrão de Skills foi introduzido pela Anthropic no ano passado, por volta de Out/2025, antes com o surgimento de diversas variantes para as LLMs, rules, skills, commands e outros, tudo parecia muito igual e acabava por bagunçar a cabeça dos usuários. Hoje não precisamos mais usar o commands devido ao novo padrão das skills.
No padrão da Rules como foi mostrado, temos apenas um arquivo markdown com tudo escrito nele e esse arquivo é sempre injetado no system prompt. LEMBRE-SE SEMPRE DISSO. 

As três principais mudanças que foram feitas nas Skills que a tornou melhor, mais otimizada e o mais importante REUTILIZADA:
  1. Transformaram esse padrão para ao inves de ser um único arquivo, para ser uma pasta, um diretório, ou seja, uma skill é uma pasta toda e por obrigatóriedade deve conter dentro dela um arquivo SKILL.md, e pensando bem qual a vantagem disso? - A vantagem é que podemos ter varios arquivos dentro dessa pasta, por exemplo templates, scripts e outras referencias, então esse padrão das Skills ficaram **self contained**, ou seja, tudo esta ali dentro e auto contido.
  2. Todos os HARNESS, ou a maior parte dos HARNESS implementaram as Skills da mesma forma - menos a anthropic - para todos as skills vivem em um .agents/skills, agora no ClaudeCode .claude/skills.
  3. O consumo de contexto dentro do seu HARNESS, diferente da rules as Skills não são carregadas por inteiro no seu System Prompt, o que é carregado é algo que chamamos de "FRONTMATTER" como se fosse o cabeçalho da skill e é ele que é carregado no Harness e assim ele passa a entender que tem uma skill para determinada coisa e que pode usar sempre que precisar.


![Exemplo de skills](template/img/skills.png)

#### Sequência de Carregamento das Skills
Apenas o nivel 1 é carregado na janela de contexto; os outros dois níveis são carregados sob demanda conforme a skill é usada.

**OBS: aqui vale ressaltar um ponto de suma importância, os HARNESS dizem que não precisamos dizer quais skills queremos carregar em um prompt, ele dizem que o MODELO é inteligente o suficiente para carregar a skill. AI que vem a pegadinha, porque os modelos não estão totalmente treinados para carregar skills. SKILLS assim como RULES é um padrão do HARNESS e não do MODELO. A LLM não faz ideia do que é uma SKILL.**
Na prática a melhor coisa é:
  1. Ou você referencia no prompt a skill que você deseja carregar;
  2. Ou no seu AGENTS.md você cria um mapa dizendo: "é obrigatório que voce carregue essas skills: ..."

OBS: por via das dúvidas faça os dois!. 

![Sequencia de carregamento de skills no contexto](template/img/sequencia-carregamento-skill.png)

#### Frontmatter
Frontmatter é o cabeçalho da skill, e só ele é injetado na janela de contexto, permitindo que a LLM saiba que pode solicitar o carregamento completo da skill.

Exemplo de frontmatter:

```markdown
---
name: docx
description: "Use esta skill quando o usuário quiser criar, ler, editar ou manipular documentos Word (arquivos .docx). Gatilhos incluem: menção a 'Word doc', 'documento Word', '.docx', ou pedidos para produzir documentos profissionais com sumário, títulos, números de páginas, ou papel timbrado. Também use ao extrair ou reorganizar conteúdo de .docx, inserir ou substituir imagens, fazer busca e substituição, trabalhar com alterações/comentários, ou converter conteúdo em um documento Word polido."
licence: Proprietário. LICENSE.txt tem os termos completos
---
```


Exemplo de estrutura da Skill

![exemplo de estrutura de pastas da skill](template/img/estrutura-pastas-skill.png)

OBS: como uma skill também pode incluir arquivos de código que serão executados pelo harness, tenha cuidado com **segurnaça** e **privacidade dos dados**.

### RULES vs. SKILLS - Quanto usar cada

![tabela comparativa de skill vs rules](template/img/rules-vs-skills-comparativo.png)

O que vale a pena relembrar e memorizar, Rules é usada para regras do projeto, guardrails do projeto, algo que deve ser sempre carregado para que a LLM siga a risca. Skills podem ser usadas como guardrails também, devemos usar como guardrails para coisas sobre demanda, mas também pode ser usada para processos especificos, por exemplo padrão de criação de components react. O bacana da skill é que serve não so para substituir uma Rule que voce quer sempre ter esse guia, mas também serve para determinar processos.

ENTÃO PARA QUE EU USO RULES? As rules devem ser usadas para regras globais do projeto, regras que sempre devem estar no system prompt e são importantissimas.

[Repositório de Skills curadas e atualizadas com frequencia](https://github.com/pedronauck/skills)

## Aula 03 - MCP e Spec-Driven Development: Fase de Planejamento - Transformar intenções em specs, planos, restrições e tarefas prontas para execução.

### MCP - Model Context Protocol ou Protocolo de Contexto de Modelo
![mcp](template/img/mpc.png)

MCP é um padrão aberto, feito pela Anthropic em 24 que padroniza como modelos de linguagens se conectam com fontes externas de dados, ferramentas e API. A maior dor que o MCP quis resolver é a manuipulação e uso de tools, então recaptulando um pouco da primeira aula que vimos sobre tool - que é a maneira que provemos um dado para que a LLM ela tenha acessa a uma ferramenta, ou conexões externas - e o GRANDE PROBLEMA que tinhamos antes do MCP é que não tinhamos uma maneira de agrupar todas as tools. Pense numa integração do Gmail, quero que a LLM tenha acesso ao meu GMAIL, pense em quantas tools seria necessárias?
  - 1. Ler email;
  - 2. Escrever email;
  - 3. Ver calendário;
  ...

Agora imagine ter que disponibilizar cada tool em um lugar, pense em varias mesmo, 20, 30, 100. Então a ideia do MCP veio para ser um guarda-chuva e de prover isso em apenas um ponto de integração. E para que isso acontecesse eles criaram essa arquitetura onde voce tem básicamente 3 componentes:

![components-mcp](template/img/components-mcp.png)

Quando falamos de Server MCP tem duas maneiras de transportes que configuramos, quando estamos montando o JSON do MCP temos alguns Types, que pode ser local ou remote, mas o que precisamos entender é que temos dois tipos de transporte, um que pode ser usado para processos locais, ou seja, qualquer processo que escreva em nossa maquina devemos ter a caracteristica de STDIO e o segundo é para quando temos um MCP que queremos disponibilizar de forma remota atraves de uma URL, utilizamos ai o Streamable, exemplo mcp do linear, playwright e alguns outros.

![transporte-mcp](template/img/mecanismos-mcp-transporte.png)

Para implementarmos um MCP é a coisa mais trivial do mundo

**Exemplo padrão STDIO**

![mcp-com-stdio](template/img/mcp-stdio.png)

**Exemplo padrão Stream**

![mcp-com-stream](template/img/mcp-stream.png)

MCP está tão em alta, que até mesmo a SalesForce, uma empresa gigantesca e global, está criando MCPs de todos os seus produtos para linkarmos esses produtos ao nosso harness, por isso é importante criarmos MCPs para disponibilizarmos aos nossos clientes internos e externos.

OBS: Vale ressaltar que nem tudo precisa de MCP, tem muitos comandos de CLI por exemplo de Kubernates, aws que podem resolver bem o problema, porque devemos lembrar que o MCP é custoso, ele aumenta contexto, é pesado e muitas vezes uma boa CLI ja vai resolver a maioria dos nossos problemas, então é um ponto para lembrarmos que não existe bala de prata para tudo.

## Plain MODE

Quem esta familiarizado em usar o Plain Mode? O Plain Mode é um mode dentro dos Harness, ou da maioria ja tem embutido isso dentro deles, e o que faz? Antes de sair fazendo as coisas, ele gera um documento, ou um plano para executar a tarfa passada, esse Plan Mode faz com que o Harness não comece imediatamente uma tarefa, mas sim explere mais sobre ela, questiona mais, pensa mais, planeja mais antes de entregar o resultado. Podemos fazer isso na mão, usarmos uma skill para induzir o Harness a fazer primeiro um planejamento e forneça um documento e com isso ja vamos caminhando ao SDD.

O exemplo_06 vamos implementar utilizando o Plain Mode junto ao Claude Code -> olhar também o AGENTS.md que adicionamos um step obrigatório.

## Agentes de Planejamento (Negócio, Design e Arquitetura de Tarefas)
Quando as tarefas passam a ser médias, não coisas mega simples que podemos usar um prompt simples para resolver, ou algo um pouquinho maior que vai mexer num front, num back que podemos usar o PLAIN MODE, porém quando começamos a entrar em algo maior, especificações mais complexas ai começamos a entrar no famoso SPEC DRIVEN, onde as especificações ditam a tarefa e não mais um prompt apenas. Aqui produzimos diversas especificações (SPECs), porque precisamos quebrar mais, detalhar mais, orquestrar essas especificações de uma certa maneira.

### PRD - Product Requirements Document - Foco no negócio
Então podemos garantir que todo o processo de Spec Driven sempre vai partir de uma especificação de requisitos, ou seja de um PRD (Product Requirements Document) e aqui que percebemos a primeira conversão, isso fará parte de um processo que chamará "criar_prd" e o produto desse processo será o "PRD" em si. Agora será que criar o prd é algo facil? A Ia vai pegar o prompt e já vai fazer?
Aqui que começa a jogada, nosso prompt base, passará por um agente de criação de PRD com todas as especificações necessárias para criarmos um agente especialista e o output vai ser o PRD.

### TECH SPEC - Especificação técnica - Foco na tecnologia
Como segunda etapa temos a criação da especificação tecnica com base no PRD criado, nessa etapa vamos focar para que nessa etapa seja estritamente relacionada com o negócio, aqui vale um parentesis que dependendo do nível organizacional da empresa nessa etapa podemos ter pessoas especificas que lidam apenas com especificações técnicas. Então essa etapa fica responsável por criar essa techspec e para isso vamos criar um novo agente para realizar essa operação chamado "criar_techspec"

### Decomposição em TASKs - CRIAR TASKS - Foco é na divisão de tarefas
Agora nessa etapa, tem como objetivo pegar o que foi levantado na etapa de Techspec e decompor em tarefas menores, muito semelhante ao que fazemos nas reuniões de refinamento, essa etapa pode parecer muito simples, mas é muito importante. A ideia dessa etapa é que seja possível segmentar essas tarefas e o output desse agente será varias tarefas menores, ou seja, aqui é como se fosse a quebra do épico em varias tasks

![alt text](template/img/sdd-parte1.png)

Qual a sacada de tudo isso que acabamos de ver, é que com base nisso, vamos tirar a foram simples de fazer prompts e agora na hora de fazermos a execução vamos passar o PRD, a TECHSPEC e vamos passar isoladamente cada TASK.
Então podemos falar que a ideia de Spec Driven é essa, pegar um desenvolvimento de varias etapas, vamos converter isso em varias etapas diferentes e pegar um problema grande e divido ele em problemas menores, porem sempre devo manter no contexto o PRD e TECHSPEC para cada nova tarefa, porque eles dão a base de conhecimento enquanto a tarefa é o passo a passo.
Essa parte podemos chamar de mid-term memory, diferente das memórias de longo e curto prazo.