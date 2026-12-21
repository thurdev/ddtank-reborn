// Gerado de `ddt/view/tips/FriendGroupTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { FriendGroupTItem } from "./FriendGroupTItem";
import { PlayerManager } from "../../manager/PlayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { CustomInfo } from "../../../im/info/CustomInfo";

export class FriendGroupTip extends Sprite {
  declare _bg: ScaleBitmapImage;
  declare _vbox: VBox;
  declare _itemArr: any[];

  constructor() {
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creatComponentByStylename("friendsGroupTip.bg");
    this._vbox = ComponentFactory.Instance.creatComponentByStylename("friendsGroupTip.ItemContainer");
    this.addChild(this._bg);
    this.addChild(this._vbox);
    this._itemArr = new Array();
  }

  update(param1: string): void {
    var _loc4_: FriendGroupTItem = null;
    this.clearItem();
    var _loc2_: CustomInfo[] = PlayerManager.Instance.customList;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length - 1) {
      _loc4_ = new FriendGroupTItem();
      _loc4_.info = _loc2_[_loc3_];
      _loc4_.NickName = param1;
      this._vbox.addChild(_loc4_);
      this._itemArr.push(_loc4_);
      _loc3_++;
    }
    this._bg.height = _loc2_.length * 21;
  }

  clearItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._itemArr.length) {
      if (this._itemArr[_loc1_]) {
        ObjectUtils.disposeObject(this._itemArr[_loc1_]);
      }
      this._itemArr[_loc1_] = null;
      _loc1_++;
    }
    this._itemArr = new Array();
  }

  dispose(): void {
    this.clearItem();
    this._itemArr = null;
    if (this._vbox) {
      ObjectUtils.disposeObject(this._vbox);
    }
    this._vbox = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FriendGroupTip, "ddt.view.tips.FriendGroupTip", {
  implements: [Disposeable],
  fields(this: FriendGroupTip) {
    this._bg ??= null;
    this._vbox ??= null;
    this._itemArr ??= null;
  },
});
