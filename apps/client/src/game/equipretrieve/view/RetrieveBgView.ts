// Gerado de `equipretrieve/view/RetrieveBgView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $keys, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { RetrieveDragInArea } from "./RetrieveDragInArea";
import { Point } from "@ddt/flash/geom/Point";
import { MovieImage } from "../../com/pickgliss/ui/image/MovieImage";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { RetrieveResultCell } from "./RetrieveResultCell";
import { RetrieveCell } from "./RetrieveCell";
import { RetrieveModel } from "../RetrieveModel";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { RetrieveController } from "../RetrieveController";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { EquipType } from "../../ddt/data/EquipType";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { BagInfo } from "../../ddt/data/BagInfo";
import { GlowFilterAnimation } from "../effect/GlowFilterAnimation";
import { AnimationControl } from "../effect/AnimationControl";
import { Event } from "@ddt/flash/events/Event";
import { TimelineLite } from "../../com/greensock/TimelineLite";
import { TweenLite } from "../../com/greensock/TweenLite";
import { MovieClipControl } from "../effect/MovieClipControl";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { StoreCell } from "../../store/StoreCell";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";
import type { RetrieveHelpFrame } from "./RetrieveHelpFrame";
import type { QuickBuyFrame } from "../../ddt/command/QuickBuyFrame";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { RetrieveBagcell } from "./RetrieveBagcell";

export class RetrieveBgView extends Sprite {
  declare _retrieveBt: SelectedButton;
  declare _helpBt: SelectedButton;
  declare _needGoldText: FilterFrameText;
  declare _background: Bitmap;
  declare _dropArea: RetrieveDragInArea;
  declare _pointArray: Point[];
  declare _cells: StoreCell[];
  declare _moveCells: StoreCell[];
  declare _tweenInt: number;
  declare _retrieveBtLightBoo: boolean;
  declare _startStrthTip: MutipleImage;
  declare _trieveShine: MovieImage;
  declare _effectMcArr: MovieImage[];

  constructor() {
    super();
    $init(this);
    this._initView();
    this.addEvt();
  }

  _initView(): void {
    this._background = (ComponentFactory.Instance.creatBitmap("equipretrieve.background") as Bitmap);
    this._retrieveBt = ComponentFactory.Instance.creatComponentByStylename("retrieve.retrieveBt");
    this._trieveShine = ComponentFactory.Instance.creatComponentByStylename("retrieve.trieveBtShine");
    this._trieveShine.mouseEnabled = false;
    this._trieveShine.mouseChildren = false;
    this._needGoldText = ComponentFactory.Instance.creatComponentByStylename("retrieve.needGold");
    this._helpBt = ComponentFactory.Instance.creatComponentByStylename("retrieve.helpBt");
    this._dropArea = new RetrieveDragInArea(this._cells);
    this._startStrthTip = ComponentFactory.Instance.creatComponentByStylename("trieve.ArrowHeadTip");
    this.addChild(this._background);
    this._getCellsPoint();
    this._buildCell();
    this.addChild(this._trieveShine);
    this.addChild(this._retrieveBt);
    this.addChild(this._helpBt);
    this.addChild(this._needGoldText);
    this.addChild(this._startStrthTip);
    this._retrieveBtLightBoo = false;
    this.hideArr();
  }

