// Gerado de `game/view/smallMap/SmallMapView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, $statics, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Shape } from "@ddt/flash/display/Shape";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { SmallMapTitleBar } from "./SmallMapTitleBar";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { DragScreen } from "./DragScreen";
import { RoomManager } from "../../../room/RoomManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { setTimeout, getTimer } from "@ddt/flash/utils/functions";
import { BlendMode } from "@ddt/flash/display/BlendMode";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { DragMapAnimation } from "../../animations/DragMapAnimation";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { GameManager } from "../../GameManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MapView } from "../map/MapView";
import type { MissionInfo } from "../../../ddt/data/map/MissionInfo";
import type { Graphics } from "@ddt/flash/display/Graphics";
import type { SmallObject } from "../../../phy/object/SmallObject";
import type { Point } from "@ddt/flash/geom/Point";
import type { LocalPlayer } from "../../model/LocalPlayer";

export class SmallMapView extends Sprite {
  declare _screen: Sprite;
  declare _foreMap: Sprite;
  declare _thingLayer: Sprite;
  declare _mapBorder: Sprite;
  declare _hardTxt: FilterFrameText;
  declare _line: Sprite;
  declare _smallMapContainerBg: Sprite;
  declare _mask: Shape;
  declare _foreMapMask: Shape;
  declare _changeScale: number;
  declare _locked: boolean;
  declare _allowDrag: boolean;
  declare _split: Sprite;
  declare _texts: any[];
  declare _screenMask: Sprite;
  declare _processer: ThingProcesser;
  declare _drawMatrix: Matrix;
  declare _lineRef: BitmapData;
  declare _foreground: Shape;
  declare _dragScreen: Sprite;
  declare _titleBar: SmallMapTitleBar;
  declare _Screen_X: number;
  declare _Screen_Y: number;
  declare _mapBmp: Bitmap;
  declare _mapDeadBmp: Bitmap;
  declare _rateX: number;
  declare _map: MapView;
  declare _rateY: number;
  declare _missionInfo: MissionInfo;
  declare _w: number;
  declare _h: number;
  declare _groundShape: Sprite;
  declare _beadShape: Shape;
  declare _startDrag: boolean;
  declare _child: Dictionary;
  declare _update: boolean;

  static readonly NUMBERS_ARR: any[] = ["tank.game.smallmap.ShineNumber1", "tank.game.smallmap.ShineNumber2", "tank.game.smallmap.ShineNumber3", "tank.game.smallmap.ShineNumber4", "tank.game.smallmap.ShineNumber5", "tank.game.smallmap.ShineNumber6", "tank.game.smallmap.ShineNumber7", "tank.game.smallmap.ShineNumber8", "tank.game.smallmap.ShineNumber9"];
  static MAX_WIDTH: number = 165;
  static MIN_WIDTH: number = 120;
  declare static HARD_LEVEL: any[];
  declare static HARD_LEVEL1: any[];

  constructor(param1: MapView, param2: MissionInfo) {
    super();
    $init(this);
    this._map = param1;
    this._missionInfo = param2;
    this._processer = new ThingProcesser();
    this.initView();
    this.initEvent();
  }

  set locked(param1: boolean) {
    this._locked = param1;
  }

  get locked(): boolean {
    return this._locked;
  }

  set allowDrag(param1: boolean) {
    this._allowDrag = param1;
    if (!this._allowDrag) {
      this.__mouseUp(null);
    }
    this._screen.mouseChildren = this._screen.mouseEnabled = this._allowDrag;
  }

  get rateX(): number {
    return this._rateX;
  }

  get rateY(): number {
    return this._rateY;
  }

  get smallMapW(): number {
    return this._mask.width;
  }

  get smallMapH(): number {
    return this._mask.height;
  }

  setHardLevel(param1: number, param2: number = 0): void {
    param1 |= 0; param2 |= 0;
    if (param2 == 0) {
      this._titleBar.title = SmallMapView.HARD_LEVEL[param1];
    }
    else {
      this._titleBar.title = SmallMapView.HARD_LEVEL1[param1];
    }
  }

  setBarrier(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._titleBar.setBarrier(param1, param2);
  }

