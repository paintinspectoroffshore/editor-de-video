# Ritmo e continuidade (lei para todo vídeo)

Estudado em 04/12/2026 no **onetake** (feitangyuan/onetake, licença **não comercial**: só as ideias, em palavras nossas; nenhum código copiado) e no **vox-director** (MIT). Medidor próprio: `python 00-Sistema/01-Bin/ritmo.py <slug|video.mp4>` (~6 s, sem assistir).

## Por que um vídeo parece "PPT"
Duas causas diferentes, e cada uma sozinha já mata o vídeo:
1. **Metrônomo**: todo plano com a mesma duração e o mesmo formato (entra, aproxima, sai). Mesmo bonito, vira slide.
2. **Troca sem herança**: cada bloco *substitui* o anterior. Nada do bloco que sai sobrevive no que entra.

## Regras de ritmo
- **Cadência variada**: duração dos planos com variação (CV) **≥ 0,25**. Misture planos de 0,3 s com respiros de 2 s.
- **Respiro**: pelo menos 1 trecho **≥ 1 s realmente parado** (sem câmera andando). O respiro é o que faz a rajada bater.
- **Rajada**: 1–2 por vídeo, ≥ 3 batidas em 1,5 s (lista, números, palavras), nunca em intervalo fixo.
- **Gancho**: energia dos 0–3 s **≥ média** do vídeo (som + item batendo + câmera).
- **Nunca terminar dois planos do mesmo jeito seguidos** (alternar: mola, desfoque, corte seco, chicote).
- **Câmera variada entre blocos vizinhos**; `static` (parada) no clímax. Câmera que reenquadra em toda batida vira metrônomo; prefira movimento com motivo (seguir o item que entra) e acento em velocidade/escala.
- **Movimento rápido pede desfoque de movimento** (> ~80 px por quadro sem blur vira "cópias" piscando).

## Regras de continuidade ("carregar" o bloco)
- Em toda virada de bloco, **algo sobrevive e se move**: a foto que encolhe e vira ícone do próximo, a seta que puxa a próxima ideia, o número que vira manchete, a câmera que viaja no mesmo quadro (o padrão 01 já faz isso pelo quadro único).
- Escreva no roteiro, por bloco: **o que carrega a virada** (item que fica, item que se transforma). Corte seco só dentro de uma rajada ou no cartão final.
- Página depois de página = slideshow, mesmo que cada página se mexa.

## Regras de leitura e gosto
- **A ideia mora na arte**, não no rótulo: se precisa de seta + legenda explicando, redesenhe a cena.
- **Elemento pequeno, fundo grande**: deixe ar (60–70% de fundo) nos momentos de leitura.
- **Nada de enfeite genérico** (partícula, brilho, confete) fora do momento de celebração; repetido vira cara de modelo pronto.
- **Som numa sala só**: poucos materiais de som que combinam; batidas idênticas no mesmo instante viram um tom (desencontre 20–40 ms). Sobre trilha com grave forte, o grave é da trilha.
- **Rascunho em 30 fps / baixa resolução**; render caro só depois da prévia aprovada (já é a regra das 3 aprovações).

## Como usar o `ritmo.py`
Roda depois do `entrega` (ou em qualquer `.mp4`). ⚠️ em **cadência**: varie os tempos das falas/itens. ⚠️ em **gancho**: item batendo + `boom_grave` nos 0,3 s. ⚠️ **trechos mortos** (≥ 2 s quase parados): ponha uma batida (item pousando, carimbo, câmera). É um medidor grosseiro (72×128 px): itens muito pequenos podem não contar como movimento.
