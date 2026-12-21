// Gerado de `equipretrieve/view/RetrieveCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $pre } from "@ddt/flash/as3";
import { StoreCell } from "../../store/StoreCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Point } from "@ddt/flash/geom/Point";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { DragEffect } from "../../bagAndInfo/cell/DragEffect";
import { RetrieveController } from "../RetrieveController";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { BagInfo } from "../../ddt/data/BagInfo";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { RetrieveModel } from "../RetrieveModel";
import { DragManager } from "../../ddt/manager/DragManager";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { InteractiveEvent } from "../../com/pickgliss/events/InteractiveEvent";

export class RetrieveCell extends StoreCell {
  declare bg: Sprite;
  declare bgBit: Bitmap;

  static readonly SHINE_XY: number = 1;
  static readonly SHINE_SIZE: number = 96;

  constructor(param1: number) {
    param1 |= 0;
    var $pre_bg: Sprite = null;
    $pre_bg = new Sprite();
    super(...$pre(new.target, { "bg": $pre_bg }, [$pre_bg, param1]) as [any, any]);
    this.bg.addChild(this.bgBit);
    this.setContentSize(62, 62);
    this.PicPos = new Point(10, 10);
  }

  startShine(): void {
    this._shiner.x = RetrieveCell.SHINE_XY;
    this._shiner.y = RetrieveCell.SHINE_XY;
    this._shiner.width = this._shiner.height = RetrieveCell.SHINE_SIZE;
    super.startShine();
  }

  createChildren(): void {
    super.createChildren();
    if (this._tbxCount) {
      ObjectUtils.disposeObject(this._tbxCount);
    }
    this._tbxCount = ComponentFactory.Instance.creat("equipretrieve.goodsCountText");
    this._tbxCount.mouseEnabled = false;
    this.addChild(this._tbxCount);
  }

  dragDrop(param1: DragEffect): void {
    RetrieveController.Instance.shine = false;
    if (PlayerManager.Instance.Self.bagLocked) {
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_.BagType == BagInfo.STOREBAG && this.info != null) {
      return;
    }
    if (_loc2_ && param1.action != DragEffect.SPLIT) {
      param1.action = DragEffect.NONE;
      SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, this.index, 1);
      RetrieveModel.Instance.setSavePlaceType(_loc2_, this.index);
      param1.action = DragEffect.NONE;
      DragManager.acceptDrag(this);
    }
  }

  __doubleClickHandler(param1: InteractiveEvent): void {
    if (!this.DoubleClickEnabled) {
      return;
    }
    if (this.info == null) {
      return;
    }
    if (($as(param1.currentTarget, BagCell)).info != null) {
      if (($as(param1.currentTarget, BagCell)).info != null) {
        SocketManager.Instance.out.sendMoveGoods(BagInfo.STOREBAG, this.index, RetrieveModel.Instance.getSaveCells(this.index).BagType, RetrieveModel.Instance.getSaveCells(this.index).Place);
        if (!this.mouseSilenced) {
          SoundManager.instance.play("008");
        }
      }
    }
  }

  dispose(): void {
    super.dispose();
    if (this.bgBit) {
      ObjectUtils.disposeObject(this.bgBit);
    }
    if (this.bg) {
      ObjectUtils.disposeObject(this.bg);
    }
    if (this._tbxCount) {
      ObjectUtils.disposeObject(this._tbxCount);
    }
    this.bgBit = null;
    this.bg = null;
    this._tbxCount = null;
  }

}
$class(RetrieveCell, "equipretrieve.view.RetrieveCell", {
  fields(this: RetrieveCell) {
    this.bg ??= null;
    this.bgBit ??= null;
    this.bgBit = ComponentFactory.Instance.creatBitmap("equipretrieve.trieveCell0");
  },
});
