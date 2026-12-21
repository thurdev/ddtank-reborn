// Gerado de `game/view/control/PsychicBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $keys, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Point } from "@ddt/flash/geom/Point";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { Shape } from "@ddt/flash/display/Shape";
import { SimpleBox } from "../../objects/SimpleBox";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { BitmapManager } from "../../../ddt/manager/BitmapManager";
import { ChangeNumToolTip } from "../../../ddt/view/tips/ChangeNumToolTip";
import { ChangeNumToolTipInfo } from "../../../ddt/view/tips/ChangeNumToolTipInfo";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { Player } from "../../model/Player";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import type { LocalPlayer } from "../../model/LocalPlayer";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { Graphics } from "@ddt/flash/display/Graphics";
import type { BitmapShape } from "../../../ddt/display/BitmapShape";

export class PsychicBar extends Sprite {
  declare _self: LocalPlayer;
  declare _back: DisplayObject;
  declare _localPsychic: number;
  declare _numField: PsychicShape;
  declare _movie: MovieClip;
  declare _ghostBoxCenter: Point;
  declare _ghostBitmapPool: any;
  declare _mouseArea: MouseArea;

  constructor(param1: LocalPlayer) {
    var $pre__self: LocalPlayer = null;
    $pre__self = param1;
    super(...$pre(new.target, { "_self": $pre__self }, []) as []);
    $init(this);
    this.configUI();
    this.mouseEnabled = false;
  }

  configUI(): void {
    this._back = ComponentFactory.Instance.creatBitmap("asset.game.PsychicBar.back");
    this.addChild(this._back);
    this._ghostBoxCenter = new Point((this._back.width >> 1) - 20, (this._back.height >> 1) - 20);
    this._movie = ClassUtils.CreatInstance("asset.game.PsychicBar.movie");
    this._movie.mouseEnabled = false;
    this._movie.mouseChildren = false;
    PositionUtils.setPos(this._movie, "PsychicBar.MoviePos");
    this.addChild(this._movie);
    this._numField = new PsychicShape();
    this._numField.setNum(this._self.psychic);
    this._numField.x = this._back.width - this._numField.width >> 1;
    this._numField.y = this._back.height - this._numField.height >> 1;
    this.addChild(this._numField);
    this._mouseArea = new MouseArea(48);
    this.addChild(this._mouseArea);
  }

  addEvent(): void {
    this._self.addEventListener(LivingEvent.PSYCHIC_CHANGED, $m(this, "__psychicChanged"));
    this._self.addEventListener(LivingEvent.BOX_PICK, $m(this, "__pickBox"));
  }

  boxTweenComplete(param1: DisplayObject): void {
    ObjectUtils.disposeObject(param1);
  }

  __pickBox(param1: LivingEvent): void {
    var _loc3_: Shape = null;
    var _loc4_: Rectangle = null;
    _loc3_ = null;
    _loc4_ = null;
    var _loc2_: SimpleBox = $as(param1.paras[0], SimpleBox);
    if (_loc2_.isGhost) {
      _loc3_ = this.getGhostShape(_loc2_.subType);
      this.addChild(_loc3_);
      _loc4_ = _loc2_.getBounds(this);
      _loc3_.x = _loc4_.x;
      _loc3_.y = _loc4_.y;
      TweenLite.to(_loc3_, 0.3 + 0.3 * Math.random(), { "x": this._ghostBoxCenter.x, "y": this._ghostBoxCenter.y, "onComplete": $m(this, "boxTweenComplete"), "onCompleteParams": [_loc3_] });
    }
  }

  __psychicChanged(param1: LivingEvent): void {
    this._numField.setNum(this._self.psychic);
    this._numField.x = this._back.width - this._numField.width >> 1;
    this._mouseArea.setPsychic(this._self.psychic);
  }

  removeEvent(): void {
    this._self.removeEventListener(LivingEvent.PSYCHIC_CHANGED, $m(this, "__psychicChanged"));
    this._self.removeEventListener(LivingEvent.BOX_PICK, $m(this, "__pickBox"));
  }

  enter(): void {
    this.addEvent();
  }

  leaving(): void {
    this.removeEvent();
  }

