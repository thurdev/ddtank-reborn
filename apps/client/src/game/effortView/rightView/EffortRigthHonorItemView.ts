// Gerado de `effortView/rightView/EffortRigthHonorItemView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { EffortRigthItemView } from "./EffortRigthItemView";
import { EffortManager } from "../../ddt/manager/EffortManager";

export class EffortRigthHonorItemView extends EffortRigthItemView {
  static readonly MAX_HEIGHT: number = 110;
  static readonly MIN_HEIGHT: number = 90;

  constructor() {
    super();
  }

  update(): void {
    this.initMaxHeight();
    this.updateComponent();
    this.updateSelectState();
    this.updateDisplayObjectPos();
  }

  updateComponent(): void {
    super.updateComponent();
    this.honorName();
  }

  initMaxHeight(): void {
    if (this._info && !this._info.CompleteStateInfo && this._info.effortRewardArray && this._info.CanHide && EffortManager.Instance.isSelf) {
      this._info.maxHeight = EffortRigthHonorItemView.MAX_HEIGHT;
    }
    else if (this._info) {
      this._info.maxHeight = EffortRigthHonorItemView.MIN_HEIGHT;
    }
  }

}
$class(EffortRigthHonorItemView, "effortView.rightView.EffortRigthHonorItemView");
