// Gerado de `effortView/EffortPannelView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { EffortLeftView } from "./leftView/EffortLeftView";
import { EffortRightView } from "./rightView/EffortRightView";
import { EffortFullView } from "./rightView/EffortFullView";
import { EffortRightHonorView } from "./rightView/EffortRightHonorView";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import type { EffortController } from "./EffortController";
import type { Point } from "@ddt/flash/geom/Point";

export class EffortPannelView extends Sprite {
  declare _effortLeftView: EffortLeftView;
  declare _effoetRigthView: EffortRightView;
  declare _effoetFullView: EffortFullView;
  declare _effoetRigthHonorView: EffortRightHonorView;
  declare _controller: EffortController;

  constructor(param1: EffortController) {
    var $pre__controller: EffortController = null;
    $pre__controller = param1;
    super(...$pre(new.target, { "_controller": $pre__controller }, []) as []);
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._effortLeftView = new EffortLeftView(this._controller);
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("effortView.EffortLeftView.EffortLeftViewPos");
    this._effortLeftView.x = _loc1_.x;
    this._effortLeftView.y = _loc1_.y;
    this.addChild(this._effortLeftView);
    this._effoetFullView = new EffortFullView(this._controller);
    this.addChild(this._effoetFullView);
  }

  initEvent(): void {
    this._controller.addEventListener(Event.CHANGE, $m(this, "__rightChange"));
  }

  __rightChange(param1: Event): void {
    var _loc2_: Point = null;
    var _loc3_: Point = null;
    _loc2_ = null;
    _loc3_ = null;
    var _loc4_: Point = null;
    if (this._controller.currentRightViewType == 0) {
      if (this._effoetRigthView) {
        this.removeChild(this._effoetRigthView);
        this._effoetRigthView.dispose();
        this._effoetRigthView = null;
      }
      if (this._effoetRigthHonorView) {
        this.removeChild(this._effoetRigthHonorView);
        this._effoetRigthHonorView.dispose();
        this._effoetRigthHonorView = null;
      }
      if (!this._effoetFullView) {
        this._effoetFullView = new EffortFullView(this._controller);
        _loc2_ = ComponentFactory.Instance.creatCustomObject("effortView.EffortLeftView.EffortFullViewPos");
        this._effoetFullView.x = _loc2_.x;
        this._effoetFullView.y = _loc2_.y;
        this.addChild(this._effoetFullView);
      }
    }
    else if (this._controller.currentRightViewType == 6) {
      if (this._effoetRigthView) {
        this.removeChild(this._effoetRigthView);
        this._effoetRigthView.dispose();
        this._effoetRigthView = null;
      }
      if (this._effoetFullView) {
        this.removeChild(this._effoetFullView);
        this._effoetFullView.dispose();
        this._effoetFullView = null;
      }
      if (!this._effoetRigthHonorView) {
        this._effoetRigthHonorView = new EffortRightHonorView(this._controller);
        _loc3_ = ComponentFactory.Instance.creatCustomObject("effortView.EffortLeftView.EffortRightViewPos");
        this._effoetRigthHonorView.x = _loc3_.x;
        this._effoetRigthHonorView.y = _loc3_.y;
        this.addChild(this._effoetRigthHonorView);
      }
    }
    else {
      if (this._effoetRigthHonorView) {
        this.removeChild(this._effoetRigthHonorView);
        this._effoetRigthHonorView.dispose();
        this._effoetRigthHonorView = null;
      }
      if (this._effoetFullView) {
        this.removeChild(this._effoetFullView);
        this._effoetFullView.dispose();
      }
      this._effoetFullView = null;
      if (!this._effoetRigthView) {
        this._effoetRigthView = new EffortRightView(this._controller);
        _loc4_ = ComponentFactory.Instance.creatCustomObject("effortView.EffortLeftView.EffortRightViewPos");
        this._effoetRigthView.x = _loc4_.x;
        this._effoetRigthView.y = _loc4_.y;
        this.addChild(this._effoetRigthView);
      }
    }
  }

  dispose(): void {
    if (this._effoetRigthView) {
      this.removeChild(this._effoetRigthView);
      this._effoetRigthView.dispose();
      this._effoetRigthView = null;
    }
    if (this._effoetFullView) {
      this.removeChild(this._effoetFullView);
      this._effoetFullView.dispose();
      this._effoetFullView = null;
    }
    if (this._effortLeftView) {
      this.removeChild(this._effortLeftView);
      this._effortLeftView.dispose();
    }
    if (this._effoetRigthHonorView) {
      this.removeChild(this._effoetRigthHonorView);
      this._effoetRigthHonorView.dispose();
      this._effoetRigthHonorView = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(EffortPannelView, "effortView.EffortPannelView", {
  implements: [Disposeable],
  fields(this: EffortPannelView) {
    this._effortLeftView ??= null;
    this._effoetRigthView ??= null;
    this._effoetFullView ??= null;
    this._effoetRigthHonorView ??= null;
    this._controller ??= null;
  },
});
