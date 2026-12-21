// Gerado de `texpSystem/view/TexpCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { ShineObject } from "../../ddt/command/ShineObject";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { InteractiveEvent } from "../../com/pickgliss/events/InteractiveEvent";
import { DoubleClickManager } from "../../com/pickgliss/utils/DoubleClickManager";
import { DragEffect } from "../../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { EquipType } from "../../ddt/data/EquipType";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { BagInfo } from "../../ddt/data/BagInfo";
import { DragManager } from "../../ddt/manager/DragManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class TexpCell extends BagCell {
  declare _shiner: ShineObject;

  constructor() {
    var _loc1_: Sprite = new Sprite();
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.texpSystem.itemBg");
    _loc1_.addChild(_loc2_);
    super(0, null, true, _loc1_);
    this._shiner = new ShineObject(ComponentFactory.Instance.creat("asset.texpSystem.cellShine"));
    this.addChild(this._shiner);
    this._shiner.mouseEnabled = false;
    this._shiner.mouseChildren = false;
    var _loc3_: Rectangle = ComponentFactory.Instance.creatCustomObject("texpSystem.texpCell.content");
    this.setContentSize(_loc3_.width, _loc3_.height);
    this.PicPos = new Point(_loc3_.x, _loc3_.y);
  }

  initEvent(): void {
    super.initEvent();
    this.addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    DoubleClickManager.Instance.enableDoubleClick(this);
  }

  removeEvent(): void {
    super.removeEvent();
    this.removeEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    DoubleClickManager.Instance.disableDoubleClick(this);
  }

  dragDrop(param1: DragEffect): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_ && param1.action != DragEffect.SPLIT) {
      param1.action = DragEffect.NONE;
      if (_loc2_.CategoryID != EquipType.TEXP) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("texpSystem.view.TexpCell.typeError"));
        return;
      }
      SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, 0, _loc2_.Count, true);
      param1.action = DragEffect.NONE;
      DragManager.acceptDrag(this);
    }
  }

  createChildren(): void {
    super.createChildren();
    if (this._tbxCount) {
      ObjectUtils.disposeObject(this._tbxCount);
    }
    this._tbxCount = ComponentFactory.Instance.creat("texpSystem.txtCount");
    this._tbxCount.mouseEnabled = false;
    this.addChild(this._tbxCount);
  }

  onMouseOver(param1: MouseEvent): void {
  }

  onMouseOut(param1: MouseEvent): void {
  }

  startShine(): void {
    this._shiner.shine();
  }

  stopShine(): void {
    this._shiner.stopShine();
  }

  __clickHandler(param1: InteractiveEvent): void {
    if (this._info && !this.locked && this.stage && this.allowDrag) {
      SoundManager.instance.playButtonSound();
    }
    this.dragStart();
  }

  dispose(): void {
    if (this._shiner) {
      ObjectUtils.disposeObject(this._shiner);
      this._shiner = null;
    }
    super.dispose();
  }

}
$class(TexpCell, "texpSystem.view.TexpCell", {
  fields(this: TexpCell) {
    this._shiner ??= null;
  },
});
