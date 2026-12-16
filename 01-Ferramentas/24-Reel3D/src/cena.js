// Vários estilos em um vídeo só (estilo 117, skill multi-estilos)
import { montarAtos } from './looks/atos.js';
import ato1 from './cena_ato1.js';
import ato2 from './cena_ato2.js';
import ato3 from './cena_ato3.js';

export default A => montarAtos(A, { acento: '#2ED3C6', imagens: [], atos: [   // imagens: nomes dos arquivos de assets/img
  { look: 'oficina', falas: 2, cena: ato1 },   // falas 1 a 2
  { look: 'planta', falas: 5, cena: ato2 },   // falas 3 a 7
  { look: 'palco', falas: 5, cena: ato3 },   // falas 8 a 12
] });
