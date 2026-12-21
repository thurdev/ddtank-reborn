// Gerado de `ddt/data/store/StoreState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class StoreState {
  static readonly BASESTORE: string = "baseStore";
  static readonly CONSORTIASTORE: string = "consortiaStore";
  static readonly CONSORTIAIISTORE: string = "consortiaIIStore";
  static readonly BAGSTORE: string = "bagStore";
  static readonly BAGBASESTORE: string = "bagBaseStore";
  static storeState: string = null;
  static ConsortiaSmithLevel: number = 0;

  constructor() {
    $init(this);
  }

}
$class(StoreState, "ddt.data.store.StoreState");
