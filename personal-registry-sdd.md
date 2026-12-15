# Personal Registry — Software Design Document (SDD)

**Versão:** 1.0 | **Status:** aprovado para implementação | **Escopo:** V1

## 1. Objetivo

Criar uma integração customizada para Home Assistant que centralize informações pessoais e patrimoniais em registros livres de chave e valor, com múltiplos links externos por informação. Substituir tabelas Markdown estáticas por um painel administrativo responsivo. Priorizar simplicidade, consulta rápida, cópia de valores e manutenção sem YAML.

## 2. Identificação e stack

- Nome: Personal Registry.
- Repositório: `ha-personal-registry`.
- Domínio: `personal_registry`.
- Backend: Python, APIs nativas do Home Assistant.
- Frontend: TypeScript + Lit, bundle local, sem CDN.
- Persistência: `homeassistant.helpers.storage.Store`.
- Instalação: HACS, categoria Integration; Config Flow sem credenciais adicionais.
- Idiomas: português brasileiro e inglês, conforme idioma do HA.
- Instância única por instalação do HA.

## 3. Escopo funcional

| ID | Requisito |
|---|---|
| RF01 | Criar, consultar, editar e excluir registros. |
| RF02 | Três categorias fixas: pessoas (`person`), veículos (`vehicle`), imóveis (`property`). |
| RF03 | Criar, editar, excluir e reordenar campos livres. |
| RF04 | Múltiplos links nomeados por campo; adicionar, editar, excluir e reordenar links. |
| RF05 | Ordenação manual de registros por categoria e alternativa alfabética. |
| RF06 | Copiar valores integrais, preservando zeros e quebras de linha. |
| RF07 | Abrir links externos em nova aba. |
| RF08 | Expandir/recolher cards e lembrar último estado. |
| RF09 | Pesquisar nome, descrição, chaves e valores não sensíveis na categoria atual. |
| RF10 | Ocultar e revelar individualmente campos sensíveis. |
| RF11 | Vincular opcionalmente pessoas a `person.*`. |
| RF12 | Importar e exportar JSON completo. |
| RF13 | Confirmar exclusões definitivas. |
| RF14 | Suportar temas claro/escuro e dispositivos móveis. |
| RF15 | Duplicar registros. |
| RF16 | Sugerir chaves existentes na mesma categoria, sem restringir texto livre. |
| RF17 | Expor quatro sensores de contagem. |
| RF18 | Restringir painel e operações de dados a administradores. |

Não há campos específicos obrigatórios por categoria, como CPF, placa ou inscrição municipal. Esses são exemplos de chaves livres, não propriedades do schema.

## 4. Modelo de dados

### 4.1 Record

| Campo | Tipo | Regra |
|---|---|---|
| id | UUID string | Gerado pelo backend, imutável |
| name | string | Obrigatório, não vazio |
| category | enum | person, vehicle, property |
| description | string | Opcional, padrão vazio |
| icon | string/null | Ícone MDI opcional |
| image_url | string/null | Imagem opcional |
| person_entity_id | string/null | Somente categoria person |
| fields | Field[] | Padrão [] |
| order | integer | Ordem manual na categoria |
| created_at | string | ISO 8601 UTC, automático |
| updated_at | string | ISO 8601 UTC, automático |

### 4.2 Field

| Campo | Tipo | Regra |
|---|---|---|
| id | UUID string | Identidade estável |
| key | string | Obrigatória, não vazia |
| value | string | Padrão vazio, texto multilinha |
| sensitive | boolean | Padrão false |
| links | Link[] | Padrão [] |
| order | integer | Ordem dentro do registro |

Campos podem conter apenas links. Não converter valores em números, datas ou booleanos. Chaves repetidas são permitidas; IDs, e não nomes, identificam elementos.

### 4.3 Link

| Campo | Tipo | Regra |
|---|---|---|
| id | UUID string | Identidade estável |
| name | string | Obrigatório |
| url | string | URL absoluta HTTP ou HTTPS |

A ordem dos links é a ordem do array. Não fazer download, upload, preview remoto ou requisições de validação de disponibilidade no backend.

### 4.4 Exemplo de exportação (dados fictícios)

