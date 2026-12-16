# Pesquisa: memória RAM (14/12/2026). Formato: fato | fonte BR | 2ª fonte | selo
## Fatos
1. DRAM: cada bit = 1 transistor (chave) + 1 capacitor (carga = 1, sem carga = 0) | [Wikipédia PT](https://pt.wikipedia.org/wiki/DRAM) | [Wikipedia EN](https://en.wikipedia.org/wiki/Dynamic_random-access_memory) | ✅
2. A carga vaza, então precisa reescrever (refresh): na DDR4, tudo a cada 64 ms (~15x por segundo), 8.192 comandos, 1 a cada 7,8 µs | [Olhar Digital 12/11/26](https://olhardigital.com.br/curiosidades/2026/11/12/para-que-serve-a-memoria-ram-e-por-que-ela-ficou-tao-cara-com-a-corrida-da-inteligencia-artificial/) | [Wikipedia](https://en.wikipedia.org/wiki/Memory_refresh) + [DEV](https://dev.to/doogal/how-dram-works-the-64ms-memory-refresh-cycle-1kkn) (número) | ✅
3. DDR5 refaz a cada 32 ms (~31x por segundo); 16 ms acima de 85 °C | cartão nosso | [Wikipedia DDR5](https://en.wikipedia.org/wiki/DDR5_SDRAM) | ⚠️ 1 fonte
4. Volátil: desligou, apagou (trabalho não salvo se perde) | Olhar Digital (link do 2) | [Wikipédia PT](https://pt.wikipedia.org/wiki/DRAM) | ✅
5. DDR5-6000 dual channel: pico TEÓRICO 96 GB/s (cálculo: 6000 MT/s x 8 bytes x 2) | cartão nosso | [spec DDR5](https://en.wikipedia.org/wiki/DDR5_SDRAM) | ⚠️ cálculo
6. SSD PCIe 5.0 topo: 14 a 14,9 GB/s de leitura sequencial (número do fabricante) | [Canaltech SN8100, 2025](https://canaltech.com.br/hardware/western-digital-tem-ssd-pcie-50-mais-rapido-do-mundo-com-quase-15000-mbs/) | [Gigabyte 14000](https://www.gigabyte.com/br/SSD/AORUS-Gen5-14000-SSD-2TB/sp) | ✅ (RAM ~6,5 a 7x mais banda)
7. Latência: DRAM 15–100 ns x flash (NAND) 80–120 µs, cerca de 1.000x | [WD PT-BR](https://www.westerndigital.com/pt-br/company/innovation/non-volatile-memory) | Olhar Digital: DRAM ~40 ns | ⚠️ 1 fonte p/ NAND
8. 8 GB: só o básico (navegar, documentos); fraco p/ PC gamer. 16 GB: padrão, já no limite em jogo novo | [Canaltech 28/06/26](https://canaltech.com.br/hardware/16-gb-ainda-da-quantos-gb-um-pc-gamer-precisa-de-verdade-em-2026/) | [HP](https://www.hp.com/us-en/shop/tech-takes/how-much-ram-do-i-need-every-use) | ✅
9. 32 GB: alvo p/ PC gamer novo e multitarefa. 64 GB: vídeo pesado, 3D, máquinas virtuais; exagero p/ jogar | mesmas fontes do 8 | ✅
10. DDR4 x DDR5 depende da placa (não encaixam uma na outra). AM5 e Intel LGA-1851 = só DDR5. Quem já tem DDR4 com 32 GB: não trocar | [Canaltech abr/26](https://canaltech.com.br/hardware/ddr4-ou-ddr5-quando-a-troca-compensa-e-quando-e-so-gasto/) | [Terabyte](https://www.terabyteshop.com.br/comparar/ddr5-vs-ddr4) | ✅
11. Ponto ideal p/ PC novo (sobretudo Ryzen 7000/9000): DDR5-6000 CL30 (= 10 ns, cálculo), perfil EXPO; 7200+ não compensa | [PandaLargo](https://pandalargo.com.br/blog/melhor-memoria-ram-para-jogos) | [Canaltech](https://canaltech.com.br/hardware/ddr4-ou-ddr5-quando-a-troca-compensa-e-quando-e-so-gasto/) | ✅
## Kits 32 GB (2x16) DDR5-6000 CL30: preço visto em 14/12/26 no resultado de busca (lojas bloquearam abrir; reconferir)
12. Corsair Vengeance: R$ 5.399 [Zoom](https://www.zoom.com.br/busca/corsair+vengeance+32gb+ddr5+6000mhz+cl30) / R$ 5.579,99 [KaBuM](https://www.kabum.com.br/hardware/memoria-ram/ddr-5/6000mhz) | ✅
13. TeamGroup T-Create Expert: R$ 4.499–4.599 [Amazon](https://www.amazon.com.br/32gb-2x16-ddr5-6000mhz-cl30/s?k=32gb+2x16+ddr5+6000mhz+cl30) | ⚠️ 1 fonte
14. Kingston Fury Beast: R$ 6.098 (Amazon, mesmo link do 13); até R$ 7.599 no Magalu | ⚠️ 1 fonte por preço. Faixa p/ falar: "de R$ 4.500 a R$ 6.000"
## Crise 2026
15. Causa: fábricas priorizam servidores e HBM p/ IA | Olhar Digital (link do 2) | [Hardware.com.br](https://www.hardware.com.br/artigos/kingston-crise-memorias-ram-inteligencia-artificial/) | ✅
16. TrendForce (25/11): DDR4 começou a cair; DDR5 ainda sobe em 2027, mais devagar; queda só a partir de 2028 (previsão) | [Canaltech 27/11](https://canaltech.com.br/hardware/precos-da-memoria-ddr4-comecam-a-cair-e-aliviam-crise-de-ram-para-2027/) | [Hardware.com.br](https://www.hardware.com.br/tecnologia/crise-das-memorias-ram-alivio/) | ✅
17. Nos EUA, kit 32 GB DDR5-6000 ~US$ 430–440, 6x a mínima de US$ 72 | cartão nosso | [Notebookcheck 06/12](https://www.notebookcheck.net/DDR5-RAM-stays-near-440-as-TrendForce-sees-2028-drop.1470130.0.html) | ⚠️ 1 fonte
## Ganchos
- Sua RAM esquece tudo e precisa ser lembrada ~15 a 31 vezes por segundo. / O mesmo kit ficou 6x mais caro (17).
## Piadas / atualidades
- Micron encerrou a marca Crucial de consumidor p/ atender data center (Olhar Digital, ⚠️ 1 fonte): "a IA comeu sua memória".
- 1 pente 16 GB: R$ 660 (nov/25) → +R$ 2.200 (set/26), relato de [Casa do Dev](https://casado.dev/hardware/ramageddon-preco-ram-2026) (⚠️ 1 fonte).
## Não confirmado
- Preço atual de kit DDR4 no Brasil. "Kit 32 GB por R$ 1.800–2.200" (Dicas PC) bate de frente com as lojas: não usar.
