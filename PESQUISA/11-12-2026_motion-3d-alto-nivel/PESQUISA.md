# Motion 3D alto nível (isométrico editorial) — mapa de ferramentas e fontes
Data: 10-12-2026. Stack: Remotion 4.0.542 + three 0.180. Legenda: ✅ confirmado (API/curl/repo) | ⚠️ 1 fonte ou não testado.

## 1. Bibliotecas (GitHub, via `gh api`)
| Item | Licença / estrelas / último push | O que dá | Veredito |
|---|---|---|---|
| [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | MIT / 34k / 08-12-2026 | React p/ three; Remotion exige `<ThreeCanvas>` do `@remotion/three` ([doc](https://www.remotion.dev/docs/three)) | USAR ✅ |
| [pmndrs/drei](https://github.com/pmndrs/drei) | MIT / 10k / 08-12-2026 | `Outlines`, `ContactShadows`, `AccumulativeShadows`, `Environment`, `RoundedBox`, `Edges`, `useGLTF` | USAR ✅ |
| [N8python/n8ao](https://github.com/N8python/n8ao) | CC0 / 531 / 05-12-2026 | AO de tela estável; aceita câmera ortográfica; `halfRes`, `aoRadius`, `intensity`, `color`; precisa SMAA (MSAA não funciona com AO); WebGL2 | USAR ✅ (melhor AO p/ look "estúdio") |
| [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) | Zlib / 3k / 22-11-2026 | SMAA, Outline, SSAO, Bloom, DoF/bokeh, N8AO via `N8AOPostPass` | USAR ✅ |
| [pmndrs/react-postprocessing](https://github.com/pmndrs/react-postprocessing) | MIT / 1,9k / 21-10-2026 | `<EffectComposer>` declarativo | TALVEZ ⚠️ não achei prova de funcionar com render quadro a quadro do Remotion; testar 1 quadro antes |
| [mrdoob/three.js](https://github.com/mrdoob/three.js) | MIT | `RoomEnvironment`, `PCFSoftShadowMap`/`VSM`, `MeshToonMaterial`, `OutlinePass`, `GLTFLoader`, `OrthographicCamera` | USAR ✅ (já no stack) |
| [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | licença própria (NOASSERTION) | template [template-three](https://github.com/remotion-dev/template-three) | já usamos ✅ |
| [motion-canvas](https://github.com/motion-canvas/motion-canvas) | MIT / 20k / 07-2026 | Vetor 2D em TS, não 3D | NÃO USAR (sem 3D) |
| [theatre-js/theatre](https://github.com/theatre-js/theatre) | Apache-2.0 / 13k / último push 08-2024 | Editor de keyframes para r3f | NÃO USAR (parado; Remotion já anima por frame) |
| [midrender/revideo](https://github.com/midrender/revideo) | MIT / 4k / 07-2026 | fork do Motion Canvas p/ vídeo | NÃO USAR (sem 3D) |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | Apache-2.0 / 98k / 11-12-2026 | HTML → MP4 (editor com IA) | TALVEZ ⚠️ concorrente do Remotion, não migrar |
| GSAP ([repo](https://github.com/greensock/GSAP)) | licença própria, sem SPDX ⚠️ | easing/timeline | NÃO USAR (Remotion `interpolate`/`spring` basta) |
| [rive-react](https://github.com/rive-app/rive-react) / [lottie-web](https://github.com/airbnb/lottie-web) | MIT | 2D vetorial | NÃO USAR p/ 3D; Lottie só p/ ícones |

Regras Remotion ✅ ([doc](https://www.remotion.dev/docs/three)): animar por `useCurrentFrame()`, nunca `useFrame()`; `<Sequence layout="none">` dentro do canvas; GL = ANGLE (`Config.setChromiumOpenGlRenderer('angle')` ou `chromiumOptions.gl='angle'`); por doc, no Remotion 4 sem GPU use `swangle` ([doc GPU](https://www.remotion.dev/docs/gpu)). Pós-processamento: nenhuma fonte cobre Remotion + EffectComposer ⚠️ (tem que testar; N8AO acumula amostras com câmera parada, então com render quadro a quadro use quadro único por frame).

## 2. Bancos de .glb (testados com curl -I)
| Banco | Licença | Download por script | Categorias | Veredito |
|---|---|---|---|---|
| **Poly Pizza** [poly.pizza](https://poly.pizza) | **mistura CC0 e CC-BY**, campo `"Licence"` no JSON da página `/m/<id>` | `https://static.poly.pizza/<uuid>.glb` (HTTP 200, sem login/chave). UUID sai da página `/m/<id>` (regex `static.poly.pizza/<36 chars>.glb`). API oficial pede chave (⚠️ 1 fonte, não validei) | carro, foguete, celular, moto, vírus, cérebro, usina, pessoa, computador (achados em busca) | USAR ✅, filtrar `Licence: CC0 1.0`; CC-BY exige crédito |
| **Poly Haven** [polyhaven.com](https://polyhaven.com) | CC0 | API `https://api.polyhaven.com/assets?t=models` (522 modelos, 200) e `/files/<ID>` devolve URLs; ex. `dl.polyhaven.org/file/ph-assets/Models/gltf/1k/ArmChair_01/ArmChair_01_1k.gltf` (200). HDRI: `.../HDRIs/hdr/1k/studio_small_03_1k.hdr` (200, 1,6 MB) | móveis, props realistas, HDRIs de estúdio | USAR ✅ HDRI e props (estilo realista, não low poly) |
| **KhronosGroup/glTF-Sample-Assets** [repo](https://github.com/KhronosGroup/glTF-Sample-Assets) | licença por modelo (README de cada), sem licença única no repo ⚠️ | `https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/<Nome>/glTF-Binary/<Nome>.glb` | 165 pastas: CarConcept, ToyCar, CesiumMilkTruck, Duck, Fox, DamagedHelmet, Lantern, Avocado... | TALVEZ: bom p/ testar materiais, poucos temas |
| **Kenney** [kenney.nl](https://kenney.nl/assets/city-kit-commercial) | CC0 ✅ (página) | página 200 mas só com User-Agent; **zip sem URL estável** (hash na página; HTTP 403 em `curl` sem UA). Espelho: `https://opengameart.org/sites/default/files/kenney_city-kit-commercial_2.0.zip` (200) | cidade, prédios, carros, casas (kits 3D) | USAR ✅ via zip (um download manual/aprovado por pacote) |
| **Quaternius** [quaternius.com](https://quaternius.com) | CC0 ✅ (link CC0 nas páginas dos packs) | páginas existem (`/packs/cars.html`, `downtowncitymegakit`, `ultimatefurniture`, `ultimatehomeinterior`, `ultimatefood`, `ultimateanimatedanimals`, `animatedmen`/`animatedwomen`, `animatedrobot`, `ultimatespaceships`); formatos FBX/OBJ/Blend e glTF por pack; **sem URL .glb direta** (Patreon/itch/Drive) ⚠️ | carros, cidade, pessoas, animais, comida, robôs, naves, móveis | USAR ✅ (melhor cobertura de temas CC0; download manual) |
| **Smithsonian 3D** [3d.si.edu](https://3d.si.edu/explore) | CC0 nos modelos marcados ✅ | espelho S3 em [source.coop/harvard-lil/smithsonian-open-access](https://source.coop/harvard-lil/smithsonian-open-access) (glb/gltf/obj por objeto, via AWS CLI/rclone); URL exata não testada ⚠️ | museu, fósseis, naves, crânios | TALVEZ (realista, pesado) |
| **Sketchfab** | por modelo (CC0 sem crédito) | Download API **exige login OAuth** ([doc](https://sketchfab.com/developers/download-api/guidelines)) | tudo | NÃO USAR por script |
| pmndrs/market-assets | repo existe (200) ⚠️ licença não verificada | github.com/pmndrs/market-assets | props de demo | TALVEZ |

## URLs .glb testadas (curl -I)
- 200 · 175 KB · https://static.poly.pizza/34db1344-31cc-49ac-bc46-c055f68e39ca.glb (carro, CC0 1.0)
- 200 · 54 KB · https://static.poly.pizza/362f9060-1f4a-4c06-b6be-5e5d47468e08.glb (vírus, **CC-BY 3.0**)
- 200 · 5,5 MB · https://static.poly.pizza/50e410ea-3686-4ef2-8130-416d32a25bcc.glb (cérebro, CC-BY pelo grep ⚠️)
- 200 · 645 KB · https://static.poly.pizza/4e475be0-f4fe-4051-9519-9a178bb746f5.glb (foguete, CC-BY ⚠️)
- 200 · 280 KB · https://static.poly.pizza/e802a4ba-9ae2-47a1-a879-bb375c602745.glb (celular, CC-BY ⚠️)
- 200 · 418 KB · https://static.poly.pizza/deb748f7-2a66-4299-9e09-fe29cb2076a1.glb (moto, CC-BY ⚠️)
- 200 · 631 KB · https://static.poly.pizza/c0e96faa-80e9-422f-a783-b1d7326b7c9b.glb (carro, CC-BY)
- 200 · 11,8 MB · raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/CarConcept/glTF-Binary/CarConcept.glb
- 200 · 5,4 MB · .../Models/ToyCar/glTF-Binary/ToyCar.glb
- 200 · 370 KB · .../Models/CesiumMilkTruck/glTF-Binary/CesiumMilkTruck.glb
- 200 · 120 KB · .../Models/Duck/glTF-Binary/Duck.glb
- 200 · polyhaven .gltf ArmChair_01 1k; HDRI studio_small_03_1k.hdr (1,6 MB) e .exr
- 403 · https://static.poly.pizza/0f4a...(UUID inventado): só prova que UUID tem de vir da página
- 200 · opengameart.org/.../kenney_city-kit-commercial_2.0.zip

## 3. Onde se ensina (ver ressalva: não achei breakdown oficial de Re:Build/Vox/Johnny Harris)
- Blender isometrico: [BlenderNation, quarto isométrico 2025](https://www.blendernation.com/2025/07/09/isometric-bedroom-tutorial/), [sala isométrica workflow](https://www.blendernation.com/2019/11/10/blender-interior-design-isometric-living-room-workflow/), [Polygon Runway no 80.lv](https://80.lv/articles/tutorial-on-isometric-scenes-in-blender), [cursos Udemy](https://www.udemy.com/course/blender-3-beginners-step-by-step-guide-to-isometric-rooms/) e [Skillshare](https://www.skillshare.com/en/classes/guide-to-creating-isometric-rooms-in-blender-beginner/1149278432). Pagos, só ideia de receita.
- C4D/Redshift: [Toolfarm, sala isométrica](https://www.toolfarm.com/?p=53934); [School of Motion blog](https://schoolofmotion.com/blog/making-giants-the-scene) (cenas 3D de estúdio).
- Kurzgesagt: [processo oficial](https://kurzgesagt.org/youtube/); ~1.200 h por vídeo, voz primeiro, ilustração em milhares de peças (fontes secundárias ⚠️; software não confirmado).
- Receita técnica extraída (⚠️ 1 fonte por item, mas coerente): câmera ortográfica (ou perspectiva com FOV ~10°, [Sketchfab spotlight](https://sketchfab.com/blogs/community/art-spotlight-astrologers-chambers)), posição ~(5,5,5) olhando a origem ([nota](https://scrapbox.io/0b5vr/Isometric_Projection)), HDRI suave p/ ambiente ([Poly Haven](https://polyhaven.com)), luz-sol única + AO, paleta curta pastel.
- three.js: [Maxime Heckel, estilo Moebius/stylized post-processing](https://blog.maximeheckel.com/posts/moebius-style-post-processing); [Discourse: outlines cartoon](https://discourse.threejs.org/t/outlines-around-objects-cartoonish-effect/57206) (em r3f, `<Outlines/>` do drei dentro do mesh).

## 4. Receita three.js sem Blender (configs; combina os fatos acima)
- Câmera: `OrthographicCamera` frustum ±5–8, posição (6,6,6), `lookAt(0,0,0)`; ou persp FOV 10–15° bem longe.
- Luz: `Environment` com `RoomEnvironment` (ou HDRI Poly Haven `studio_small_03`) + 1 `DirectionalLight` (sombra `PCFSoftShadowMap`, mapSize 2048, `radius` 4–8, `bias` -0.0005) + `ContactShadows`/`AccumulativeShadows` do drei para base macia.
- Pós: N8AO (`aoRadius` ~0.5–1, `distanceFalloff` 1, `intensity` 3–5, `halfRes`=true na GTX 750) → SMAA → opcional Outline pmndrs (contorno fino).
- Materiais: `MeshStandardMaterial` roughness 0.6–0.9 metalness ≤0.1, cores chapadas, `RoundedBox` com bisel (pega luz na quina); fosco, sem metal brilhante; fundo sólido claro, chão plano com sombra.
- Render: ANGLE; GTX 750 4 GB: texturas ≤1k, ≤200k tris por cena, `halfRes` no AO; testar tempo por quadro antes de roteirizar.

## Não confirmado
- Pós-processamento (N8AO/EffectComposer) renderizado quadro a quadro dentro do Remotion: nenhuma fonte; testar 1 quadro.
- Software exato de Kurzgesagt/Re:Build/Vox; nenhum breakdown oficial achado.
- URL estável de zip Kenney/Quaternius; API Poly Pizza (chave); licença por modelo do Khronos e do market-assets.
- Licença CC0 vs CC-BY dos Poly Pizza marcados ⚠️ (ler `"Licence"` na página antes de usar).

## Top 5 recomendações
1. Montar cena `Isometrico` com ortho + RoomEnvironment + luz direcional macia + ContactShadows; já dá 80% do look sem pós.
2. Adicionar N8AO (`halfRes`) + SMAA; validar 1 quadro dentro do Remotion (risco principal).
3. Fonte de modelos: Quaternius + Kenney (CC0, download único manual de pack) e Poly Pizza só com `Licence: CC0 1.0`; guardar crédito se CC-BY.
4. Script `glb_buscar.py`: busca `poly.pizza/search/<termo>`, lê `"Licence"`, baixa só CC0 em `assets/glb/`; HDRI studio_small_03 1k do Poly Haven.
5. Para temas sem asset (usina, prédio, cérebro): receitas procedurais (`RoundedBox`, cilindros) já em `receitas3d.ts`, mais barato e consistente que misturar estilos de packs.
