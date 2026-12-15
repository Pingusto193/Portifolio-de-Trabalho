import { banco } from '../../servidor/banco.mjs';
import { criarHandler } from '../../servidor/rotas.mjs';

export const config = {
  path: '/api/demo',
};

export default criarHandler(process.env, banco(process.env));
