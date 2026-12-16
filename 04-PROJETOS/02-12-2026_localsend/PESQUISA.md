# PESQUISA LocalSend (02/12/2026)
Obs.: `gh` não instalado; números via api.github.com (curl) em 02/12/2026. Busca não achou matéria de Tecnoblog/Canaltech/Olhar Digital/TecMundo sobre o LocalSend.

## Números (GitHub, API oficial + README)
- Estrelas: 101.827 (>100 mil) | Forks: 5.914 | Linguagem: Dart (Flutter) | Licença: Apache-2.0
  Fontes: https://api.github.com/repos/localsend/localsend ; https://github.com/localsend/localsend
- Criado em 16/12/2022 (menos de 4 anos para 100 mil estrelas). Fonte: API, campo created_at.
- Versão mais recente: v1.19.0, publicada em 24/11/2026. Fonte: https://api.github.com/repos/localsend/localsend/releases/latest
- Downloads somados dos releases no GitHub: ~17,1 milhões (só binários do GitHub, sem lojas; soma dos download_count, não é número oficial do projeto). Fonte: API releases.

## Como funciona
- App multiplataforma, REST API + HTTPS; sem servidor externo, sem internet, sem conta; certificado TLS gerado em cada aparelho na hora. Fontes: README do GitHub; https://localsend.org/pt-BR (BR: edivaldobrito.com.br, abaixo).
- Descoberta: multicast UDP na rede local (padrão), com alternativas (varredura de IP, HTTP) quando o aparelho não aceita multicast. Fonte: https://github.com/localsend/protocol
- Os dois aparelhos precisam estar na mesma Wi-Fi/rede (hotspot do celular serve). Destinatário confirma o recebimento. Sem app no outro lado: link/QR code no navegador. Fonte: busca web 02/12/2026 (blog Belenos, guidicas.com.br).

## Plataformas e lojas (README oficial)
- Windows, macOS, Linux, Android, iOS. Lojas/pacotes: Microsoft Store, Apple App Store, Google Play, F-Droid, Amazon, Flathub, Winget, Scoop, Homebrew, Nixpkgs. Fonte: https://github.com/localsend/localsend#download
- Não achei número oficial de downloads em lojas. README avisa: sem auto-update, instalar por loja/gerenciador.

## Curiosidades (gancho)
- 100% grátis, sem anúncios, sem rastreamento, sem custos ocultos; mantido por patrocinadores e comunidade. Fontes: https://localsend.org/pt-BR (FAQ); README.
- Criador/mantenedor principal: Tien Nam Do (usuário Tienisto), Berlim, Alemanha — maior contribuidor no repositório. Fonte: api.github.com contributors + perfil Tienisto. (Org localsend é o dono do repo.)
- Alternativa ao AirDrop que roda em tudo, inclusive Android<->iPhone<->PC. Fontes: edivaldobrito.com.br; README.

## URLs PT-BR para print
- Site oficial em PT-BR existe: https://localsend.org/pt-BR (título "Compartilhe arquivos com dispositivos próximos"; seções "Sem internet", "Sem anúncios, sem rastreamento").
- Edivaldo Brito (BR): https://www.edivaldobrito.com.br/localsend-um-airdrop-para-transferir-arquivos-pela-rede-local/
- Guidicas (BR, 11/03/2025): https://guidicas.com.br/2025/03/11/localsend-a-melhor-solucao-para-transferencia-de-arquivos-sem-internet/
- Rafael Belenos (BR): https://belenos.me/blog/localsend-transferir-arquivos-wifi/
- Imprensa grande BR: não encontrada. Usar blogs acima + site oficial PT-BR.
- Cuidado: localsend.dev e sites "baixar.xyz" são terceiros; baixar só de localsend.org/GitHub/lojas.
