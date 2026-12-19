# Migração para VPS Linux com PixiJS

O alvo é um navegador com `apps/client` e `@ddt/flash` (implementação TypeScript sobre PixiJS 8, faixa `^8.22.0` em `packages/flash/package.json`). Manter o lockfile durante a migração. A API e o jogo rodam em Node 24 com Postgres. O caminho de produção dispensa IIS, SQL Server, serviços C#, plug-in Flash e Ruffle. As URLs legadas como `/flash/config.xml` e os pedidos `.ashx` continuam fazendo parte do contrato HTTP.

## Ensaio local de 19/12/2026

As imagens Linux amd64 foram construídas no Docker Desktop com os arquivos locais da árvore de trabalho. O primeiro boot criou o banco, aplicou as migrações e carregou os seeds. A indexação dos volumes completos levou cerca de quatro minutos. A primeira espera do Compose expirou e os serviços dependentes foram iniciados após a API responder. O arquivo atual concede dez minutos para essa etapa. Em uma restauração separada, as contagens de contas, personagens e itens coincidiram.

O teste no Chromium usou cadastro e login pela API e abriu diretamente o PixiJS com o ticket gerado. O personagem foi criado, o game confirmou o login por WebSocket e o hall apareceu em português. Um aviso sem texto apareceu sobre o hall. Investigar antes do piloto, sem atribuir a causa aos dois 404 observados sem reproduzir a relação.

- `/request/dailyleagueaward.xml` depende de um snapshot 6600 ausente no pacote 4.1. Ver [defs.ts](../apps/api/src/templates/defs.ts#L414). Definir a fonte autorizada das recompensas e testar a resposta de liga diária.
- `/flash/weekly/weeklyinfo.xml` exige geração pelo backend. Ver [QA geral](qa/QA-GERAL.md). Conferir o contrato no cliente e implementar a rota semanal.

Ainda falta repetir pelo fluxo completo do site em clone limpo apenas com o pacote filtrado, testar HTTPS e WSS públicos, entrar em partidas e conferir o salvamento após reiniciar.

## P0 — antes de liberar acesso

1. **Fechar a versão do cliente.** Conferir [os insumos externos](ASSETS-PORTABLE.md). O import de `./game/all` em `apps/client/src/main.ts` exige a árvore gerada que `apps/client/.gitignore` exclui. Preservar uma cópia privada da versão funcional, inclusive ajustes manuais. Comparar com uma regeneração em diretório separado antes de substituir qualquer arquivo. Registrar revisão do código, origem dos insumos e checksums. Testar em Linux para detectar colisões de nomes e diferenças de maiúsculas.
2. **Conferir o pacote estático.** O Vite do cliente usa `copyPublicDir: false`. Conferir `index.html`, `avatar.html`, índice de arte, biblioteca, textura e som reais na origem escolhida em `VITE_ASSETS_BASE_URL` durante o build. Conferir tipo e conteúdo das respostas, pois fallback para HTML também pode retornar 200. Verificar CORS a partir do cliente e testar recursos da API em `/resource/` separadamente. Fazer uma partida com mapa e NPC para validar também os dados do servidor em `packages/fight/src/node.ts`.
3. **Validar a autenticação com chaves próprias.** A API e o jogo precisam do mesmo par RSA e tokens internos compatíveis, conforme `docker/entrypoint-*.sh` e `scripts/gen-secrets.mjs`. O patch do antigo `2.png` por si só não atualiza o JavaScript. Validar a chave pública do cliente compilado contra a da implantação. Fazer cadastro, selecionar personagem, entrar no hall e reconectar com novo ticket. A chave privada e os arquivos de ambiente ficam fora das imagens e do Git. Omitir parâmetros de login dos registros de QA.
4. **Testar de outra máquina.** Abrir o site por HTTPS, conferir o endereço Pixi retornado pela API e os parâmetros `api`, `config` e `ws` recebidos por `main.ts`. Conferir no navegador que não há chamadas para localhost, porta de desenvolvimento ou conteúdo misto. Exigir conexão WSS com resposta 101 e login de jogo concluído. Validar a origem do iframe em CORS e na lista de origens WebSocket. Manter Postgres e a administração interna do jogo na rede privada.
5. **Testar persistência.** Em projeto Compose isolado com banco vazio, validar migrações e dados iniciais, criar personagem e salvar alteração de inventário. Recriar os contêineres preservando volumes e conferir a alteração. Restaurar cópia do banco e uploads em outro projeto e repetir o login antes de trocar o DNS. A migração de contas de uma base antiga, se necessária, exige ensaio à parte com reconciliação de IDs, saldos e itens. Não importar dumps pessoais como seed.

## P1 — homologação de jogabilidade

Na matriz auditada em 19/12/2026, 354 dos 361 itens estão marcados como implementados no servidor. Desses, 53 têm verificação completa, um tem verificação parcial e 300 aguardam verificação. A matriz é um inventário de pacotes, sem estimativa de percentual jogável.

1. Revalidar o pacote 49 de movimentação de itens e os dois fluxos do pacote 102 de World Boss. Os três constam como parciais no servidor. Comparar estado antes e depois do relogin, consumo e resposta ao cliente.
2. Implementar pergunta, ranking, uso de habilidade e resposta do evento de lanternas antes de habilitá-lo. O [dispatcher de eventos](../apps/game/src/handlers/eventos/index.ts#L67) confirma que ainda faltam os subcomandos 37 a 45 do pacote 145.
3. Priorizar os testes abaixo nos 300 casos sem evidência completa, começando pelos que bloqueiam login, partida ou persistência.

Usar [o histórico do cliente](client-pixi/STATUS.md) e [a matriz](qa-matrix.json) como roteiro. O relatório [MIGRATION-GAP](MIGRATION-GAP.md) de 26/10/2026 separa implementação do servidor de verificação em jogo. Recontar na revisão que vai à VPS com o comando abaixo na raiz.

```sh
node -e "const q=require('./docs/qa-matrix.json'); console.table(q.reduce((a,r)=>{const k=r.server+'/'+r.verified; a[k]=(a[k]||0)+1; return a},{})); console.table(q.filter(r=>r.server!=='ok').map(({key,area,server})=>({key,area,server})))"
```

| Cenário | Critério para liberar |
| --- | --- |
| Duas contas e bot | Criar sala, entrar, jogar turnos, encerrar, conferir resultado em ambos os clientes e testar busca solo com bot. |
| PvE | Passar fases, conferir IA e mapa, virar carta e comparar recompensas antes e depois do relogin. |
| Economia | Comprar com moeda de teste, equipar, concluir missão e conferir saldo e itens após reinício. Manter pagamentos reais fora do piloto. |
| Sociedade e eventos | Testar convite, permissões, GvG e virada de evento com o fuso do servidor. |

Registrar para cada falha a revisão, cenário, pacote ou URL sem credenciais, comportamento esperado e observado. Comparar o handler TypeScript com a referência 4.1 somente em desenvolvimento. Adicionar teste de regressão e guardar evidência do teste em jogo antes de marcar `verified: yes`.

## P2 — corte e retorno

Fixar a versão das imagens e dos assets em conjunto. Ensaiar carga com sessões simultâneas e acompanhar uso de memória, desconexões e tempo de resposta. Na janela de corte, pausar gravações, salvar banco e uploads, atualizar e repetir o login e uma partida. Se falhar, manter gravações suspensas, retornar às imagens e aos assets anteriores e recuperar o banco compatível se a migração tiver alterado o esquema. Só reabrir após validar saldos e inventários.