```json
{
  "schema_version": 1,
  "records": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "Veículo exemplo",
      "category": "vehicle",
      "description": "",
      "icon": "mdi:car",
      "image_url": null,
      "person_entity_id": null,
      "order": 0,
      "created_at": "2026-12-15T00:00:00Z",
      "updated_at": "2026-12-15T00:00:00Z",
      "fields": [
        {
          "id": "550e8400-e29b-41d4-a716-446655440001",
          "key": "Renavam",
          "value": "01234567890",
          "sensitive": true,
          "order": 0,
          "links": []
        },
        {
          "id": "550e8400-e29b-41d4-a716-446655440002",
          "key": "Seguro",
          "value": "Seguradora: Exemplo\nVigência: 01/01/2027",
          "sensitive": false,
          "order": 1,
          "links": [
            {
              "id": "550e8400-e29b-41d4-a716-446655440003",
              "name": "Apólice",
              "url": "https://example.com/apolice.pdf"
            }
          ]
        }
      ]
    }
  ]
}
```

## 5. UX e painel

Registrar painel na sidebar, com ícone `mdi:card-account-details-outline`, título Personal Registry e acesso administrativo. Usar componentes e variáveis de tema compatíveis com HA. Não depender de componentes internos instáveis sem necessidade.

### 5.1 Tela principal

- Abas Pessoas, Veículos e Imóveis, com contagem por categoria.
- Barra de busca, seletor de ordenação, botão Novo registro e menu de importação/exportação.
- Cards com nome, foto ou ícone, descrição opcional, expandir/recolher e menu editar/duplicar/excluir.
- Informações em linhas chave-valor, links abaixo do valor, ações de copiar e revelar quando aplicável.
- Desktop: apresentação tabular flexível; mobile: chave acima do valor quando necessário, sem scroll horizontal.
- Textos longos devem quebrar linha; valores multilinha preservam formatação.
- Estados de carregamento, lista vazia, erro e confirmação de sucesso; mensagens traduzidas.
- Acessibilidade: foco visível, rótulos para ícones, teclado e alternativa a drag and drop.

```text
Personal Registry                         [+ Novo] [⋮]
[Pessoas] [Veículos] [Imóveis]
[Pesquisar...]                  [Ordem manual ▾]
┌──────────────────────────────────────────────┐
│ 🚗 Veículo exemplo                    [⋮] [⌃] │
│ Ano          2016                      [Copiar]│
│ Renavam      •••••••••••              [Mostrar]│
│ Seguro       Seguradora: Exemplo       [Copiar]│
│              Apólice ↗                        │
└──────────────────────────────────────────────┘
```

### 5.2 Edição

Formulário de nome, categoria, descrição, ícone, imagem e vínculo opcional. Lista editável de campos com chave (autocomplete livre), valor multilinha, flag sensível e lista de links. Permitir adicionar, remover e mover itens. Salvar o registro completo em uma única operação. Cancelar não persiste alterações; avisar ao sair com alterações pendentes. Manter formulário em caso de erro.

### 5.3 Sugestões de chaves

Derivar das chaves já cadastradas na categoria selecionada. Remover duplicatas por comparação case-insensitive e espaços periféricos; apresentar em ordem alfabética. Filtrar conforme digitação. Não sugerir valores nem criar templates. Sugestões não impedem chaves novas.

### 5.4 Duplicação

Criar rascunho independente com nome sugerido `Nome (cópia)`, mesma categoria, descrição, ícone, imagem, campos, flags e links. Copiar valores, inclusive sensíveis, com aviso no formulário; não revelar automaticamente. Limpar vínculo `person_entity_id` para evitar associação involuntária. Ao salvar, gerar novos UUIDs para registro, campos e links, novas datas e posição ao final da categoria. Cancelar não cria registro.

### 5.5 Ordenação e preferências

Modo manual padrão; drag and drop ou botões de mover, com persistência no Store. Modo alfabético por nome, com comparação locale-aware e desempate estável por ID. Alternar modos não altera a ordem manual. Desabilitar reordenação de registros enquanto houver filtro de pesquisa ou modo alfabético ativo. Reordenar campos dentro da edição.

Guardar estado expandido/recolhido por UUID, categoria selecionada e modo de ordenação por usuário e instalação no armazenamento local do navegador. Não guardar valores, links, buscas ou estado de revelação. Cards novos inicialmente recolhidos. Preferências não precisam sincronizar entre dispositivos.

### 5.6 Pessoas

