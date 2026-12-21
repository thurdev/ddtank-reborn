// Gerado de `com/hurlant/crypto/prng/IPRNG.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";

export interface IPRNG {
  init(param1: ByteArray): void;
  next(): number;
  dispose(): void;
  getPoolSize(): number;
  toString(): string;
}
export const IPRNG = $interface("com.hurlant.crypto.prng.IPRNG");