  dispose(): void {
    var _loc1_: any = null;
    var _loc2_: BitmapData = null;
    this.removeEvent();
    TweenLite.killTweensOf(this);
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    ObjectUtils.disposeObject(this._numField);
    this._numField = null;
    ObjectUtils.disposeObject(this._mouseArea);
    this._mouseArea = null;
    if (this._movie) {
      this._movie.stop();
      ObjectUtils.disposeObject(this._movie);
      this._movie = null;
    }
    this._self = null;
    for (_loc1_ of $keys(this._ghostBitmapPool)) {
      _loc2_ = $as(this._ghostBitmapPool[_loc1_], BitmapData);
      if (_loc2_) {
        _loc2_.dispose();
      }
      delete this._ghostBitmapPool[_loc1_];
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  getGhostShape(param1: number): Shape {
    param1 |= 0;
    var _loc4_: BitmapData = null;
    var _loc6_: MovieClip = null;
    var _loc2_: Shape = new Shape();
    var _loc3_: string = "ghost" + param1;
    if (this._ghostBitmapPool.hasOwnProperty(_loc3_)) {
      _loc4_ = this._ghostBitmapPool[_loc3_];
    }
    else {
      _loc6_ = $as(ClassUtils.CreatInstance("asset.game.GhostBox" + (param1 - 1)), MovieClip);
      _loc6_.gotoAndStop("shot");
      _loc4_ = new BitmapData(_loc6_.width, _loc6_.height, true, 0);
      _loc4_.draw(_loc6_);
      $dset(this._ghostBitmapPool, _loc3_, _loc4_);
    }
    var _loc5_: Graphics = _loc2_.graphics;
    _loc5_.beginBitmapFill(_loc4_);
    _loc5_.drawRect(0, 0, _loc4_.width, _loc4_.height);
    _loc5_.endFill();
    return _loc2_;
  }

}
$class(PsychicBar, "game.view.control.PsychicBar", {
  implements: [Disposeable],
  fields(this: PsychicBar) {
    this._self ??= null;
    this._back ??= null;
    this._localPsychic ??= 0;
    this._numField ??= null;
    this._movie ??= null;
    this._ghostBoxCenter ??= null;
    this._ghostBitmapPool ??= null;
    this._mouseArea ??= null;
    this._ghostBitmapPool = new Object();
  },
});

class PsychicShape extends Sprite {
  declare _nums: BitmapShape[];
  declare _num: number;
  declare _bitmapMgr: BitmapManager;

  constructor() {
    super();
    $init(this);
    this._bitmapMgr = BitmapManager.getBitmapMgr(BitmapManager.GameView);
    this.mouseEnabled = false;
    this.mouseChildren = false;
    this.draw();
  }

  draw(): void {
    var _loc3_: BitmapShape = null;
    this.clear();
    var _loc1_: string = this._num.toString();
    var _loc2_: number = _loc1_.length;
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_) {
      _loc3_ = this._bitmapMgr.creatBitmapShape("asset.game.PsychicBar.Num" + _loc1_.substr(_loc4_, 1));
      if (_loc4_ > 0) {
        _loc3_.x = this._nums[_loc4_ - 1].x + this._nums[_loc4_ - 1].width;
      }
      this.addChild(_loc3_);
      this._nums.push(_loc3_);
      _loc4_++;
    }
  }

  clear(): void {
    var _loc1_: BitmapShape = this._nums.shift();
    while (_loc1_) {
      _loc1_.dispose();
      _loc1_ = this._nums.shift();
    }
  }

  setNum(param1: number): void {
    param1 |= 0;
    if (this._num != param1) {
      this._num = param1;
      this.draw();
    }
  }

  dispose(): void {
    this.clear();
    ObjectUtils.disposeObject(this._bitmapMgr);
    this._bitmapMgr = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PsychicShape, "game.view.control.PsychicShape", {
  implements: [Disposeable],
  fields(this: PsychicShape) {
    this._nums ??= null;
    this._num = 0;
    this._bitmapMgr ??= null;
    this._nums = [];
  },
});

class MouseArea extends Sprite {
  declare _tipData: string;
  declare _tipPanel: ChangeNumToolTip;
  declare _tipInfo: ChangeNumToolTipInfo;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    var _loc2_: Graphics = this.graphics;
    _loc2_.beginFill(0, 0);
    _loc2_.drawCircle(param1, param1, param1);
    _loc2_.endFill();
    this.addTip();
    this.addEvent();
  }

  setPsychic(param1: number): void {
    param1 |= 0;
    this._tipInfo.current = param1;
    this._tipPanel.tipData = this._tipInfo;
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  dispose(): void {
    this.removeEvent();
    this.__mouseOut(null);
    ObjectUtils.disposeObject(this._tipPanel);
    this._tipPanel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  addTip(): void {
    this._tipPanel = new ChangeNumToolTip();
    this._tipInfo = new ChangeNumToolTipInfo();
    this._tipInfo.currentTxt = ComponentFactory.Instance.creatComponentByStylename("game.DanderStrip.currentTxt");
    this._tipInfo.title = LanguageMgr.GetTranslation("tank.game.PsychicBar.Title");
    this._tipInfo.current = 0;
    this._tipInfo.total = Player.MaxPsychic;
    this._tipInfo.content = LanguageMgr.GetTranslation("tank.game.PsychicBar.Content");
    this._tipPanel.tipData = this._tipInfo;
    this._tipPanel.mouseChildren = false;
    this._tipPanel.mouseEnabled = false;
  }

  __mouseOut(param1: MouseEvent): void {
    if (this._tipPanel && this._tipPanel.parent) {
      this._tipPanel.parent.removeChild(this._tipPanel);
    }
  }

  __mouseOver(param1: MouseEvent): void {
    var _loc2_: Rectangle = null;
    _loc2_ = this.getBounds(LayerManager.Instance.getLayerByType(LayerManager.STAGE_TOP_LAYER));
    this._tipPanel.x = _loc2_.right;
    this._tipPanel.y = _loc2_.top - this._tipPanel.height;
    LayerManager.Instance.addToLayer(this._tipPanel, LayerManager.STAGE_TOP_LAYER, false);
  }

}
$class(MouseArea, "game.view.control.MouseArea", {
  implements: [Disposeable],
  fields(this: MouseArea) {
    this._tipData ??= null;
    this._tipPanel ??= null;
    this._tipInfo ??= null;
  },
});
