// Gerado de `ddt/view/buff/buffButton/LabyrinthBuffButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BuffButton } from "./BuffButton";
import { LabyrinthBuffTipView } from "./LabyrinthBuffTipView";
import { BuffInfo } from "../../../data/BuffInfo";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Point } from "@ddt/flash/geom/Point";
import { PositionUtils } from "../../../utils/PositionUtils";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import type { VBox } from "../../../../com/pickgliss/ui/controls/container/VBox";

export class LabyrinthBuffButton extends BuffButton {
  declare _labyrinthBuffTipView: LabyrinthBuffTipView;
  declare _helpViewShow: boolean;

  constructor() {
    super("asset.core.LabyrinthBuffAsset");
    this._tipDirctions = "7,4,5,1";
    this.initView();
  }

  initView(): void {
    this.info = new BuffInfo(BuffInfo.LABYRINTH_BUFF);
    this.info.description = LanguageMgr.GetTranslation("ddt.buffinfo.labyrinthBuffhelp");
    this.buttonMode = true;
    this.useHandCursor = true;
  }

  __onclick(param1: MouseEvent): void {
    var _loc2_: Point = null;
    super.__onclick(param1);
    if (!this._helpViewShow) {
      param1.stopImmediatePropagation();
      this._labyrinthBuffTipView = new LabyrinthBuffTipView();
      this._helpViewShow = true;
      _loc2_ = this.localToGlobal(new Point(this.x + this.width, this.y + this.height));
      _loc2_.x -= 252;
      PositionUtils.setPos(this._labyrinthBuffTipView, _loc2_);
      LayerManager.Instance.addToLayer(this._labyrinthBuffTipView, LayerManager.GAME_DYNAMIC_LAYER);
      this.stage.addEventListener(MouseEvent.CLICK, $m(this, "__closeChairChnnel"));
    }
    else if (this._labyrinthBuffTipView) {
      this._labyrinthBuffTipView.dispose();
      this._labyrinthBuffTipView = null;
      this._helpViewShow = false;
    }
  }

  __closeChairChnnel(param1: MouseEvent): void {
    if (!this._labyrinthBuffTipView) {
      return;
    }
    if (!(param1.stageX >= this._labyrinthBuffTipView.x && param1.stageX <= this._labyrinthBuffTipView.x + this._labyrinthBuffTipView.width && param1.stageY >= this._labyrinthBuffTipView.y && param1.stageY <= this._labyrinthBuffTipView.y + this._labyrinthBuffTipView.height)) {
      this.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__closeChairChnnel"));
      if (this._labyrinthBuffTipView) {
        this._labyrinthBuffTipView.dispose();
        this._labyrinthBuffTipView = null;
        this._helpViewShow = false;
      }
    }
  }

  checkIsVBoxChild(param1: any, param2: VBox): boolean {
    var _loc3_: number = 0;
    while (_loc3_ < param2.numChildren) {
      if (param1 == param2.getChildAt(_loc3_)) {
        return true;
      }
      _loc3_++;
    }
    return false;
  }

  dispose(): void {
    if (this._labyrinthBuffTipView) {
      this._labyrinthBuffTipView.dispose();
      this._labyrinthBuffTipView = null;
    }
    super.dispose();
  }

}
$class(LabyrinthBuffButton, "ddt.view.buff.buffButton.LabyrinthBuffButton", {
  fields(this: LabyrinthBuffButton) {
    this._labyrinthBuffTipView ??= null;
    this._helpViewShow = false;
  },
});
