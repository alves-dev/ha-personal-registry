# Personal Registry

![Version](https://img.shields.io/badge/Version-2026.12.1-41BDF5?style=flat-square)
![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2026.11%2B-41BDF5?logo=homeassistant)
![Marketplace](https://img.shields.io/badge/Marketplace-Custom%20Repository-18BC9C?style=flat-square)
[![Quality Gate](https://sonar.alves-dev.com/api/project_badges/measure?project=ha-personal-registry&metric=alert_status)](https://sonar.alves-dev.com/dashboard?id=ha-personal-registry)
[![Coverage](https://sonar.alves-dev.com/api/project_badges/measure?project=ha-personal-registry&metric=coverage)](https://sonar.alves-dev.com/dashboard?id=ha-personal-registry)

Organize informações de pessoas, veículos e imóveis em um painel privado para administradores do Home Assistant. Crie campos livres com texto multilinha e links, pesquise, reordene, duplique e vincule registros de pessoas a entidades existentes. Quatro sensores mostram apenas as contagens.

## Marketplace availability

Disponível como Marketplace custom repository (repositório personalizado). Adicione `https://github.com/alves-dev/ha-personal-registry` com o tipo **Integration**.

<!-- ha-marketplace:exclude-start -->
## Instalação

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=alves-dev&repository=ha-personal-registry&category=integration)

Adicione o repositório personalizado ao Marketplace, instale Personal Registry e reinicie o Home Assistant. Manualmente, copie `custom_components/personal_registry` para o diretório `custom_components` da configuração e reinicie.
<!-- ha-marketplace:exclude-end -->

## Configuração e uso

Em **Configurações → Dispositivos e serviços**, adicione Personal Registry. Abra o painel na barra lateral usando uma conta administradora. Escolha uma categoria e crie registros; os botões de setas ajustam a ordem manual. A busca ignora valores sensíveis. O modo alfabético não altera a ordem manual. A expansão dos cartões é lembrada localmente no navegador.

### Card Lovelace

O recurso JavaScript do card é carregado automaticamente pela integração após a atualização/reinicialização do Home Assistant. Depois, adicione um card manual com `type: custom:personal-registry-card`; o editor visual permite selecionar o registro. Exemplo:

```yaml
type: custom:personal-registry-card
record_id: UUID_DO_REGISTRO
```

O card exibe a imagem ou o ícone do registro, nome, descrição e campos não sensíveis. O acesso aos dados continua protegido pelo WebSocket administrativo da integração. O cache do recurso é desabilitado para que novas versões sejam carregadas automaticamente.

Campos sensíveis começam ocultos; revele-os individualmente para copiar seus valores ou acessar seus links. A duplicação abre um rascunho com os valores copiados e sem vínculo de pessoa. As alterações só são salvas ao confirmar o formulário. URLs de imagens remotas são carregadas pelo navegador.

## Privacidade e backup

O armazenamento em `.storage/personal_registry` e as exportações JSON contêm dados **em texto puro**, incluindo campos sensíveis. O mascaramento é apenas visual; administradores podem acessar os dados pela API. Proteja backups e o diretório de configuração e use um cofre apropriado para senhas e chaves privadas. Sensores expõem apenas contagens, que podem ser registradas pelo Recorder e vistas por usuários com acesso às entidades.

Exporte pelo painel para guardar uma cópia em JSON antes de remover a integração. A importação de arquivos não está disponível nesta versão; para restaurar dados, mantenha um backup completo do Home Assistant. A remoção explícita da integração apaga seu armazenamento; recarregar ou desativar não apaga os dados.

## Documentação técnica

Consulte [desenvolvimento](docs/development.md), [compatibilidade](docs/compatibility.md), [ambiente local](docs/local-home-assistant.md) e o [SDD](personal-registry-sdd.md).