Seletor de entidades `person.*` acessíveis no HA. Permitir cadastro sem vínculo. Nome personalizado obrigatório tem prioridade; ao selecionar entidade, preencher nome se vazio. Imagem personalizada tem prioridade sobre `entity_picture`; ícone é fallback. Alterações de foto na entidade são refletidas na visualização. Não modificar entidades, não criar registros automaticamente e não excluir registro quando entidade desaparecer. Exibir indicação de vínculo indisponível, permitindo desvincular ou selecionar outra entidade.

## 6. Segurança e privacidade

- Painel com `require_admin` e autorização administrativa no backend para **todos** os comandos, inclusive leitura e exportação. Não confiar na UI como controle de acesso.
- Usar sessão autenticada e WebSocket nativo do HA. Nenhuma API pública adicional.
- Campo sensível oculto por padrão, revelação individual, botão de cópia habilitado somente após revelar. Ocultar novamente ao recolher card, trocar categoria, sair da tela ou recarregar. Na edição, valores sensíveis também devem iniciar mascarados.
- Links de campos sensíveis ficam ocultos até revelação. Busca não usa valores nem URLs sensíveis.
- Mascaramento é proteção visual, não criptografia nem isolamento contra um administrador com acesso à API. Dados podem estar na memória do frontend autenticado.
- Store e exportações contêm texto puro. Alertar antes de exportar; proteger backups e diretório de configuração. Não recomendar guardar senhas de acesso ou chaves privadas como alternativa a um cofre de segredos.
- Nunca incluir valores, URLs privadas, conteúdo importado ou exportado nos logs, mensagens de erro, telemetria, eventos públicos, sensores ou fixtures de testes.
- Renderizar como texto escapado; não usar HTML arbitrário. Validar URLs com parser, aceitar HTTP/HTTPS, rejeitar credenciais embutidas e esquemas perigosos. Links com `target="_blank"` e `rel="noopener noreferrer"`. Imagens personalizadas: HTTP/HTTPS ou caminhos locais autorizados do HA; não buscar no backend. Informar que imagens remotas podem gerar requisições do navegador.
- Exclusão definitiva com confirmação nominal do registro; sem lixeira. Remoções de campos/links na edição são efetivadas apenas ao salvar.

## 7. Persistência e consistência

Usar `Store(hass, 1, "personal_registry")`, arquivo gerenciado em `.storage/personal_registry`. Payload interno: `{"records": []}`; versão do armazenamento é controlada pelo envelope nativo do Store. `schema_version` pertence ao formato de exportação, não ao envelope interno.

Carregar uma vez na inicialização. Ausência de arquivo significa coleção vazia; erro de leitura ou schema inválido não deve resultar em sobrescrita silenciosa. Usar lock assíncrono para mutações, validar uma cópia candidata, persistir com `async_save`, publicar estado e atualizar sensores somente após sucesso. Falha mantém estado anterior e retorna erro. Não fazer I/O bloqueante no event loop.

Manter ordem manual normalizada por categoria e ordem de campos por registro. Mudar categoria move registro ao final da categoria de destino e exige remover vínculo incompatível. Preservar IDs existentes em edições; gerar IDs para novos elementos. Atualizar timestamps no backend. Usar `updated_at` esperado nas edições/exclusões para detectar conflito de edição; retornar erro de conflito e orientar recarregamento. Migrações futuras explícitas, testadas, sem reset automático.

## 8. Importação e exportação

Exportar JSON UTF-8 com `schema_version: 1` e todos os registros, inclusive dados sensíveis, IDs, datas, links e ordenação. Nome `personal_registry_YYYY-MM-DD.json`. Download pelo navegador após aviso de texto puro. Não incluir preferências locais nem estado de revelação.

Importar arquivo JSON local pelo painel, com seleção de modo e resumo antes da confirmação:

- **Mesclar (padrão):** adicionar IDs novos e substituir integralmente registros com mesmo UUID. Não deduplicar por nome. Preservar registros ausentes do arquivo. Novos registros entram ao final da categoria respeitando ordem relativa do arquivo; registros existentes mantêm posição quando categoria não muda.
- **Substituir:** trocar toda a coleção, inclusive se vazia; confirmação explícita destacando perda dos registros atuais. Respeitar ordem do arquivo.

