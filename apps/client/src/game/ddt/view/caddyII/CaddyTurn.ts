// Gerado de `ddt/view/caddyII/CaddyTurn.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $is, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { BaseCell } from "../../../bagAndInfo/cell/BaseCell";
import { Timer } from "@ddt/flash/utils/Timer";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { MovieClipWrapper } from "../../../road7th/utils/MovieClipWrapper";
import { CaddyModel } from "./CaddyModel";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../utils/PositionUtils";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { Shape } from "@ddt/flash/display/Shape";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ItemManager } from "../../manager/ItemManager";
import { EquipType } from "../../data/EquipType";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { Linear } from "../../../com/greensock/easing/Linear";
import { TweenMax } from "../../../com/greensock/TweenMax";
import { Elastic } from "../../../com/greensock/easing/Elastic";
import { setTimeout } from "@ddt/flash/utils/functions";
import { SoundManager } from "../../manager/SoundManager";
import { Video } from "@ddt/flash/media/Video";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { Point } from "@ddt/flash/geom/Point";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class CaddyTurn extends Sprite {
  declare _turnSprite: Sprite;
  declare _selectSprite: Sprite;
  declare _selectedCell: BaseCell;
  declare _cellNow: BaseCell;
  declare _goodsNameTxt: FilterFrameText;
  declare _selectedGoodsInfo: InventoryItemInfo;
  declare _cells: BaseCell[];
  declare _templateIDList: number[];
  declare _timer: Timer;
  declare _showCellAble: boolean;
  declare _cellNumber: number;
  declare _movie: MovieClip;
  declare _turnStartFrame: number;
  declare _showItemFrame: number;
  declare _turnEndFrame: number;
  declare _itemsScale: number;
  declare _getMovie: MovieClipWrapper;
  declare _box: ItemTemplateInfo;
  declare _caddyType: number;

  static readonly TURN_COMPLETE: string = "caddy_turn_complete";
  static readonly TIMER_DELAY: number = 100;

  constructor(param1: FilterFrameText) {
    super();
    $init(this);
    this.init(param1);
    this.initEvents();
  }

  setCaddyType(param1: number): void {
    param1 |= 0;
    if (this._caddyType != param1) {
      this._caddyType = param1;
      this.configMovie();
    }
  }

  configMovie(): void {
    var _loc1_: MovieClip = this._movie;
    if (this._caddyType == CaddyModel.Gold_Caddy) {
      this._movie = ComponentFactory.Instance.creat("ddt.view.caddyII.Gold_videoAsset");
    }
    else if (this._caddyType == CaddyModel.Silver_Caddy) {
      this._movie = ComponentFactory.Instance.creat("ddt.view.caddyII.Silver_videoAsset");
    }
    else {
      this._movie = ComponentFactory.Instance.creat("ddt.view.caddyII.videoAsset");
    }
    var _loc2_: number = 0;
    while (_loc2_ < this._movie.currentLabels.length) {
      if (this._movie.currentLabels[_loc2_].name == "turn") {
        this._turnStartFrame = int(this._movie.currentLabels[_loc2_].frame);
      }
      else if (this._movie.currentLabels[_loc2_].name == "showItems") {
        this._showItemFrame = int(this._movie.currentLabels[_loc2_].frame);
      }
      else if (this._movie.currentLabels[_loc2_].name == "turnEnd") {
        this._turnEndFrame = int(this._movie.currentLabels[_loc2_].frame);
      }
      _loc2_++;
    }
    PositionUtils.setPos(this._movie, "caddy.moviePos");
    this.addChildAt(this._movie, 0);
    if (_loc1_ && _loc1_ != this._movie) {
      _loc1_.removeEventListener(Event.ENTER_FRAME, $m(this, "__frameHandler"));
      this.disposeMovie(_loc1_);
      ObjectUtils.disposeObject(_loc1_);
    }
  }

  init(param1: FilterFrameText): void {
    this.configMovie();
    this._getMovie = new MovieClipWrapper(ComponentFactory.Instance.creatCustomObject("MovieGet"));
    this._getMovie.stop();
    this.addChild(this._getMovie.movie);
    this._turnSprite = ComponentFactory.Instance.creatCustomObject("caddy.turnSprite");
    this.addChild(this._turnSprite);
    this._goodsNameTxt = param1;
    var _loc2_: Point = ComponentFactory.Instance.creatCustomObject("caddy.selectCellSize");
    var _loc3_: Shape = new Shape();
    _loc3_.graphics.beginFill(16777215, 0);
    _loc3_.graphics.drawRect(0, 0, _loc2_.x, _loc2_.y);
    _loc3_.graphics.endFill();
    this._selectSprite = ComponentFactory.Instance.creatCustomObject("caddy.turnSprite");
    this._selectedCell = new BaseCell(_loc3_);
    this._selectedCell.x = this._selectedCell.width / -2;
    this._selectedCell.y = this._selectedCell.height / -2;
    this._selectSprite.addChild(this._selectedCell);
    this.addChild(this._selectSprite);
    this._timer = new Timer(CaddyTurn.TIMER_DELAY);
    this._timer.stop();
    this._cells = [];
  }

  initEvents(): void {
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "_oneComplete"));
  }

  removeEvens(): void {
    this._movie.removeEventListener(Event.ENTER_FRAME, $m(this, "__frameHandler"));
    this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "_oneComplete"));
    this._getMovie.removeEventListener(Event.COMPLETE, $m(this, "__getMovieComplete"));
  }

  createCells(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: BaseCell = null;
    _loc1_ = 0;
    _loc2_ = 0;
    _loc3_ = null;
    var _loc4_: BaseCell = null;
    this._cells = [];
    _loc1_ = int(Math.floor(Math.random() * this._templateIDList.length));
    _loc2_ = 0;
    while (_loc2_ < this._templateIDList.length) {
      _loc3_ = new BaseCell(ComponentFactory.Instance.creatBitmap("asset.caddy.caddyCellBG"));
      _loc3_.info = ItemManager.Instance.getTemplateById(this._templateIDList[_loc2_]);
      _loc3_.x = _loc3_.width / -2;
      _loc3_.y = _loc3_.height / -2;
      this._turnSprite.addChild(_loc3_);
      _loc3_.visible = false;
      if (_loc2_ == _loc1_) {
        _loc4_ = new BaseCell(ComponentFactory.Instance.creatBitmap("asset.caddy.caddyCellBG"));
        _loc4_.info = this._selectedGoodsInfo;
        _loc4_.x = _loc4_.width / -2;
        _loc4_.y = _loc4_.height / -2;
        this._turnSprite.addChild(_loc4_);
        this._cells.push(_loc4_);
        _loc4_.visible = false;
      }
      this._cells.push(_loc3_);
      _loc2_++;
    }
    this._turnSprite.scaleX = this._itemsScale;
    this._turnSprite.scaleY = this._itemsScale;
  }

  _oneComplete(param1: TimerEvent): void {
    this._cells[this._cellNumber].visible = !!this._showCellAble ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    if (this._cellNow == null) {
      this._cellNow = this._cells[this._cellNumber];
    }
    else {
      this._cellNow.visible = false;
      this._cellNow = this._cells[this._cellNumber];
    }
    ++this._cellNumber;
    if (this._cellNumber >= this._cells.length) {
      this._cellNumber = 0;
    }
    this._goodsNameTxt.text = this._cellNow.info.Name;
  }

  _timeOut(): void {
    this._clear();
    this.dispatchEvent(new Event(CaddyTurn.TURN_COMPLETE));
  }

  again(): void {
    this._movie.gotoAndPlay(1);
  }

  turn(): void {
    if (this._box.TemplateID == EquipType.CADDY) {
      TweenLite.to(this._turnSprite, 2.5, { "rotationX": -360 * 5, "ease": $m(Linear, "easeNone") });
    }
    else {
      TweenLite.to(this._turnSprite, 3.5, { "rotationX": -360 * 5, "ease": $m(Linear, "easeNone") });
    }
  }

  creatTweenMagnify(param1: number = 1, param2: number = 1.5, param3: number = -1, param4: boolean = true, param5: number = 1100): void {
    param1 = +param1; param2 = +param2; param3 |= 0; param5 |= 0;
    if (this._caddyType == CaddyModel.Gold_Caddy) {
      TweenMax.to(this._selectSprite, param1, { "scaleX": param2, "scaleY": param2, "repeat": param3, "yoyo": param4 });
    }
    else {
      TweenMax.to(this._selectSprite, param1, { "scaleX": param2, "scaleY": param2, "repeat": param3, "yoyo": param4, "ease": $m(Elastic, "easeOut") });
      setTimeout($m(this, "_timeOut"), param5);
    }
  }

  _clear(): void {
    var _loc1_: BaseCell = null;
    this._selectedGoodsInfo = null;
    this._templateIDList = null;
    for (_loc1_ of $each(this._cells)) {
      ObjectUtils.disposeObject(_loc1_);
    }
    this._cells = null;
    TweenMax.killTweensOf(this._selectSprite);
    if (this._selectedCell) {
      this._selectedCell.visible = false;
    }
    if (this._selectSprite) {
      this._selectSprite.scaleX = this._selectSprite.scaleY = 1;
    }
    if (this._goodsNameTxt) {
      this._goodsNameTxt.text = "";
    }
  }

  setTurnInfo(param1: InventoryItemInfo, param2: number[]): void {
    this._selectedGoodsInfo = param1;
    this._templateIDList = param2;
    this.createCells();
  }

  start(param1: ItemTemplateInfo): void {
    this._box = param1;
    if (this._box.TemplateID == EquipType.CADDY) {
      SoundManager.instance.play("155");
    }
    else {
      SoundManager.instance.play("137");
    }
    this._movie.addEventListener(Event.ENTER_FRAME, $m(this, "__frameHandler"));
    this._movie.gotoAndPlay(this._turnStartFrame);
    this.showItems();
    this._showCellAble = false;
    this._turnSprite.visible = true;
  }

  __frameHandler(param1: Event): void {
    if (this._movie.currentFrame == this._showItemFrame) {
      this._showCellAble = true;
      this.turn();
    }
    else if (this._movie.currentFrame == this._turnEndFrame) {
      this._movie.gotoAndStop(this._turnEndFrame + 1);
      this._timer.stop();
      this._turnSprite.visible = false;
      this._selectedCell.info = this._selectedGoodsInfo;
      this._selectedCell.visible = true;
      TweenLite.killDelayedCallsTo(this._turnSprite);
      this._turnSprite.rotationX = 0;
      this._turnSprite.scaleX = 1;
      this._turnSprite.scaleY = 1;
      if (this._caddyType == CaddyModel.Gold_Caddy) {
        this._getMovie.movie.visible = true;
        this._getMovie.gotoAndPlay(1);
        this._getMovie.addEventListener(Event.COMPLETE, $m(this, "__getMovieComplete"));
        TweenMax.to(this._selectSprite, 0.5, { "scaleX": 2, "scaleY": 2, "onComplete": $m(this, "getTweenComplete") });
      }
      else {
        this._goodsNameTxt.text = this._selectedCell.info.Name;
        this.creatTweenMagnify();
      }
    }
  }

  getTweenComplete(): void {
    this._goodsNameTxt.text = this._selectedCell.info.Name;
    this._selectSprite.scaleY = 1.8;
    this._selectSprite.scaleX = 1.8;
    this.creatTweenMagnify(1, 2, -1, true, 3500);
  }

  __getMovieComplete(param1: Event): void {
    this._getMovie.removeEventListener(Event.COMPLETE, $m(this, "__getMovieComplete"));
    this._getMovie.movie.visible = false;
    this._timeOut();
  }

  showItems(): void {
    this._timer.reset();
    this._timer.start();
  }

  disposeMovie(param1: DisplayObjectContainer): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: DisplayObject = null;
    if (param1 != null) {
      if ($is(param1, MovieClip)) {
        (param1 as MovieClip).gotoAndStop(1);
      }
      _loc2_ = param1.numChildren;
      _loc3_ = 0;
      while (_loc3_ < _loc2_) {
        _loc4_ = param1.getChildAt(_loc3_);
        if ($is(_loc4_, Video)) {
          (_loc4_ as Video).clear();
        }
        _loc3_++;
      }
    }
  }

  dispose(): void {
    this.removeEvens();
    if (this._turnSprite) {
      ObjectUtils.disposeObject(this._turnSprite);
    }
    this._turnSprite = null;
    if (this._selectSprite) {
      ObjectUtils.disposeObject(this._selectSprite);
    }
    this._selectSprite = null;
    if (this._selectedCell) {
      ObjectUtils.disposeObject(this._selectedCell);
    }
    this._selectedCell = null;
    if (this._cellNow) {
      ObjectUtils.disposeObject(this._cellNow);
    }
    this._cellNow = null;
    if (this._movie) {
      this.disposeMovie(this._movie);
    }
    ObjectUtils.disposeObject(this._movie);
    this._movie = null;
    if (this._getMovie) {
      ObjectUtils.disposeObject(this._getMovie);
    }
    this._getMovie = null;
    if (this._timer) {
      this._timer.stop();
      this._timer = null;
    }
    var _loc1_: number = 0;
    while (this._cells && _loc1_ < this._cells.length) {
      ObjectUtils.disposeObject(this._cells[_loc1_]);
      _loc1_++;
    }
    this._cells = null;
    this._goodsNameTxt = null;
    this._selectedGoodsInfo = null;
    this._templateIDList = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CaddyTurn, "ddt.view.caddyII.CaddyTurn", {
  implements: [Disposeable],
  fields(this: CaddyTurn) {
    this._turnSprite ??= null;
    this._selectSprite ??= null;
    this._selectedCell ??= null;
    this._cellNow ??= null;
    this._goodsNameTxt ??= null;
    this._selectedGoodsInfo ??= null;
    this._cells ??= null;
    this._templateIDList ??= null;
    this._timer ??= null;
    this._showCellAble = false;
    this._cellNumber = 0;
    this._movie ??= null;
    this._turnStartFrame ??= 0;
    this._showItemFrame ??= 0;
    this._turnEndFrame ??= 0;
    this._itemsScale = 0.9;
    this._getMovie ??= null;
    this._box ??= null;
    this._caddyType = 1;
  },
});