  _getCellsPoint(): void {
    var _loc2_: Point = null;
    this._pointArray = [];
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("equipretrieve.cellPoint" + _loc1_);
      this._pointArray.push(_loc2_);
      _loc1_++;
    }
  }

  _buildCell(): void {
    var _loc1_: number = 0;
    var _loc2_: StoreCell = null;
    var _loc3_: StoreCell = null;
    _loc1_ = 0;
    _loc2_ = null;
    _loc3_ = null;
    this._cells = [];
    this._moveCells = [];
    _loc1_ = 0;
    while (_loc1_ < 5) {
      if (_loc1_ == 0) {
        _loc2_ = new RetrieveResultCell(_loc1_);
        _loc3_ = new RetrieveResultCell(_loc1_);
        this.addChild(_loc2_);
        this.addChild(_loc3_);
        this.addChild(this._dropArea);
      }
      else {
        _loc2_ = new RetrieveCell(_loc1_);
        _loc3_ = new RetrieveCell(_loc1_);
        this.addChild(_loc2_);
        this.addChild(_loc3_);
      }
      _loc3_.x = _loc2_.x = this._pointArray[_loc1_].x;
      _loc3_.y = _loc2_.y = this._pointArray[_loc1_].y;
      this._cells[_loc1_] = _loc2_;
      _loc3_.visible = false;
      _loc3_.BGVisible = false;
      this._moveCells[_loc1_] = _loc3_;
      RetrieveModel.Instance.setSaveCells(_loc2_, _loc1_);
      _loc1_++;
    }
  }

  startShine(): void {
    var _loc1_: number = 1;
    while (_loc1_ < 5) {
      this._cells[_loc1_].startShine();
      _loc1_++;
    }
  }

  stopShine(): void {
    var _loc1_: number = 1;
    while (_loc1_ < 5) {
      this._cells[_loc1_].stopShine();
      _loc1_++;
    }
  }

  addEvt(): void {
    this._helpBt.addEventListener(MouseEvent.CLICK, $m(this, "clickHelpBt"));
    this._retrieveBt.addEventListener(MouseEvent.CLICK, $m(this, "executeRetrieve"));
  }

  removeEvt(): void {
    this._helpBt.removeEventListener(MouseEvent.CLICK, $m(this, "clickHelpBt"));
    this._retrieveBt.removeEventListener(MouseEvent.CLICK, $m(this, "executeRetrieve"));
  }

  clickHelpBt(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: RetrieveHelpFrame = ComponentFactory.Instance.creatComponentByStylename("retrieve.helpFrame");
    LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  showArr(): void {
    this._startStrthTip.visible = true;
    this._trieveShine.visible = true;
    this._trieveShine.movie.gotoAndPlay(1);
  }

  hideArr(): void {
    this._trieveShine.visible = false;
    this._trieveShine.movie.stop();
    this._startStrthTip.visible = false;
  }

  executeRetrieve(param1: MouseEvent): void {
    var _loc5_: BaseAlerFrame = null;
    var _loc6_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    var _loc2_: number = 1;
    while (_loc2_ < this._cells.length) {
      if (this._cells[_loc2_].info == null) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.equipretrieve.countlack"));
        return;
      }
      _loc2_++;
    }
    if (int(this._needGoldText.text) > PlayerManager.Instance.Self.Gold) {
      _loc5_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.room.RoomIIView2.notenoughmoney.title"), LanguageMgr.GetTranslation("tank.view.GoldInadequate"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc5_.moveEnable = false;
      _loc5_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseV"));
      return;
    }
    var _loc3_: number = 0;
    var _loc4_: number = 1;
    while (_loc4_ < this._cells.length) {
      if (this._cells[_loc4_].itemInfo.IsBinds == true) {
        _loc3_++;
      }
      _loc4_++;
    }
    if (_loc3_ > 0 && _loc3_ < 4) {
      _loc6_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.StoreIIStrengthBG.use"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc6_.moveEnable = false;
      _loc6_.info.enableHtml = true;
      _loc6_.info.mutiline = true;
      _loc6_.addEventListener(FrameEvent.RESPONSE, $m(this, "_bingResponse"));
      return;
    }
    RetrieveController.Instance.viewMouseEvtBoolean = false;
    SocketManager.Instance.out.sendEquipRetrieve();
  }

  _bingResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_bingResponse"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      RetrieveController.Instance.viewMouseEvtBoolean = false;
      SocketManager.Instance.out.sendEquipRetrieve();
    }
    ObjectUtils.disposeObject(_loc2_);
  }

  _responseV(param1: FrameEvent): void {
    var _loc2_: QuickBuyFrame = null;
    SoundManager.instance.play("008");
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseV"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
      _loc2_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
      _loc2_.itemID = EquipType.GOLD_BOX;
      LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  refreshData(param1: Dictionary): void {
    var _loc2_: any = null;
    var _loc3_: number = 0;
    for (_loc2_ of $keys(param1)) {
      if (_loc2_ != "0") {
        _loc3_ = int(_loc2_);
        this._cells[_loc3_].info = PlayerManager.Instance.Self.StoreBag.items.get(_loc2_);
        if (!PlayerManager.Instance.Self.StoreBag.items.get("0")) {
          RetrieveModel.Instance.setSaveInfo(PlayerManager.Instance.Self.StoreBag.items.get(_loc2_), _loc3_);
        }
      }
    }
    if (this._cells["1"].info && this._cells["2"].info && this._cells["3"].info && this._cells["4"].info) {
      this.showArr();
    }
    else {
      this.hideArr();
    }
    if (param1.get("0") && PlayerManager.Instance.Self.StoreBag.items.get("0")) {
      this._moveCells[0].info = param1.get("0");
      RetrieveModel.Instance.setSaveInfo(this._moveCells[0].itemInfo, 0);
      if (this._moveCells[0].info && EquipType.isEquipBoolean(this._moveCells[0].info)) {
        RetrieveController.Instance.retrieveType = 0;
      }
      else {
        RetrieveController.Instance.retrieveType = 1;
      }
      this._cellslightMovie();
    }
  }

  cellDoubleClick(param1: RetrieveBagcell): void {
    var _loc2_: InventoryItemInfo = $as(param1.info, InventoryItemInfo);
    var _loc3_: number = 1;
    while (_loc3_ < this._cells.length) {
      if (this._cells[_loc3_].info == null) {
        SocketManager.Instance.out.sendMoveGoods(param1.bagType, _loc2_.Place, BagInfo.STOREBAG, _loc3_);
        RetrieveModel.Instance.setSavePlaceType(_loc2_, _loc3_);
        return;
      }
      _loc3_++;
    }
    SocketManager.Instance.out.sendMoveGoods(param1.bagType, _loc2_.Place, BagInfo.STOREBAG, 1);
    RetrieveModel.Instance.setSaveInfo(_loc2_, 1);
    RetrieveModel.Instance.setSavePlaceType(_loc2_, 1);
  }

  returnBag(): void {
    var _loc1_: any = null;
    for (_loc1_ of $keys(this._cells)) {
      if (this._cells[_loc1_].info) {
        SocketManager.Instance.out.sendMoveGoods(BagInfo.STOREBAG, int(_loc1_), int(!EquipType.isEquipBoolean(this._cells[_loc1_].info)), -1);
      }
    }
  }

  _cellslightMovie(): void {
    var _loc3_: GlowFilterAnimation = null;
    var _loc1_: AnimationControl = new AnimationControl();
    _loc1_.addEventListener(Event.COMPLETE, $m(this, "_cellslightMovieOver"));
    var _loc2_: number = 1;
    while (_loc2_ < this._moveCells.length) {
      this._moveCells[_loc2_].info = RetrieveModel.Instance.getSaveCells(_loc2_).info;
      this._moveCells[_loc2_].visible = true;
      _loc3_ = new GlowFilterAnimation();
      _loc3_.start(this._moveCells[_loc2_]);
      _loc3_.addMovie(0, 0, 4);
      _loc3_.addMovie(15, 15, 4);
      _loc3_.addMovie(15, 15, 2);
      _loc3_.addMovie(0, 0, 4);
      _loc3_.addMovie(0, 0, 2);
      _loc3_.addMovie(15, 15, 4);
      _loc3_.addMovie(15, 15, 2);
      _loc3_.addMovie(0, 0, 4);
      _loc1_.addMovies(_loc3_);
      _loc2_++;
    }
    SoundManager.instance.play("147");
    _loc1_.startMovie();
  }

  _cellslightMovieOver(param1: Event): void {
    param1.currentTarget.removeEventListener(Event.COMPLETE, $m(this, "_cellslightMovieOver"));
    this._cellsMove();
  }

  _cellsMove(): void {
    var _loc1_: TimelineLite = new TimelineLite({ "onComplete": $m(this, "_tweenlineComplete") });
    var _loc2_: any[] = new Array();
    var _loc3_: any[] = new Array();
    var _loc4_: number = 1;
    while (_loc4_ < this._moveCells.length) {
      _loc2_.push(TweenLite.to(this._moveCells[_loc4_], 0.3, { "x": this._moveCells[0].x + 12, "y": this._moveCells[0].y + 12 }));
      _loc3_.push(TweenLite.to(this._moveCells[_loc4_], 0.2, { "scaleX": 0.5, "scaleY": 0.5, "x": this._moveCells[0].x + 30, "y": this._moveCells[0].y + 30 }));
      _loc4_++;
    }
    _loc1_.appendMultiple(_loc2_);
    _loc1_.appendMultiple(_loc3_);
  }

  _tweenlineComplete(): void {
    var _loc1_: number = 0;
    var _loc8_: TimelineLite = null;
    var _loc10_: number = NaN;
    var _loc11_: number = NaN;
    _loc1_ = 1;
    while (_loc1_ < this._moveCells.length) {
      this._moveCells[_loc1_].x = Number(RetrieveModel.Instance.getSaveCells(_loc1_).oldx);
      this._moveCells[_loc1_].y = Number(RetrieveModel.Instance.getSaveCells(_loc1_).oldy);
      this._moveCells[_loc1_].scaleX = this._moveCells[_loc1_].scaleY = 1;
      this._moveCells[_loc1_].visible = false;
      _loc1_++;
    }
    var _loc2_: MovieImage = (ComponentFactory.Instance.creatComponentByStylename("effectmc0") as MovieImage);
    var _loc3_: MovieImage = (ComponentFactory.Instance.creatComponentByStylename("effectmc1") as MovieImage);
    var _loc4_: MovieImage = (ComponentFactory.Instance.creatComponentByStylename("effectmc2") as MovieImage);
    var _loc5_: MovieImage = (ComponentFactory.Instance.creatComponentByStylename("effectmc3") as MovieImage);
    var _loc6_: MovieImage = (ComponentFactory.Instance.creatComponentByStylename("effectmc4") as MovieImage);
    var _loc7_: MovieClipControl = new MovieClipControl(45);
    this.addChild(_loc2_);
    this.addChild(_loc3_);
    this.addChild(_loc4_);
    this.addChild(this._moveCells[0]);
    this.addChild(_loc5_);
    this.addChild(_loc6_);
    this._effectMcArr = [];
    this._effectMcArr.push(_loc2_);
    this._effectMcArr.push(_loc3_);
    this._effectMcArr.push(_loc4_);
    this._effectMcArr.push(_loc5_);
    this._effectMcArr.push(_loc6_);
    _loc7_.addMovies(_loc2_.movie, 1, _loc2_.movie.totalFrames);
    _loc7_.addMovies(_loc3_.movie, 1, _loc3_.movie.totalFrames);
    _loc7_.addMovies(_loc4_.movie, 1, _loc4_.movie.totalFrames);
    _loc7_.addMovies(_loc5_.movie, 2, _loc5_.movie.totalFrames);
    _loc7_.addMovies(_loc6_.movie, 5, _loc6_.movie.totalFrames);
    _loc7_.startMovie();
    _loc8_ = new TimelineLite({ "onComplete": $m(this, "_tweenline1Complete") });
    this._moveCells[0].info = RetrieveModel.Instance.getSaveCells(0).info;
    this._moveCells[0].visible = true;
    this._moveCells[0].scaleX = this._moveCells[0].scaleY = 0.2;
    var _loc9_: number = this._moveCells[0].x + this._moveCells[0].width / 2;
    _loc10_ = this._moveCells[0].y + this._moveCells[0].height / 2;
    _loc11_ = this._moveCells[0].width / 2;
    var _loc12_: number = this._moveCells[0].height / 2;
    var _loc13_: number = RetrieveModel.Instance.getresultCell().point.x - this.localToGlobal(new Point(this._moveCells[0].x, this._moveCells[0].y)).x + this._moveCells[0].x;
    var _loc14_: number = RetrieveModel.Instance.getresultCell().point.y - this.localToGlobal(new Point(this._moveCells[0].x, this._moveCells[0].y)).y + this._moveCells[0].y;
    this._moveCells[0].scaleX = this._moveCells[0].scaleY = 0.2;
    this._moveCells[0].x = _loc9_ - 0.2 * _loc11_;
    this._moveCells[0].y = _loc10_ - 0.2 * _loc12_;
    _loc8_.append(TweenLite.to(this._moveCells[0], 0.2, { "scaleX": 0.2, "scaleY": 0.2, "x": _loc9_ - 0.2 * _loc11_, "y": _loc10_ - 0.2 * _loc12_ }));
    _loc8_.append(TweenLite.to(this._moveCells[0], 0.2, { "scaleX": 0.8, "scaleY": 0.8, "x": _loc9_ - 0.8 * _loc11_, "y": _loc10_ - 0.8 * _loc12_ }));
    _loc8_.append(TweenLite.to(this._moveCells[0], 1.3, { "scaleX": 0.8, "scaleY": 0.8, "x": _loc9_ - 0.8 * _loc11_, "y": _loc10_ - 0.8 * _loc12_ }));
    _loc8_.append(TweenLite.to(this._moveCells[0], 0.2, { "scaleX": 1.2, "scaleY": 1.2, "x": _loc9_ - 1.2 * _loc11_, "y": _loc10_ - 1.2 * _loc12_ }));
    _loc8_.append(TweenLite.to(this._moveCells[0], 0.5, { "scaleX": 0.5, "scaleY": 0.5, "x": _loc13_, "y": _loc14_ }));
  }

  _tweenline1Complete(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._effectMcArr.length) {
      if (this._effectMcArr[_loc1_]) {
        ObjectUtils.disposeObject(this._effectMcArr[_loc1_]);
      }
      this._effectMcArr[_loc1_] = null;
      _loc1_++;
    }
    this._moveCells[0].x = Number(RetrieveModel.Instance.getSaveCells(0).oldx);
    this._moveCells[0].y = Number(RetrieveModel.Instance.getSaveCells(0).oldy);
    this._moveCells[0].scaleY = 1;
    this._moveCells[0].scaleX = 1;
    this._moveCells[0].visible = false;
    if (RetrieveModel.Instance.isFull == false) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.equipretrieve.success"));
      SocketManager.Instance.out.sendMoveGoods(BagInfo.STOREBAG, 0, RetrieveModel.Instance.getresultCell().bagType, RetrieveModel.Instance.getresultCell().place, 1);
    }
    else {
      SocketManager.Instance.out.sendMoveGoods(BagInfo.STOREBAG, 0, RetrieveModel.Instance.getresultCell().bagType, -1);
    }
    RetrieveController.Instance.viewMouseEvtBoolean = true;
  }

  dispose(): void {
    if (this._retrieveBt) {
      ObjectUtils.disposeObject(this._retrieveBt);
    }
    if (this._background) {
      ObjectUtils.disposeObject(this._background);
    }
    if (this._dropArea) {
      ObjectUtils.disposeObject(this._dropArea);
    }
    if (this._helpBt) {
      ObjectUtils.disposeObject(this._helpBt);
    }
    if (this._startStrthTip) {
      ObjectUtils.disposeObject(this._startStrthTip);
    }
    if (this._trieveShine) {
      ObjectUtils.disposeObject(this._trieveShine);
    }
    if (this._needGoldText) {
      ObjectUtils.disposeObject(this._needGoldText);
    }
    this._needGoldText = null;
    this._trieveShine = null;
    this._startStrthTip = null;
    this._pointArray = null;
    this._retrieveBt = null;
    this._helpBt = null;
    this._dropArea = null;
    this._background = null;
    this.returnBag();
    var _loc1_: number = 0;
    while (_loc1_ < this._cells.length) {
      if (this._cells[_loc1_]) {
        ObjectUtils.disposeObject(this._cells[_loc1_]);
      }
      if (this._moveCells[_loc1_]) {
        ObjectUtils.disposeObject(this._moveCells[_loc1_]);
      }
      this._moveCells[_loc1_] = null;
      this._cells[_loc1_] = null;
      _loc1_++;
    }
    this._cells = null;
    this._moveCells = null;
  }

}
$class(RetrieveBgView, "equipretrieve.view.RetrieveBgView", {
  implements: [Disposeable],
  fields(this: RetrieveBgView) {
    this._retrieveBt ??= null;
    this._helpBt ??= null;
    this._needGoldText ??= null;
    this._background ??= null;
    this._dropArea ??= null;
    this._pointArray ??= null;
    this._cells ??= null;
    this._moveCells ??= null;
    this._tweenInt = 0;
    this._retrieveBtLightBoo ??= false;
    this._startStrthTip ??= null;
    this._trieveShine ??= null;
    this._effectMcArr ??= null;
  },
});