Validar integralmente versão, tipos, UUIDs, duplicidades de IDs, categorias, datas, URLs e vínculos antes de persistir. Entidade de pessoa inexistente pode ser importada como vínculo indisponível. Rejeitar versões desconhecidas. Operação atômica: nenhum dado parcial em caso de erro. Exibir contagens de adicionados, atualizados e removidos, sem valores pessoais. Oferecer exportação antes de substituir. Limitar arquivo a 5 MiB como padrão inicial e respeitar limites do WebSocket do HA.

## 9. API WebSocket

Todos os comandos exigem administrador. Usar schemas de validação compatíveis com HA e respostas nativas de sucesso/erro. Os nomes abaixo são contratos da integração; o agente deve adequar o registro dos handlers à versão suportada do HA.

| Comando (`personal_registry/`) | Entrada | Resultado |
|---|---|---|
| list | category opcional | records |
| get | id | record |
| create | record sem ID/datas de servidor | record criado |
| update | id, record completo, expected_updated_at | record atualizado |
| delete | id, expected_updated_at | confirmação |
| reorder | category, record_ids (lista completa) | ordem persistida |
| import | mode, data | contagens da operação |
| export | nenhuma | documento de exportação |

`create` também atende duplicação; campos e links novos podem omitir IDs. `update` preserva IDs pertencentes ao registro, rejeitando IDs indevidos ou duplicados. Não criar endpoints separados para campos/links. `reorder` valida que a lista contém exatamente os registros atuais da categoria, sem duplicatas. Erros estáveis: `invalid_data`, `not_found`, `conflict`, `unsupported_version`, `storage_error`; usar erro nativo de autorização quando disponível. Não ecoar payloads inválidos.

Após mutações, atualizar a lista no painel; ao retornar à tela, recarregar. Não exigir sincronização em tempo real entre abas na V1.

## 10. Sensores

| Entity ID sugerido | Estado |
|---|---|
| sensor.personal_registry_people | Total de pessoas |
| sensor.personal_registry_vehicles | Total de veículos |
| sensor.personal_registry_properties | Total de imóveis |
| sensor.personal_registry_total | Total geral |

IDs efetivos podem ser ajustados pelo HA. Usar unique IDs estáveis e agrupar em dispositivo lógico Personal Registry. Estados inteiros, sem polling, atualização após persistência bem-sucedida e carregamento inicial. Nenhum atributo com dados pessoais. Contagens podem aparecer no Recorder e para usuários com acesso às entidades; isso é intencional. Não criar entidade por registro.

## 11. Arquitetura

```mermaid
flowchart TD
  UI[Custom Panel - Lit] --> WS[WebSocket API - admin]
  WS --> M[Registry Manager]
  M --> S[HA Store]
  M --> C[Coordinator / listeners]
  C --> E[4 sensores]
  UI --> P[Preferências locais sem dados pessoais]
```

Separar modelos/validação, persistência, regras de negócio, transporte e frontend. Manager é a única camada que altera coleção. Usar coordinator sem polling ou dispatcher/listeners equivalentes. Registrar handlers WebSocket uma vez por processo e resolver manager ativo pelo config entry. Config Flow impede instância duplicada. Setup carrega Store antes de expor operações; unload remove painel e listeners/plataformas e torna handlers inativos quando não houver instância. Não apagar registros em reload/unload. Definir remoção explícita da integração como remoção do Store, documentando a necessidade de exportar antes; nunca remover dados por falha de setup.

### Estrutura sugerida

```text
ha-personal-registry/
├── custom_components/personal_registry/
│   ├── __init__.py
│   ├── manifest.json
│   ├── config_flow.py
│   ├── const.py
│   ├── models.py
│   ├── storage.py
│   ├── manager.py
│   ├── coordinator.py
│   ├── websocket.py
│   ├── sensor.py
│   ├── panel.py
│   ├── strings.json
│   ├── translations/{en,pt-BR}.json
│   └── frontend/personal-registry.js
├── frontend/
│   ├── src/{components,views,services,translations,types}/
│   ├── package.json
│   └── tsconfig.json
├── tests/
├── .github/workflows/
├── hacs.json
├── README.md
└── LICENSE
```