  initView(): void {
    this._drawMatrix.a = this._drawMatrix.d = 96 / this._map.bound.height;
    this._w = int(this._drawMatrix.a * this._map.bound.width);
    this._h = int(this._drawMatrix.d * this._map.bound.height);
    if (this._w > 240) {
      this._w = 240;
      this._drawMatrix.a = this._drawMatrix.d = 240 / this._map.bound.width;
      this._h = int(this._drawMatrix.d * this._map.bound.height);
    }
    this._groundShape = new Sprite();
    this.addChild(this._groundShape);
    this._beadShape = new Shape();
    this.addChild(this._beadShape);
    this._screen = new DragScreen(StageReferance.stageWidth * this._drawMatrix.a, StageReferance.stageHeight * this._drawMatrix.d);
    this.addChild(this._screen);
    this._thingLayer = new Sprite();
    this._thingLayer.mouseChildren = this._thingLayer.mouseEnabled = false;
    this.addChild(this._thingLayer);
    this._foreground = new Shape();
    this.addChild(this._foreground);
    this._titleBar = new SmallMapTitleBar(this._missionInfo);
    this._titleBar.width = this._w;
    this._titleBar.y = -this._titleBar.height + 1;
    this.y = this._titleBar.height;
    if (RoomManager.Instance.current.canShowTitle()) {
      this._titleBar.title = SmallMapView.HARD_LEVEL[RoomManager.Instance.current.hardLevel];
    }
    this.addChild(this._titleBar);
    this._lineRef = ComponentFactory.Instance.creatBitmapData("asset.game.lineAsset");
    this.drawBackground();
    this.drawForeground();
    this.updateSpliter();
  }

  get __StartDrag(): boolean {
    return this._startDrag;
  }

  drawBackground(): void {
    var _loc1_: Graphics = this.graphics;
    _loc1_.clear();
    _loc1_.beginBitmapFill(this._lineRef);
    _loc1_.drawRect(0, 0, this._w, this._h);
    _loc1_.endFill();
    this._thingLayer.scrollRect = new Rectangle(0, 0, this._w, this._h);
    _loc1_ = this._thingLayer.graphics;
    _loc1_.clear();
    _loc1_.beginFill(0, 0);
    _loc1_.drawRect(0, 0, this._w, this._h);
    _loc1_.endFill();
  }

  drawForeground(): void {
    var _loc1_: Graphics = this._foreground.graphics;
    _loc1_.clear();
    _loc1_.lineStyle(1, 6710886);
    _loc1_.beginFill(0, 0);
    _loc1_.drawRect(0, 0, this._w, this._h);
    _loc1_.endFill();
  }

  get foreMap(): Sprite {
    return this;
  }

  initViewAsset(): void {
  }

  updateSpliter(): void {
    var _loc3_: MovieClip = null;
    if (this._split == null) {
      return;
    }
    while (this._split.numChildren > 0) {
      this._split.removeChildAt(0);
    }
    this._texts = [];
    var _loc1_: number = this._screen.width / 10;
    this._split.graphics.clear();
    this._split.graphics.lineStyle(1, 16777215, 1);
    var _loc2_: number = 1;
    while (_loc2_ < 10) {
      this._split.graphics.moveTo(_loc1_ * _loc2_, 0);
      this._split.graphics.lineTo(_loc1_ * _loc2_, this._screen.height);
      _loc3_ = ClassUtils.CreatInstance(SmallMapView.NUMBERS_ARR[_loc2_ - 1]);
      _loc3_.x = _loc1_ * _loc2_;
      _loc3_.y = (this._screen.height - _loc3_.height) / 2;
      _loc3_.stop();
      this._split.addChild(_loc3_);
      this._texts.push(_loc3_);
      _loc2_++;
    }
    this._split.graphics.endFill();
  }

  ShineText(param1: number): void {
    param1 |= 0;
    this.large();
    this.drawMask();
    var _loc2_: number = 0;
    while (_loc2_ < param1) {
      setTimeout($m(this, "shineText"), _loc2_ * 1500, _loc2_);
      _loc2_++;
    }
  }

