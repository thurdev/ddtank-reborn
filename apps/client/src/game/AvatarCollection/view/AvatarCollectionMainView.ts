// Gerado de `AvatarCollection/view/AvatarCollectionMainView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import { AvatarCollectionUnitView } from "./AvatarCollectionUnitView";
import { AvatarCollectionRightView } from "./AvatarCollectionRightView";
import { AvatarCollectionManager } from "../AvatarCollectionManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { Event } from "@ddt/flash/events/Event";

export class AvatarCollectionMainView extends Sprite {
  declare _bg: Bitmap;
  declare _vbox: VBox;
  declare _unitList: AvatarCollectionUnitView[];
  declare _rightView: AvatarCollectionRightView;
  declare _canActivitySCB: SelectedCheckButton;
  declare _canBuySCB: SelectedCheckButton;

  constructor() {
    super();
    $init(this);
    this.x = -5;
    this.y = 40;
    AvatarCollectionManager.instance.initShopItemInfoList();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    var _loc2_: AvatarCollectionUnitView = null;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.avatarCollMainView.bg");
    this._rightView = new AvatarCollectionRightView();
    PositionUtils.setPos(this._rightView, "avatarColl.mainView.rightViewPos");
    this._canActivitySCB = ComponentFactory.Instance.creatComponentByStylename("avatarColl.canActivitySCB");
    this._canBuySCB = ComponentFactory.Instance.creatComponentByStylename("avatarColl.canBuySCB");
    this._vbox = new VBox();
    PositionUtils.setPos(this._vbox, "avatarColl.mainView.vboxPos");
    this._vbox.spacing = 2;
    this._unitList = [];
    var _loc1_: number = 1;
    while (_loc1_ <= 2) {
      _loc2_ = new AvatarCollectionUnitView(_loc1_, this._rightView);
      _loc2_.addEventListener(AvatarCollectionUnitView.SELECTED_CHANGE, $m(this, "refreshView"), false, 0, true);
      this._vbox.addChild(_loc2_);
      this._unitList.push(_loc2_);
      _loc1_++;
    }
    this.addChild(this._bg);
    this.addChild(this._vbox);
    this.addChild(this._canActivitySCB);
    this.addChild(this._canBuySCB);
    this.addChild(this._rightView);
  }

  initEvent(): void {
    this._canActivitySCB.addEventListener(MouseEvent.CLICK, $m(this, "canActivityChangeHandler"), false, 0, true);
    this._canBuySCB.addEventListener(MouseEvent.CLICK, $m(this, "canBuyChangeHandler"), false, 0, true);
  }

  refreshView(param1: Event): void {
    var _loc3_: AvatarCollectionUnitView = null;
    var _loc2_: AvatarCollectionUnitView = $as(param1.target, AvatarCollectionUnitView);
    for (_loc3_ of $each(this._unitList)) {
      if (_loc3_ != _loc2_) {
        _loc3_.unextendHandler();
      }
    }
    this._vbox.arrange();
  }

  canBuyChangeHandler(param1: MouseEvent): void {
    var _loc2_: AvatarCollectionUnitView = null;
    SoundManager.instance.play("008");
    for (_loc2_ of $each(this._unitList)) {
      _loc2_.isBuyFilter = this._canBuySCB.selected;
    }
    if (this._canBuySCB.selected) {
      this._canActivitySCB.selected = false;
    }
  }

  canActivityChangeHandler(param1: MouseEvent): void {
    var _loc2_: AvatarCollectionUnitView = null;
    SoundManager.instance.play("008");
    for (_loc2_ of $each(this._unitList)) {
      _loc2_.isFilter = this._canActivitySCB.selected;
    }
    if (this._canActivitySCB.selected) {
      this._canBuySCB.selected = false;
    }
  }

  removeEvent(): void {
    this._canActivitySCB.removeEventListener(MouseEvent.CLICK, $m(this, "canActivityChangeHandler"));
    this._canBuySCB.removeEventListener(MouseEvent.CLICK, $m(this, "canBuyChangeHandler"));
  }

  dispose(): void {
    var _loc1_: AvatarCollectionUnitView = null;
    this.removeEvent();
    for (_loc1_ of $each(this._unitList)) {
      _loc1_.removeEventListener(AvatarCollectionUnitView.SELECTED_CHANGE, $m(this, "refreshView"));
    }
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._vbox = null;
    this._unitList = null;
    this._rightView = null;
    this._canActivitySCB = null;
    this._canBuySCB = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AvatarCollectionMainView, "AvatarCollection.view.AvatarCollectionMainView", {
  implements: [Disposeable],
  fields(this: AvatarCollectionMainView) {
    this._bg ??= null;
    this._vbox ??= null;
    this._unitList ??= null;
    this._rightView ??= null;
    this._canActivitySCB ??= null;
    this._canBuySCB ??= null;
  },
});
