// Gerado de `store/fineStore/view/pageBringUp/FineBringUpCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m, int } from "@ddt/flash/as3";
import { LockableBagCell } from "../../../../bagAndInfo/cell/LockableBagCell";
import { Shape } from "@ddt/flash/display/Shape";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../../ddt/manager/LanguageMgr";
import { PositionUtils } from "../../../../ddt/utils/PositionUtils";
import { GoodTipInfo } from "../../../../ddt/view/tips/GoodTipInfo";
import { FineBringUpController } from "../../../FineBringUpController";
import { InteractiveEvent } from "../../../../com/pickgliss/events/InteractiveEvent";
import { DoubleClickManager } from "../../../../com/pickgliss/utils/DoubleClickManager";
import { LatentEnergyManager } from "../../../../latentEnergy/LatentEnergyManager";
import { LatentEnergyEvent } from "../../../../latentEnergy/LatentEnergyEvent";
import { InventoryItemInfo } from "../../../../ddt/data/goods/InventoryItemInfo";
import { SocketManager } from "../../../../ddt/manager/SocketManager";
import { BagInfo } from "../../../../ddt/data/BagInfo";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { IObserver } from "./IObserver";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { ItemTemplateInfo } from "../../../../ddt/data/goods/ItemTemplateInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class FineBringUpCell extends LockableBagCell {
  declare _observer: IObserver;
  declare _text: FilterFrameText;
  declare _latentEnergyItemId: number;
  declare _lastLevel: number;

  constructor(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true, param4: DisplayObject = null, param5: boolean = true) {
    param1 |= 0;
    var _loc6_: Shape = new Shape();
    _loc6_.graphics.beginFill(0, 0);
    _loc6_.graphics.drawRect(0, 0, 65, 65);
    _loc6_.graphics.endFill();
    var _loc7_: Bitmap = new Bitmap(new BitmapData(65, 65));
    _loc7_.bitmapData.draw(_loc6_);
    param4 = _loc7_;
    param4.alpha = 0;
    super(param1, param2, param3, param4, param5);
    this._text = ComponentFactory.Instance.creatComponentByStylename("ddtbagAndInfo.reworkname.Text1");
    this._text.x = 6;
    this._text.y = 21;
    this._text.text = LanguageMgr.GetTranslation("FineBringUpCell.textCell");
    this.addChild(this._text);
    this.lockDisplayObject = ComponentFactory.Instance.creatBitmap("asset.store.bringup.lock");
    PositionUtils.setPos(this.lockDisplayObject, "storeBringUp.leftCellLockPos");
    param5 = false;
  }

  get lastLevel(): number {
    return this._lastLevel;
  }

  set latentEnergyItemId(param1: number) {
    param1 |= 0;
    this._latentEnergyItemId = param1;
    if (this._tipData && $is(this._tipData, GoodTipInfo)) {
      ($as(this._tipData, GoodTipInfo)).latentEnergyItemId = this._latentEnergyItemId;
    }
  }

  get tipStyle(): string {
    return "store.fineStore.view.pageBringUp.FineBringUpUpgradeTip";
  }

  register(param1: IObserver): void {
    this._observer = param1;
  }

  set info(param1: ItemTemplateInfo) {
    super.info = param1;
    param1 && (this._lastLevel = int(param1.Property1));
    if (this._tipData && $is(this._tipData, GoodTipInfo)) {
      ($as(this._tipData, GoodTipInfo)).latentEnergyItemId = this._latentEnergyItemId;
    }
    if (param1 != null) {
      FineBringUpController.getInstance().showNewHandTip();
    }
    this._observer && this._observer.update(param1);
  }

  initEvent(): void {
    super.initEvent();
    this.addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    this.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.enableDoubleClick(this);
    FineBringUpController.getInstance().addEventListener(LatentEnergyManager.EQUIP_MOVE, $m(this, "equipMoveHandler"));
    FineBringUpController.getInstance().addEventListener(LatentEnergyManager.EQUIP_MOVE2, $m(this, "equipMoveHandler2"));
  }

  equipMoveHandler(param1: LatentEnergyEvent): void {
    var _loc2_: LatentEnergyEvent = null;
    if (this.info == param1.info) {
      return;
    }
    if (this.info) {
      _loc2_ = new LatentEnergyEvent(LatentEnergyManager.EQUIP_MOVE2);
      _loc2_.info = $as(this.info, InventoryItemInfo);
      _loc2_.moveType = 3;
      FineBringUpController.getInstance().dispatchEvent(_loc2_);
    }
    this.info = param1.info;
  }

  equipMoveHandler2(param1: LatentEnergyEvent): void {
    if (this.info != param1.info || param1.moveType != 2) {
      return;
    }
    SocketManager.Instance.out.sendMoveGoods(BagInfo.STOREBAG, 0, BagInfo.EQUIPBAG, -1);
    this.info = null;
  }

  __doubleClickHandler(param1: InteractiveEvent): void {
    if (!this.info) {
      return;
    }
    SoundManager.instance.play("008");
    var _loc2_: LatentEnergyEvent = new LatentEnergyEvent(LatentEnergyManager.EQUIP_MOVE2);
    _loc2_.info = $as(this.info, InventoryItemInfo);
    _loc2_.moveType = 2;
    FineBringUpController.getInstance().dispatchEvent(_loc2_);
  }

  removeEvent(): void {
    super.removeEvent();
    this.removeEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    this.removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.disableDoubleClick(this);
    FineBringUpController.getInstance().removeEventListener(LatentEnergyManager.EQUIP_MOVE, $m(this, "equipMoveHandler"));
    FineBringUpController.getInstance().removeEventListener(LatentEnergyManager.EQUIP_MOVE2, $m(this, "equipMoveHandler2"));
  }

  __clickHandler(param1: InteractiveEvent): void {
    SoundManager.instance.play("008");
    this.dragStart();
  }

  clearInfo(): void {
    var _loc1_: LatentEnergyEvent = null;
    if (this.info) {
      _loc1_ = new LatentEnergyEvent(LatentEnergyManager.EQUIP_MOVE2);
      _loc1_.info = $as(this.info, InventoryItemInfo);
      _loc1_.moveType = 2;
      FineBringUpController.getInstance().dispatchEvent(_loc1_);
    }
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    this._observer = null;
    if (this._bg != null) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    if (this._text != null) {
      ObjectUtils.disposeObject(this._text);
      this._text = null;
    }
  }

  set tipStyle(value: any) { super.tipStyle = value; }
}
$class(FineBringUpCell, "store.fineStore.view.pageBringUp.FineBringUpCell", {
  fields(this: FineBringUpCell) {
    this._observer ??= null;
    this._text ??= null;
    this._latentEnergyItemId ??= 0;
    this._lastLevel ??= 0;
  },
  describe: "a:lastLevel:int:readonly;a:latentEnergyItemId:int:writeonly;a:tipStyle:String:readonly;a:info:ddt.data.goods::ItemTemplateInfo:writeonly",
});
