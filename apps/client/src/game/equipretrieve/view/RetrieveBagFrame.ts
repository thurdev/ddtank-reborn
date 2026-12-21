// Gerado de `equipretrieve/view/RetrieveBagFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BagFrame } from "../../bagAndInfo/bag/BagFrame";
import { RetrieveBagView } from "./RetrieveBagView";
import { PlayerManager } from "../../ddt/manager/PlayerManager";

export class RetrieveBagFrame extends BagFrame {
  constructor() {
    super();
  }

  initView(): void {
    this._bagView = new RetrieveBagView();
    this._bagView.info = PlayerManager.Instance.Self;
    this.addToContent(this._bagView);
  }

}
$class(RetrieveBagFrame, "equipretrieve.view.RetrieveBagFrame");