  drawMask(): void {
    var _loc1_: Rectangle = null;
    var _loc2_: Sprite = null;
    _loc1_ = null;
    _loc2_ = null;
    if (this._screenMask == null) {
      _loc1_ = this.getBounds(this.parent);
      this._screenMask = new Sprite();
      this._screenMask.graphics.beginFill(0, 0.8);
      this._screenMask.graphics.drawRect(0, 0, StageReferance.stageWidth, StageReferance.stageHeight);
      this._screenMask.graphics.endFill();
      this._screenMask.blendMode = BlendMode.LAYER;
      _loc2_ = new Sprite();
      _loc2_.graphics.beginFill(0, 1);
      _loc2_.graphics.drawRect(0, 0, _loc1_.width, _loc1_.height);
      _loc2_.graphics.endFill();
      _loc2_.x = this.x;
      _loc2_.y = _loc1_.top;
      _loc2_.blendMode = BlendMode.ERASE;
      this._screenMask.addChild(_loc2_);
    }
    LayerManager.Instance.addToLayer(this._screenMask, LayerManager.GAME_DYNAMIC_LAYER);
  }

  clearMask(): void {
    if (this._screenMask && this._screenMask.parent) {
      this._screenMask.parent.removeChild(this._screenMask);
    }
  }

  large(): void {
    this.scaleY = 3;
    this.scaleX = 3;
    this.x = StageReferance.stageWidth - this.width >> 1;
    this.y = StageReferance.stageHeight - this.height >> 1;
  }

  restore(): void {
    this.scaleY = 1;
    this.scaleX = 1;
    this.x = StageReferance.stageWidth - this.width - 1;
    this.y = this._titleBar.height;
    this.clearMask();
  }

  restoreText(): void {
    var _loc1_: MovieClip = null;
    for (_loc1_ of $each(this._texts)) {
      _loc1_.gotoAndStop(1);
    }
  }

  shineText(param1: number): void {
    param1 |= 0;
    this.restoreText();
    if (this._split == null) {
      this._split = new Sprite();
      this._split.mouseEnabled = false;
      this._split.mouseChildren = false;
      this.addChild(this._split);
      this.updateSpliter();
    }
    if (param1 > 4) {
      ($as(this._texts[4], MovieClip)).play();
    }
    else {
      ($as(this._texts[param1], MovieClip)).play();
    }
  }

  showSpliter(): void {
    if (this._split == null) {
      this._split = new Sprite();
      this._split.mouseEnabled = false;
      this._split.mouseChildren = false;
      this.addChild(this._split);
      this.updateSpliter();
    }
    this._split.visible = true;
  }

  hideSpliter(): void {
    if (this._split != null) {
      this._split.visible = false;
    }
  }

  initEvent(): void {
    this._groundShape.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__click"));
    this._screen.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__mouseDown"));
  }

  removeEvents(): void {
    this._groundShape.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__click"));
    this._screen.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__mouseDown"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__mouseUp"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__mouseMove"));
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__onEnterFrame"));
  }

  __mouseDown(param1: MouseEvent): void {
    this._Screen_X = int(this._screen.x);
    this._Screen_Y = int(this._screen.y);
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__mouseUp"));
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__mouseMove"));
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__onEnterFrame"));
    var _loc2_: Rectangle = this.getBounds(this);
    _loc2_.top = 0;
    _loc2_.right -= this._screen.width;
    _loc2_.bottom -= this._screen.height;
    this._screen.startDrag(false, _loc2_);
    this._startDrag = true;
  }

