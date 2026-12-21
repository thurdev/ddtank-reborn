// Gerado de `bagAndInfo/bag/ContinueGoodsBtn.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m, int } from "@ddt/flash/as3";
import { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import { IDragable } from "../../ddt/interfaces/IDragable";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { DragManager } from "../../ddt/manager/DragManager";
import { DragEffect } from "../cell/DragEffect";
import { BagCell } from "../cell/BagCell";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { EquipType } from "../../ddt/data/EquipType";
import { AddPricePanel } from "../../ddt/view/goods/AddPricePanel";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ContinueGoodsBtn extends SimpleBitmapButton {
  declare _isContinueGoods: boolean;

  constructor() {
    super();
    this._isContinueGoods = false;
    this.addEvt();
  }

  addEvt(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "clickthis"));
  }

  removeEvt(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "clickthis"));
  }

  clickthis(param1: MouseEvent): void {
    var _loc2_: Bitmap = null;
    SoundManager.instance.play("008");
    if (this._isContinueGoods == false) {
      this._isContinueGoods = true;
      _loc2_ = ComponentFactory.Instance.creatBitmap("bagAndInfo.bag.continueIconAsset");
      DragManager.startDrag(this, this, _loc2_, param1.stageX, param1.stageY, DragEffect.MOVE, false);
    }
    else {
      this._isContinueGoods = false;
    }
  }

  getSource(): IDragable {
    return this;
  }

  dragStop(param1: DragEffect): void {
    var _loc2_: BagCell = null;
    _loc2_ = null;
    if (this._isContinueGoods && $is(param1.target, BagCell)) {
      _loc2_ = $as(param1.target, BagCell);
      _loc2_.locked = false;
      this._isContinueGoods = false;
      if (ShopManager.Instance.canAddPrice(_loc2_.itemInfo.TemplateID) && _loc2_.itemInfo.getRemainDate() != int.MAX_VALUE && !EquipType.isProp(_loc2_.itemInfo)) {
        AddPricePanel.Instance.setInfo(_loc2_.itemInfo, false);
        AddPricePanel.Instance.show();
        return;
      }
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.cantAddPrice"));
      return;
    }
    this._isContinueGoods = false;
  }

  get isContinueGoods(): boolean {
    return this._isContinueGoods;
  }

}
$class(ContinueGoodsBtn, "bagAndInfo.bag.ContinueGoodsBtn", {
  implements: [IDragable],
  fields(this: ContinueGoodsBtn) {
    this._isContinueGoods ??= false;
  },
  describe: "v:_isContinueGoods:Boolean;a:isContinueGoods:Boolean:readonly",
});
