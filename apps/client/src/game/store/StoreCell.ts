// Gerado de `store/StoreCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BagCell } from "../bagAndInfo/cell/BagCell";
import { ShineObject } from "../ddt/command/ShineObject";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { Point } from "@ddt/flash/geom/Point";
import { InteractiveEvent } from "../com/pickgliss/events/InteractiveEvent";
import { DoubleClickManager } from "../com/pickgliss/utils/DoubleClickManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import { BagInfo } from "../ddt/data/BagInfo";
import { SoundManager } from "../ddt/manager/SoundManager";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class StoreCell extends BagCell {
  declare _shiner: ShineObject;
  declare _index: number;
  declare DoubleClickEnabled: boolean;
  declare mouseSilenced: boolean;

  constructor(param1: Sprite, param2: number) {
    param2 |= 0;
    super(0, null, false, param1);
    this._index = param2;
    this._shiner = new ShineObject(ComponentFactory.Instance.creat("asset.store.cellShine"));
    this.addChild(this._shiner);
    this._shiner.mouseEnabled = false;
    this._shiner.mouseChildren = false;
    if (this._cellMouseOverBg) {
      ObjectUtils.disposeObject(this._cellMouseOverBg);
    }
    this._cellMouseOverBg = null;
    this.tipDirctions = "7,5,2,6,4,1";
    this.PicPos = new Point(3, 3);
  }

  createChildren(): void {
    super.createChildren();
    if (this._tbxCount) {
      ObjectUtils.disposeObject(this._tbxCount);
    }
    this._tbxCount = ComponentFactory.Instance.creat("store.stoneCountText");
    this._tbxCount.mouseEnabled = false;
    this.addChild(this._tbxCount);
  }

  initEvent(): void {
    super.initEvent();
    this.addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    this.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.enableDoubleClick(this);
  }

  removeEvent(): void {
    super.removeEvent();
    this.removeEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    this.removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.disableDoubleClick(this);
  }

  __doubleClickHandler(param1: InteractiveEvent): void {
    if (!this.DoubleClickEnabled) {
      return;
    }
    if (this.info == null) {
      return;
    }
    if (($as(param1.currentTarget, BagCell)).info != null) {
      SocketManager.Instance.out.sendMoveGoods(BagInfo.STOREBAG, this.index, this.itemBagType, -1);
      if (!this.mouseSilenced) {
        SoundManager.instance.play("008");
      }
    }
  }

  __clickHandler(param1: InteractiveEvent): void {
    if (this._info && !this.locked && this.stage && this.allowDrag) {
      SoundManager.instance.play("008");
    }
    this.dragStart();
  }

  get itemBagType(): number {
    if (this.info && (this.info.CategoryID == 10 || this.info.CategoryID == 11 || this.info.CategoryID == 12)) {
      return BagInfo.PROPBAG;
    }
    return BagInfo.EQUIPBAG;
  }

  get index(): number {
    return this._index;
  }

  startShine(): void {
    this._shiner.shine();
  }

  stopShine(): void {
    this._shiner.stopShine();
  }

  dispose(): void {
    super.dispose();
    this.removeEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    this.removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.disableDoubleClick(this);
    if (this._shiner) {
      ObjectUtils.disposeObject(this._shiner);
    }
    this._shiner = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StoreCell, "store.StoreCell", {
  fields(this: StoreCell) {
    this._shiner ??= null;
    this._index ??= 0;
    this.DoubleClickEnabled = true;
    this.mouseSilenced = false;
  },
  describe: "v:DoubleClickEnabled:Boolean;v:mouseSilenced:Boolean;a:itemBagType:int:readonly;a:index:int:readonly",
});