  __mouseUp(param1: MouseEvent): void {
    this._startDrag = false;
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__mouseUp"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__mouseMove"));
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__onEnterFrame"));
    this._screen.stopDrag();
  }

  get screen(): Sprite {
    return this._screen;
  }

  get screenX(): number {
    return this._Screen_X;
  }

  get screenY(): number {
    return this._Screen_Y;
  }

  __mouseMove(param1: MouseEvent): void {
  }

  __onEnterFrame(param1: Event): void {
    var _loc2_: number = NaN;
    var _loc3_: number = NaN;
    if (this._startDrag) {
      _loc2_ = (this._screen.x + this._screen.width / 2) / this._drawMatrix.a;
      _loc3_ = (this._screen.y + this._screen.height / 2) / this._drawMatrix.d;
      this._map.animateSet.addAnimation(new DragMapAnimation(_loc2_, _loc3_, true));
      if (this._split) {
        this._split.x = this._screen.x;
        this._split.y = this._screen.y;
      }
    }
  }

  update(): void {
    this.draw(true);
    this.drawDead(true);
    this.updateSpliter();
    if (this._split != null) {
      this._split.x = this._screen.x;
      this._split.y = this._screen.y;
    }
  }

  drawDead(param1: boolean = false): void {
    if (!this._map.mapChanged && !param1) {
      return;
    }
    if (!this._map.stone) {
      return;
    }
    var _loc2_: Graphics = this._beadShape.graphics;
    _loc2_.clear();
    _loc2_.beginBitmapFill(this._map.stone.bitmapData, this._drawMatrix, false, true);
    _loc2_.drawRect(0, 0, this._w, this._h);
    _loc2_.endFill();
  }

  draw(param1: boolean = false): void {
    if (!this._map.mapChanged && !param1) {
      return;
    }
    var _loc2_: Graphics = this._groundShape.graphics;
    _loc2_.clear();
    if (!this._map.ground) {
      _loc2_.beginFill(0, 0);
    }
    else {
      _loc2_.beginBitmapFill(this._map.ground.bitmapData, this._drawMatrix, false, true);
    }
    _loc2_.drawRect(0, 0, this._w, this._h);
    _loc2_.endFill();
  }

  setScreenPos(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    var _loc3_: number = NaN;
    var _loc4_: number = NaN;
    var _loc5_: Rectangle = null;
    if (!this._locked && !this._startDrag) {
      _loc3_ = Math.abs(param1 * this._drawMatrix.a);
      _loc4_ = Math.abs(param2 * this._drawMatrix.d);
      _loc5_ = this._screen.getBounds(this);
      if (_loc3_ + this._screen.width >= this._w) {
        this._screen.x = this._w - this._screen.width;
      }
      else if (_loc3_ < 0) {
        this._screen.x = 0;
      }
      else {
        this._screen.x = _loc3_;
      }
      if (_loc4_ + this._screen.height >= this._h) {
        this._screen.y = this._h - this._screen.height;
      }
      else if (_loc4_ < 0) {
        this._screen.y = 0;
      }
      else {
        this._screen.y = _loc4_;
      }
      if (this._split != null) {
        this._split.x = this._screen.x;
        this._split.y = this._screen.y;
      }
    }
  }

  addObj(param1: SmallObject): void {
    if (!param1.onProcess) {
      this.addAnimation(param1);
    }
    this._thingLayer.addChild(param1);
  }

  removeObj(param1: SmallObject): void {
    if (param1.parent == this._thingLayer) {
      this._thingLayer.removeChild(param1);
      if (param1.onProcess) {
        this.removeAnimation(param1);
      }
    }
  }

  updatePos(param1: SmallObject, param2: Point): void {
    if (param1 == null) {
      return;
    }
    param1.x = param2.x * this._drawMatrix.a;
    param1.y = param2.y * this._drawMatrix.d;
    this._thingLayer.addChild(param1);
  }

  addAnimation(param1: SmallObject): void {
    this._processer.addThing(param1);
  }

  removeAnimation(param1: SmallObject): void {
    this._processer.removeThing(param1);
  }

  dispose(): void {
    this.removeEvents();
    this._missionInfo = null;
    if (this._titleBar) {
      ObjectUtils.disposeObject(this._titleBar);
      this._titleBar = null;
    }
    if (this._mapBmp) {
      if (this._mapBmp.parent) {
        this._mapBmp.parent.removeChild(this._mapBmp);
      }
      if (this._mapBmp.bitmapData) {
        this._mapBmp.bitmapData.dispose();
      }
    }
    this._mapBmp = null;
    if (this._mapDeadBmp) {
      if (this._mapDeadBmp.parent) {
        this._mapDeadBmp.parent.removeChild(this._mapDeadBmp);
      }
      if (this._mapDeadBmp.bitmapData) {
        this._mapDeadBmp.bitmapData.dispose();
      }
    }
    this._mapDeadBmp = null;
    if (this._line) {
      ObjectUtils.disposeAllChildren(this._line);
      if (this._line.parent) {
        this._line.parent.removeChild(this._line);
      }
      this._line = null;
    }
    if (this._screen) {
      ObjectUtils.disposeAllChildren(this._screen);
      if (this._screen.parent) {
        this._screen.parent.removeChild(this._screen);
      }
      this._screen = null;
    }
    if (this._smallMapContainerBg) {
      ObjectUtils.disposeAllChildren(this._smallMapContainerBg);
      if (this._smallMapContainerBg.parent) {
        this._smallMapContainerBg.parent.removeChild(this._smallMapContainerBg);
      }
      this._smallMapContainerBg = null;
    }
    if (this._split) {
      ObjectUtils.disposeAllChildren(this._split);
      if (this._split) {
        this._split.parent.removeChild(this._split);
      }
      this._split = null;
    }
    if (this._mapBorder) {
      ObjectUtils.disposeAllChildren(this._mapBorder);
      if (this._mapBorder.parent) {
        this._mapBorder.parent.removeChild(this._mapBorder);
      }
      this._mapBorder = null;
    }
    if (this._map.parent) {
      this._map.parent.removeChild(this._map);
    }
    this._map = null;
    ObjectUtils.disposeAllChildren(this);
    if (this._lineRef) {
      this._lineRef.dispose();
      this._lineRef = null;
    }
    this._processer.dispose();
    this._processer = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  __largeMap(param1: MouseEvent): void {
    this._changeScale = 0.2;
    var _loc2_: number = this._rateX;
    var _loc3_: number = this._rateY;
    this.update();
    this.updateChildPos(_loc2_, _loc3_);
    SoundManager.instance.play("008");
  }

  __smallMap(param1: MouseEvent): void {
    this._changeScale = -0.2;
    var _loc2_: number = this._rateX;
    var _loc3_: number = this._rateY;
    this.update();
    this.updateChildPos(_loc2_, _loc3_);
    SoundManager.instance.play("008");
  }

  updateChildPos(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    var _loc3_: Sprite = null;
    for (_loc3_ of $each(this._child)) {
      _loc3_.x = _loc3_.x / param1 * this._rateX;
      _loc3_.y = _loc3_.y / param2 * this._rateY;
    }
  }

  __click(param1: MouseEvent): void {
    if (!this._locked && this._allowDrag) {
      this._map.animateSet.addAnimation(new DragMapAnimation(param1.localX / this._drawMatrix.a, param1.localY / this._drawMatrix.d));
    }
  }

  __enterFrame(param1: Event): void {
    var _loc2_: number = (this._screen.x + this._screen.width / 2) / this._rateX;
    var _loc3_: number = (this._screen.y + this._screen.height / 2) / this._rateY;
    if (this._split != null) {
      this._split.x = this._screen.x;
      this._split.y = this._screen.y;
    }
    this._map.animateSet.addAnimation(new DragMapAnimation(_loc2_, _loc3_, true));
  }

  moveToPlayer(): void {
    var _loc1_: LocalPlayer = GameManager.Instance.Current.selfGamePlayer;
    var _loc2_: number = _loc1_.pos.x;
    var _loc3_: number = (this._screen.y + this._screen.height / 2) / this._drawMatrix.d;
    this._map.animateSet.addAnimation(new DragMapAnimation(_loc2_, _loc3_, true));
  }

  get titleBar(): SmallMapTitleBar {
    return this._titleBar;
  }

  set enableExit(param1: boolean) {
    this._titleBar.enableExit = param1;
  }

}
$class(SmallMapView, "game.view.smallMap.SmallMapView", {
  implements: [Disposeable],
  fields(this: SmallMapView) {
    this._screen ??= null;
    this._foreMap ??= null;
    this._thingLayer ??= null;
    this._mapBorder ??= null;
    this._hardTxt ??= null;
    this._line ??= null;
    this._smallMapContainerBg ??= null;
    this._mask ??= null;
    this._foreMapMask ??= null;
    this._changeScale = 0.2;
    this._locked ??= false;
    this._allowDrag = true;
    this._split ??= null;
    this._texts ??= null;
    this._screenMask ??= null;
    this._processer ??= null;
    this._drawMatrix ??= null;
    this._lineRef ??= null;
    this._foreground ??= null;
    this._dragScreen ??= null;
    this._titleBar ??= null;
    this._Screen_X ??= 0;
    this._Screen_Y ??= 0;
    this._mapBmp ??= null;
    this._mapDeadBmp ??= null;
    this._rateX ??= NaN;
    this._map ??= null;
    this._rateY ??= NaN;
    this._missionInfo ??= null;
    this._w ??= 0;
    this._h ??= 0;
    this._groundShape ??= null;
    this._beadShape ??= null;
    this._startDrag = false;
    this._child ??= null;
    this._update ??= false;
    this._drawMatrix = new Matrix();
    this._child = new Dictionary();
  },
  describe: "a:locked:Boolean:readwrite;a:allowDrag:Boolean:writeonly;a:rateX:Number:readonly;a:rateY:Number:readonly;a:smallMapW:Number:readonly;a:smallMapH:Number:readonly;a:__StartDrag:Boolean:readonly;a:foreMap:flash.display::Sprite:readonly;a:screen:flash.display::Sprite:readonly;a:screenX:int:readonly;a:screenY:int:readonly;a:titleBar:game.view.smallMap::SmallMapTitleBar:readonly;a:enableExit:Boolean:writeonly",
});
$statics(SmallMapView, ["HARD_LEVEL","HARD_LEVEL1"], () => {
  SmallMapView.HARD_LEVEL = [LanguageMgr.GetTranslation("tank.game.smallmap.simple"), LanguageMgr.GetTranslation("tank.game.smallmap.normal"), LanguageMgr.GetTranslation("tank.game.smallmap.difficulty"), LanguageMgr.GetTranslation("tank.game.smallmap.hero")];
  SmallMapView.HARD_LEVEL1 = [LanguageMgr.GetTranslation("tank.game.smallmap.simple1"), LanguageMgr.GetTranslation("tank.game.smallmap.normal1"), LanguageMgr.GetTranslation("tank.game.smallmap.difficulty1")];
});