O agente deve verificar APIs atuais de registro de painel, recursos estáticos, Store, Config Flow e sensores na versão de HA escolhida. Declarar versão mínima efetivamente testada no HACS/README. Bundle compilado deve estar presente na distribuição HACS; não exigir Node.js no HA do usuário. Usar lockfile e build reproduzível. Escolher licença conforme padrão dos demais repositórios do proprietário ou solicitar definição antes da publicação.

## 12. Testes e critérios de aceite

| Cenário | Resultado esperado |
|---|---|
| Instalação e setup | Uma instância, painel administrativo e quatro sensores inicialmente zero |
| CRUD nas três categorias | Campos livres, links múltiplos, valores vazios e multilinha funcionam |
| Reiniciar HA | Dados, IDs e ordenação preservados |
| Duplicar e salvar | Cópia independente, IDs novos, original intacto |
| Cancelar duplicação/edição | Nenhuma mutação |
| Sugestões | Apenas chaves da categoria, sem duplicatas equivalentes |
| Ordenação | Manual persiste; alfabética não altera ordem manual |
| Cards | Estado lembrado no mesmo navegador; valores sensíveis não permanecem revelados |
| Pesquisa | Nome, descrição, chave e valor não sensível encontrados; valor sensível não usado |
| Vínculo person | Foto/nome conforme regras; remoção da entidade não remove registro |
| Usuário não admin | Painel indisponível e todos os comandos de dados negados |
| URL inválida / XSS | Entrada rejeitada ou renderizada como texto inofensivo |
| Exportar e reimportar | Round-trip preserva conteúdo e IDs |
| Importar inválido | Nenhuma alteração, inclusive em modo substituir |
| Importar mesclando | Atualiza por UUID e preserva registros não importados |
| Importar substituindo | Exige confirmação e substitui coleção integralmente |
| Falha de escrita | Estado e sensores anteriores preservados |
| Edição concorrente | Atualização obsoleta rejeitada |
| Excluir | Confirmação, remoção definitiva e contagens corretas |
| Mobile e temas | Sem overflow horizontal, ações acessíveis e legíveis |
| Reload/unload | Sem painel duplicado, listeners órfãos ou perda de dados |

Testes Python com pytest e fixtures HA, mocks de Store e testes WebSocket autenticados. Testes frontend para edição, máscara, sugestões, ordenação e preferências. Usar somente dados fictícios. CI GitHub Actions: lint Python (Ruff), testes, lint/typecheck frontend, build, testes frontend, Hassfest e validação HACS. Documentar validação manual em HA real.

## 13. Plano de implementação

1. Scaffold HACS, manifest, Config Flow, traduções e pipeline básico.
2. Modelos, validação, Store e manager com testes de persistência e CRUD.
3. API WebSocket, autorização e sensores.
4. Painel, navegação, cards, busca e editor responsivo.
5. Vínculo person, campos sensíveis, duplicação, sugestões, ordenação e preferências.
6. Importação/exportação, tratamento de erros e testes de segurança.
7. Build distribuível, documentação de instalação/uso, revisão de aceite e release inicial.

Cada etapa deve entregar código funcional e testes; não deixar funcionalidades da V1 como TODO. Não executar deploy na instância pessoal nem importar dados reais sem autorização. README deve explicar instalação HACS, configuração, uso, armazenamento, segurança, backup, importação/exportação e remoção.

## 14. Fora do escopo / backlog

- Templates reutilizáveis de campos (futuro).
- Categorias customizadas, upload de documentos, armazenamento de anexos.
- Criptografia por campo, histórico de alterações, lixeira.
- Vencimentos, lembretes, notificações e automações específicas.
- Permissões por registro, compartilhamento, relações entre registros.
- Sincronização externa, sincronização de preferências entre dispositivos.
- Integração automática com registros médicos ou outras integrações customizadas.

## 15. Decisões complementares adotadas neste SDD

As definições principais foram aprovadas pelo proprietário. Para eliminar ambiguidades de implementação, este documento assume: preferências locais por navegador; cards novos recolhidos; duplicação via rascunho com vínculo de pessoa limpo e aviso de cópia sensível; ocultação de links sensíveis; mesclagem por UUID com preservação da ordem manual existente; limite inicial de importação de 5 MiB; instância única; controle de concorrência por timestamp; remoção explícita da integração apaga o Store. Essas decisões são revisáveis antes da implementação. Versão mínima do HA e licença ainda precisam ser verificadas/definidas pelo agente conforme o ambiente e padrão do proprietário.
