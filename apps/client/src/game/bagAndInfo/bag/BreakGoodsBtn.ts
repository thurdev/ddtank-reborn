// Gerado de `bagAndInfo/bag/BreakGoodsBtn.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m } from "@ddt/flash/as3";
import { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import { IDragable } from "../../ddt/interfaces/IDragable";
import { BagCell } from "../cell/BagCell";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { DragManager } from "../../ddt/manager/DragManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { DragEffect } from "../cell/DragEffect";
import { ICell } from "../../ddt/interfaces/ICell";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import type { BreakGoodsView } from "./BreakGoodsView";
import type { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";

export class BreakGoodsBtn extends SimpleBitmapButton {
  declare _dragTarget: BagCell;
  declare _enabel: boolean;
  declare win: BreakGoodsView;
  declare myColorMatrix_filter: ColorMatrixFilter;
  declare lightingFilter: ColorMatrixFilter;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    this.buttonMode = true;
    this.initEvent();
  }

  __mouseClick(param1: MouseEvent): void {
    if (!PlayerManager.Instance.Self.bagLocked) {
      this.dragStart(param1.stageX, param1.stageY);
    }
  }

  dragStart(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    DragManager.startDrag(this, this, ComponentFactory.Instance.creatBitmap("bagAndInfo.bag.breakIconAsset"), param1, param2, DragEffect.MOVE);
  }

  dragStop(param1: DragEffect): void {
    var _loc2_: BagCell = null;
    if (param1.action == DragEffect.MOVE && $is(param1.target, ICell)) {
      _loc2_ = $as(param1.target, BagCell);
      if (_loc2_) {
        if (_loc2_.itemInfo.Count > 1 && _loc2_.itemInfo.BagType != 11) {
          this._dragTarget = _loc2_;
          SoundManager.instance.play("008");
          if (this.win == null) {
            this.win = ComponentFactory.Instance.creatComponentByStylename("breakGoodsView");
          }
          else {
            this.win.dispose();
            this.win = null;
            this.win = ComponentFactory.Instance.creatComponentByStylename("breakGoodsView");
          }
          this.win.cell = _loc2_;
          this.win.show();
        }
      }
    }
  }

  breakBack(): void {
    if (this._dragTarget) {}
    if (this.stage) {
      this.dragStart(this.stage.mouseX, this.stage.mouseY);
    }
  }

  getSource(): IDragable {
    return this;
  }

  getDragData(): any {
    return this;
  }

  removeEvents(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
    this.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__removeFromStage"));
  }

  dispose(): void {
    this.removeEvents();
    if (this._dragTarget) {
      this._dragTarget.locked = false;
    }
    PlayerManager.Instance.Self.Bag.unLockAll();
    if (this.win != null) {
      this.win.dispose();
    }
    this.win = null;
    super.dispose();
  }

  __addToStage(param1: Event): void {
  }

  __removeFromStage(param1: Event): void {
  }

  cancelBack(): void {
    if (this._dragTarget) {
      this._dragTarget.locked = false;
    }
  }

}
$class(BreakGoodsBtn, "bagAndInfo.bag.BreakGoodsBtn", {
  implements: [IDragable],
  fields(this: BreakGoodsBtn) {
    this._dragTarget ??= null;
    this._enabel ??= false;
    this.win ??= null;
    this.myColorMatrix_filter ??= null;
    this.lightingFilter ??= null;
  },
});
