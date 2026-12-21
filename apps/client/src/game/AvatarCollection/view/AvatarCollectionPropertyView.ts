// Gerado de `AvatarCollection/view/AvatarCollectionPropertyView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { AvatarCollectionPropertyCell } from "./AvatarCollectionPropertyCell";
import { AvatarCollectionPropertyTip } from "./AvatarCollectionPropertyTip";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { AvatarCollectionUnitVo } from "../data/AvatarCollectionUnitVo";

export class AvatarCollectionPropertyView extends Sprite {
  declare _propertyCellList: AvatarCollectionPropertyCell[];
  declare _rightArrow: Bitmap;
  declare _tip: AvatarCollectionPropertyTip;
  declare _tipSprite: Sprite;
  declare _completeStatus: number;

  constructor() {
    super();
    $init(this);
    this.x = 22;
    this.y = 252;
    this.mouseEnabled = false;
    this.initView();
    this.initEvent();
  }

  initView(): void {
    var _loc1_: number = 0;
    var _loc2_: AvatarCollectionPropertyCell = null;
    this._propertyCellList = [];
    _loc1_ = 0;
    while (_loc1_ < 7) {
      _loc2_ = new AvatarCollectionPropertyCell(_loc1_);
      _loc2_.x = int(_loc1_ / 4) * 110;
      _loc2_.y = _loc1_ % 4 * 25;
      this.addChild(_loc2_);
      this._propertyCellList.push(_loc2_);
      _loc1_++;
    }
    this._rightArrow = ComponentFactory.Instance.creatBitmap("asset.avatarColl.rightArrows");
    this._rightArrow.visible = false;
    this.addChild(this._rightArrow);
    this._tip = new AvatarCollectionPropertyTip();
    this._tip.visible = false;
    PositionUtils.setPos(this._tip, "avatarColl.propertyView.tipPos");
    this.addChild(this._tip);
    this._tipSprite = new Sprite();
    this._tipSprite.graphics.beginFill(16711680, 0);
    this._tipSprite.graphics.drawRect(-15, -20, 242, 122);
    this._tipSprite.graphics.endFill();
    this.addChild(this._tipSprite);
  }

  initEvent(): void {
    this._tipSprite.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "overHandler"), false, 0, true);
    this._tipSprite.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "outHandler"), false, 0, true);
  }

  overHandler(param1: MouseEvent): void {
    if (this._completeStatus == 0 || this._completeStatus == 1) {
      this._rightArrow.visible = true;
      this._tip.visible = true;
    }
  }

  outHandler(param1: MouseEvent): void {
    this._rightArrow.visible = false;
    this._tip.visible = false;
  }

  refreshView(param1: AvatarCollectionUnitVo): void {
    var _loc2_: AvatarCollectionPropertyCell = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    if (param1) {
      _loc3_ = param1.totalItemList.length;
      _loc4_ = param1.totalActivityItemCount;
      if (_loc4_ < _loc3_ / 2) {
        this._completeStatus = 0;
        this._tip.refreshView(param1, 1);
      }
      else if (_loc4_ == _loc3_) {
        this._completeStatus = 2;
      }
      else {
        this._completeStatus = 1;
        this._tip.refreshView(param1, 2);
      }
    }
    else {
      this._completeStatus = -1;
    }
    for (_loc2_ of $each(this._propertyCellList)) {
      _loc2_.refreshView(param1, this._completeStatus);
    }
  }

  removeEvent(): void {
    this._tipSprite.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "overHandler"));
    this._tipSprite.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "outHandler"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._propertyCellList = null;
    this._rightArrow = null;
    this._tip = null;
    this._tipSprite = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AvatarCollectionPropertyView, "AvatarCollection.view.AvatarCollectionPropertyView", {
  implements: [Disposeable],
  fields(this: AvatarCollectionPropertyView) {
    this._propertyCellList ??= null;
    this._rightArrow ??= null;
    this._tip ??= null;
    this._tipSprite ??= null;
    this._completeStatus = -1;
  },
});
