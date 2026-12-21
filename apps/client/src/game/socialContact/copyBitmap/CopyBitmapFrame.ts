// Gerado de `socialContact/copyBitmap/CopyBitmapFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Shape } from "@ddt/flash/display/Shape";
import { CopyBitmapMode } from "./CopyBitmapMode";
import { Point } from "@ddt/flash/geom/Point";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { CopyBitmapManager } from "./CopyBitmapManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { DrawImage } from "../../com/pickgliss/ui/image/DrawImage";

export class CopyBitmapFrame extends Sprite {
  declare _pointViewArr: Sprite[];
  declare _areaView: Sprite;
  declare _bgView: Shape;
  declare _mode: CopyBitmapMode;
  declare _nowPonitView: Sprite;
  declare _copyOkBt: BaseButton;
  declare _copyCancelBt: BaseButton;
  declare _oldPoint: Point;

  constructor(param1: CopyBitmapMode) {
    super();
    $init(this);
    this._mode = param1;
    this._init();
    this._addStartEvt();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, false, LayerManager.NONE_BLOCKGOUND);
  }

  _init(): void {
    this._pointViewArr = [];
    var _loc1_: number = 0;
    while (_loc1_ < 8) {
      this._pointViewArr[_loc1_] = this._buildPointView();
      this._pointViewArr[_loc1_].buttonMode = true;
      _loc1_++;
    }
    this._bgView = new Shape();
    this._areaView = new Sprite();
    this._areaView.buttonMode = true;
    this._copyOkBt = ComponentFactory.Instance.creatComponentByStylename("CopyBitmap.copyOkBt");
    this._copyCancelBt = ComponentFactory.Instance.creatComponentByStylename("CopyBitmap.copyCanceBt");
    this._upDataView(new Event("*"));
  }

  _buildPointView(): Sprite {
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16711935);
    _loc1_.graphics.drawRect(-5, -5, 10, 10);
    return _loc1_;
  }

  _addStartEvt(): void {
    this._mode.addEventListener(CopyBitmapMode.CHANGE_MODE, $m(this, "_upDataView"));
  }

  _stageStartDown(param1: MouseEvent): void {
    this._mode.startX = this._mode.endX = int(StageReferance.stage.mouseX);
    this._mode.startY = this._mode.endY = int(StageReferance.stage.mouseY);
    this._mode.ponitID = 3;
    this._nowPonitView = this._pointViewArr[3];
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "_stageStartDown"));
    this.addEventListener(Event.ENTER_FRAME, $m(this, "_thisInFrame"));
  }

  _stageStartUp(param1: MouseEvent): void {
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "_thisInFrame"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "_stageStartUp"));
    this._addEvt();
  }

  _addEvt(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 8) {
      this._pointViewArr[_loc1_].addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "_pointViewDown"));
      _loc1_++;
    }
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_UP, $m(this, "_stageUp"));
    this._copyCancelBt.addEventListener(MouseEvent.CLICK, $m(this, "_clickCancelBt"));
    this._copyOkBt.addEventListener(MouseEvent.CLICK, $m(this, "_clickOkBt"));
    this._areaView.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "_areaViewDown"));
    this._areaView.addEventListener(MouseEvent.MOUSE_UP, $m(this, "_areaViewUp"));
  }

  _areaViewDown(param1: MouseEvent): void {
    this._oldPoint = new Point();
    this._oldPoint.x = StageReferance.stage.mouseX;
    this._oldPoint.y = StageReferance.stage.mouseY;
    this._areaView.addEventListener(Event.ENTER_FRAME, $m(this, "_areaViewMove"));
  }

  _areaViewUp(param1: MouseEvent): void {
    this._areaView.removeEventListener(Event.ENTER_FRAME, $m(this, "_areaViewMove"));
  }

  _areaViewMove(param1: Event): void {
    this._mode.startX = int(this._mode.startX + (StageReferance.stage.mouseX - this._oldPoint.x));
    this._mode.endX = int(this._mode.endX + (StageReferance.stage.mouseX - this._oldPoint.x));
    this._mode.startY = int(this._mode.startY + (StageReferance.stage.mouseY - this._oldPoint.y));
    this._mode.endY = int(this._mode.endY + (StageReferance.stage.mouseY - this._oldPoint.y));
    this._oldPoint.x = StageReferance.stage.mouseX;
    this._oldPoint.y = StageReferance.stage.mouseY;
  }

  _pointViewDown(param1: MouseEvent): void {
    this._mode.ponitID = this._pointViewArr.indexOf(param1.currentTarget);
    this._nowPonitView = (param1.currentTarget as Sprite);
    switch (this._mode.ponitID) {
      case 0:
        this._nowPonitView.startDrag(false, new Rectangle(this._nowPonitView.x, 0, 1, StageReferance.stage.height));
        break;
      case 1:
        this._nowPonitView.startDrag(false, new Rectangle(0, 0, StageReferance.stage.width, StageReferance.stage.height));
        break;
      case 2:
        this._nowPonitView.startDrag(false, new Rectangle(0, this._nowPonitView.y, StageReferance.stage.width, 1));
        break;
      case 3:
        this._nowPonitView.startDrag(false, new Rectangle(0, 0, StageReferance.stage.width, StageReferance.stage.height));
        break;
      case 4:
        this._nowPonitView.startDrag(false, new Rectangle(this._nowPonitView.x, 0, 1, StageReferance.stage.height));
        break;
      case 5:
        this._nowPonitView.startDrag(false, new Rectangle(0, 0, StageReferance.stage.width, StageReferance.stage.height));
        break;
      case 6:
        this._nowPonitView.startDrag(false, new Rectangle(0, this._nowPonitView.y, StageReferance.stage.width, 1));
        break;
      case 7:
        this._nowPonitView.startDrag(false, new Rectangle(0, 0, StageReferance.stage.width, StageReferance.stage.height));
    }
    this.addEventListener(Event.ENTER_FRAME, $m(this, "_thisInFrame"));
  }

  _thisInFrame(param1: Event): void {
    switch (this._mode.ponitID) {
      case 0:
        this._mode.startY = int(StageReferance.stage.mouseY);
        break;
      case 1:
        this._mode.endX = int(StageReferance.stage.mouseX);
        this._mode.startY = int(StageReferance.stage.mouseY);
        break;
      case 2:
        this._mode.endX = int(StageReferance.stage.mouseX);
        break;
      case 3:
        this._mode.endX = int(StageReferance.stage.mouseX);
        this._mode.endY = int(StageReferance.stage.mouseY);
        break;
      case 4:
        this._mode.endY = int(StageReferance.stage.mouseY);
        break;
      case 5:
        this._mode.startX = int(StageReferance.stage.mouseX);
        this._mode.endY = int(StageReferance.stage.mouseY);
        break;
      case 6:
        this._mode.startX = int(StageReferance.stage.mouseX);
        break;
      case 7:
        this._mode.startX = int(StageReferance.stage.mouseX);
        this._mode.startY = int(StageReferance.stage.mouseY);
    }
  }

  _stageUp(param1: MouseEvent): void {
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "_thisInFrame"));
    if (this._nowPonitView) {
      this._nowPonitView.stopDrag();
    }
  }

  _upDataView(param1: Event): void {
    this._bgView.graphics.clear();
    this._bgView.graphics.beginFill(0, 0.5);
    this._bgView.graphics.drawRect(0, 0, this._mode.startX, StageReferance.stage.height);
    this._bgView.graphics.drawRect(this._mode.startX, 0, this._mode.endX - this._mode.startX, this._mode.startY);
    this._bgView.graphics.drawRect(this._mode.startX, this._mode.endY, this._mode.endX - this._mode.startX, StageReferance.stage.height - this._mode.endY);
    this._bgView.graphics.drawRect(this._mode.endX, 0, StageReferance.stage.width - this._mode.endX, StageReferance.stage.height);
    this.addChild(this._bgView);
    this._areaView.graphics.clear();
    this._areaView.graphics.beginFill(65535, 1);
    this._areaView.graphics.drawRect(this._mode.startX, this._mode.startY, this._mode.endX - this._mode.startX, this._mode.endY - this._mode.startY);
    this._areaView.alpha = 0;
    this.addChild(this._areaView);
    this._pointViewArr[0].x = (this._mode.startX + this._mode.endX) / 2;
    this._pointViewArr[0].y = this._mode.startY;
    this.addChild(this._pointViewArr[0]);
    this._pointViewArr[1].x = this._mode.endX;
    this._pointViewArr[1].y = this._mode.startY;
    this.addChild(this._pointViewArr[1]);
    this._pointViewArr[2].x = this._mode.endX;
    this._pointViewArr[2].y = (this._mode.startY + this._mode.endY) / 2;
    this.addChild(this._pointViewArr[2]);
    this._pointViewArr[3].x = this._mode.endX;
    this._pointViewArr[3].y = this._mode.endY;
    this.addChild(this._pointViewArr[3]);
    this._pointViewArr[4].x = (this._mode.startX + this._mode.endX) / 2;
    this._pointViewArr[4].y = this._mode.endY;
    this.addChild(this._pointViewArr[4]);
    this._pointViewArr[5].x = this._mode.startX;
    this._pointViewArr[5].y = this._mode.endY;
    this.addChild(this._pointViewArr[5]);
    this._pointViewArr[6].x = this._mode.startX;
    this._pointViewArr[6].y = (this._mode.startY + this._mode.endY) / 2;
    this.addChild(this._pointViewArr[6]);
    this._pointViewArr[7].x = this._mode.startX;
    this._pointViewArr[7].y = this._mode.startY;
    this.addChild(this._pointViewArr[7]);
    this._copyCancelBt.x = this._mode.endX - this._copyCancelBt.width > this._mode.startX - this._copyCancelBt.width ? Number(Number(this._mode.endX - this._copyCancelBt.width)) : Number(Number(this._mode.startX - this._copyCancelBt.width));
    this._copyCancelBt.y = this._mode.endY + this._copyCancelBt.height / 2 > this._mode.startY + this._copyCancelBt.height / 2 ? Number(Number(this._mode.endY + this._copyCancelBt.height / 2)) : Number(Number(this._mode.startY + this._copyCancelBt.height / 2));
    this.addChild(this._copyCancelBt);
    this._copyOkBt.x = this._copyCancelBt.x - this._copyOkBt.width;
    this._copyOkBt.y = this._copyCancelBt.y;
    this.addChild(this._copyOkBt);
  }

  _clickCancelBt(param1: MouseEvent): void {
    CopyBitmapManager.Instance.close();
  }

  _clickOkBt(param1: MouseEvent): void {
    this.visible = false;
    CopyBitmapManager.Instance.saveBmp();
  }

  dispose(): void {
    if (this._areaView) {
      this.removeChild(this._areaView);
    }
    this._areaView = null;
    if (this._bgView) {
      this.removeChild(this._bgView);
    }
    this._bgView = null;
    this._nowPonitView = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._pointViewArr.length) {
      if (this._pointViewArr[_loc1_] != null) {
        this.removeChild(this._pointViewArr[_loc1_]);
      }
      this._pointViewArr[_loc1_] = null;
      _loc1_++;
    }
    this._pointViewArr = null;
    if (this._copyOkBt) {
      ObjectUtils.disposeObject(this._copyOkBt);
    }
    this._copyOkBt = null;
    if (this._copyCancelBt) {
      ObjectUtils.disposeObject(this._copyCancelBt);
    }
    this._copyCancelBt = null;
  }

  kelisTest(): void {
    var kelis: DrawImage = null;
    kelis = null;
    var clickKelis: Function = null;
    clickKelis = (param1: MouseEvent): void => {
      kelis.ellipseWidth += 10;
    };
    kelis = ComponentFactory.Instance.creat("kelisImage");
    this.addChild(kelis);
    kelis.addEventListener(MouseEvent.CLICK, clickKelis);
  }

}
$class(CopyBitmapFrame, "socialContact.copyBitmap.CopyBitmapFrame", {
  fields(this: CopyBitmapFrame) {
    this._pointViewArr ??= null;
    this._areaView ??= null;
    this._bgView ??= null;
    this._mode ??= null;
    this._nowPonitView ??= null;
    this._copyOkBt ??= null;
    this._copyCancelBt ??= null;
    this._oldPoint ??= null;
  },
});
