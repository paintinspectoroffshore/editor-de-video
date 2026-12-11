import { loadFont as loadArchivo } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadYellowtail } from "@remotion/google-fonts/Yellowtail";
import { loadFont as loadInstrument } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadSpecialElite } from "@remotion/google-fonts/SpecialElite";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";
import { loadFont as loadBangers } from "@remotion/google-fonts/Bangers";
import { loadFont as loadComic } from "@remotion/google-fonts/ComicNeue";

// Só os pesos e alfabetos usados (antes baixava TODOS: ~270 requisições por aba e render lento).
const sub = { subsets: ["latin", "latin-ext"] as ("latin" | "latin-ext")[] };
loadArchivo("normal", sub);
loadInter("normal", { weights: ["500", "600", "700", "800", "900"], ...sub });
loadMono("normal", { weights: ["400", "500", "700"], ...sub });
// Estilo Crônica: serif editorial (títulos, legenda e notas em itálico)
loadFraunces("normal", { weights: ["800"], ...sub });
loadFraunces("italic", { weights: ["600"], ...sub });
// Estilo Leonida: display condensada (títulos, números, legenda) + script de letreiro neon
loadAnton("normal", { weights: ["400"], ...sub });
loadYellowtail("normal", { weights: ["400"], ...sub });
// Estilo Traço (ref. 79): termo-chave em serifa itálica (titulo serifa:true)
loadInstrument("italic", { weights: ["400"], ...sub });
// Acento industrial (fonteAcento:"industrial"): condensada itálica de placa técnica/sinalização
loadBarlow("italic", { weights: ["600"], ...sub });
// Estilo Observação (ref. 83): legenda Montserrat 900, etiquetas à máquina, post-its manuscritos
loadMontserrat("normal", { weights: ["500", "900"], ...sub });
loadSpecialElite("normal", { weights: ["400"], ...sub });
loadCaveat("normal", { weights: ["700"], ...sub });
// Estilo HQ (ref. 43): balões e onomatopeias de quadrinho
loadBangers("normal", { weights: ["400"], ...sub });
loadComic("normal", { weights: ["700"], subsets: ["latin"] });
// Vitrine de motion (refs awesome-ai-motion): serifa Didone editorial
import { loadFont as loadBodoni } from "@remotion/google-fonts/BodoniModa";
loadBodoni("normal", { weights: ["600", "800"], ...sub });
// Estilo Quadro (opuscar 87 Briefing Board): letra de marcador
import { loadFont as loadMarker } from "@remotion/google-fonts/LXGWMarkerGothic";
loadMarker("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] as any });
// Estilo Mostruário (vitrine de estilos): pixel e letra de sketchnote
import { loadFont as loadPixel } from "@remotion/google-fonts/PressStart2P";
import { loadFont as loadPMarker } from "@remotion/google-fonts/PermanentMarker";
import { loadFont as loadPatrick } from "@remotion/google-fonts/PatrickHand";
loadPixel("normal", { weights: ["400"], ...sub });
loadPMarker("normal", { weights: ["400"], subsets: ["latin"] });
loadPatrick("normal", { weights: ["400"], ...sub });

// Estilo Colagem (ref. 102): legenda serifada, palavra gigante de tipo antigo
import { loadFont as loadGaramond } from "@remotion/google-fonts/EBGaramond";
import { loadFont as loadFell } from "@remotion/google-fonts/IMFellDWPica";
loadGaramond("normal", { weights: ["500"], ...sub });
loadGaramond("italic", { weights: ["500"], ...sub });
loadFell("normal", { weights: ["400"], subsets: ["latin"] });
