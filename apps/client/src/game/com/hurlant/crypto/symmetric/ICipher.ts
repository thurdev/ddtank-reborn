// Gerado de `com/hurlant/crypto/symmetric/ICipher.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";

export interface ICipher {
  encrypt(param1: ByteArray): void;
  dispose(): void;
  getBlockSize(): number;
  toString(): string;
  decrypt(param1: ByteArray): void;
}
export const ICipher = $interface("com.hurlant.crypto.symmetric.ICipher");