class ThingProcesser {
  declare _objectList: SmallObject[];
  declare _startuped: boolean;
  declare _lastTime: number;

  constructor() {
    $init(this);
  }

  addThing(param1: SmallObject): void {
    if (!param1.onProcess) {
      this._objectList.push(param1);
      param1.onProcess = true;
      this.startup();
    }
  }

  removeThing(param1: SmallObject): void {
    if (!param1.onProcess) {
      return;
    }
    var _loc2_: number = this._objectList.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      if (this._objectList[_loc3_] == param1) {
        this._objectList.splice(_loc3_, 1);
        param1.onProcess = false;
        if (this._objectList.length <= 0) {
          this.shutdown();
        }
        return;
      }
      _loc3_++;
    }
  }

  startup(): void {
    if (!this._startuped) {
      this._lastTime = getTimer();
      StageReferance.stage.addEventListener(Event.ENTER_FRAME, $m(this, "__onFrame"));
      this._startuped = true;
    }
  }

  __onFrame(param1: Event): void {
    var _loc5_: SmallObject = null;
    var _loc2_: number = getTimer();
    var _loc3_: number = _loc2_ - this._lastTime;
    var _loc4_: number = getTimer();
    for (_loc5_ of $each(this._objectList)) {
      _loc5_.onFrame(_loc3_);
    }
    this._lastTime = _loc2_;
  }

  shutdown(): void {
    if (this._startuped) {
      this._lastTime = 0;
      StageReferance.stage.removeEventListener(Event.ENTER_FRAME, $m(this, "__onFrame"));
      this._startuped = false;
    }
  }

  dispose(): void {
    this.shutdown();
    var _loc1_: SmallObject = this._objectList.shift();
    while (_loc1_ != null) {
      _loc1_.onProcess = false;
      _loc1_ = this._objectList.shift();
    }
    this._objectList = null;
  }

}
$class(ThingProcesser, "game.view.smallMap.ThingProcesser", {
  fields(this: ThingProcesser) {
    this._objectList ??= null;
    this._startuped = false;
    this._lastTime = 0;
    this._objectList = [];
  },
});
