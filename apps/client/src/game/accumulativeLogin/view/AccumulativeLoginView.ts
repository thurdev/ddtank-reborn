// Gerado de `accumulativeLogin/view/AccumulativeLoginView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IRightView } from "../../wonderfulActivity/views/IRightView";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import { AccumulativeMovieSprite } from "./AccumulativeMovieSprite";
import { AccumulativeManager } from "../AccumulativeManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { HBox } from "../../com/pickgliss/ui/controls/container/HBox";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { Event } from "@ddt/flash/events/Event";
import type { AccumulativeLoginRewardData } from "../data/AccumulativeLoginRewardData";

export class AccumulativeLoginView extends Sprite {
  declare _back: Bitmap;
  declare _progressBarBack: Bitmap;
  declare _progressBar: Bitmap;
  declare _progressBarItemArr: any[];
  declare _clickSpriteArr: any[];
  declare _progressCompleteItem: MovieClip;
  declare _dayTxtArr: any[];
  declare _loginDayTxt: FilterFrameText;
  declare _loginDayNum: number;
  declare _awardDayNum: number;
  declare _hBox: HBox;
  declare _dataDic: Dictionary;
  declare _selectedDay: number;
  declare _selectedFiveWeaponId: number;
  declare _dayGiftPackDic: Dictionary;
  declare _fiveWeaponArr: any[];
  declare _bagCellBgArr: any[];
  declare _filter: ColorMatrixFilter;
  declare _movieStringArr: any[];
  declare _movieVector: AccumulativeMovieSprite[];
  declare _getButton: SimpleBitmapButton;

  constructor() {
    super();
    $init(this);
    this._movieVector = [];
    this._progressBarItemArr = new Array();
    this._clickSpriteArr = new Array();
    this._dayTxtArr = new Array();
    this._dayGiftPackDic = new Dictionary();
    this._bagCellBgArr = new Array();
    this._fiveWeaponArr = new Array();
  }

  setState(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
  }

  init(): void {
    this.createFilter();
    this.initEvent();
    this.initView();
    this.initData();
    this.initViewWithData();
    this.selectedDay = this._loginDayNum;
  }

  createFilter(): void {
    var _loc1_: any[] = new Array();
    _loc1_ = _loc1_.concat([0.3086, 0.6094, 0.082, 0, 0]);
    _loc1_ = _loc1_.concat([0.3086, 0.6094, 0.082, 0, 0]);
    _loc1_ = _loc1_.concat([0.3086, 0.6094, 0.082, 0, 0]);
    _loc1_ = _loc1_.concat([0, 0, 0, 1, 0]);
    this._filter = new ColorMatrixFilter(_loc1_);
  }

  initEvent(): void {
    AccumulativeManager.instance.addEventListener(AccumulativeManager.ACCUMULATIVE_AWARD_REFRESH, $m(this, "__refreshAward"));
  }

  __refreshAward(param1: Event): void {
    this._loginDayNum = PlayerManager.Instance.Self.accumulativeLoginDays > 7 ? int(int(7)) : int(int(PlayerManager.Instance.Self.accumulativeLoginDays));
    this._awardDayNum = PlayerManager.Instance.Self.accumulativeAwardDays;
    this.checkMovieCanClick();
    if (this._awardDayNum >= this._loginDayNum) {
      this._getButton.enable = false;
    }
    else {
      this._getButton.enable = true;
    }
    this.selectedDay = this._selectedDay;
  }

  initView(): void {
    var _loc5_: FilterFrameText = null;
    var _loc6_: Bitmap = null;
    _loc5_ = null;
    _loc6_ = null;
    var _loc7_: Sprite = null;
    var _loc8_: AccumulativeMovieSprite = null;
    this._back = ComponentFactory.Instance.creat("wonderfulactivity.login.back");
    this.addChild(this._back);
    this._loginDayTxt = ComponentFactory.Instance.creatComponentByStylename("wonderfulactivity.accumulativeLogin.dayTxt");
    this.addChild(this._loginDayTxt);
    var _loc1_: number = 1;
    while (_loc1_ < 8) {
      _loc5_ = ComponentFactory.Instance.creatComponentByStylename("wonderfulactivity.accumulativeLogin.dayTxt");
      this.addChild(_loc5_);
      _loc5_.text = "" + _loc1_;
      _loc5_.x = _loc1_ == 7 ? Number(Number(700)) : Number(Number(334 + 62 * (_loc1_ - 1)));
      _loc5_.y = 150;
      this._dayTxtArr.push(_loc5_);
      _loc1_++;
    }
    this._progressBarBack = ComponentFactory.Instance.creat("wonderfulactivity.login.barback");
    this.addChild(this._progressBarBack);
    this._progressBar = ComponentFactory.Instance.creat("wonderfulactivity.login.bar");
    this.addChild(this._progressBar);
    var _loc2_: number = 0;
    while (_loc2_ < 6) {
      _loc6_ = ComponentFactory.Instance.creat("wonderfulactivity.login.barItem");
      _loc6_.x = 334 + 62 * _loc2_;
      _loc6_.y = 170;
      this.addChild(_loc6_);
      this._progressBarItemArr.push(_loc6_);
      _loc2_++;
    }
    this._progressCompleteItem = ComponentFactory.Instance.creat("wonderfulactivity.login.barCompleteItem");
    this.addChild(this._progressCompleteItem);
    this._progressCompleteItem.y = 170;
    var _loc3_: number = 0;
    while (_loc3_ < 7) {
      _loc7_ = new Sprite();
      _loc7_.buttonMode = true;
      _loc7_.graphics.beginFill(0, 0);
      if (_loc3_ != 6) {
        _loc7_.graphics.drawRect(this._progressBarItemArr[_loc3_].x, 170, this._progressBarItemArr[_loc3_].width, this._progressBarItemArr[_loc3_].height);
      }
      else {
        _loc7_.graphics.drawRect(this._progressBarItemArr[5].x + 58, 170, this._progressBarItemArr[5].width + 8, this._progressBarItemArr[5].height);
      }
      _loc7_.graphics.endFill();
      _loc7_.addEventListener(MouseEvent.CLICK, $m(this, "__showAwardHandler"));
      this.addChild(_loc7_);
      this._clickSpriteArr.push(_loc7_);
      _loc3_++;
    }
    this._hBox = ComponentFactory.Instance.creatComponentByStylename("wonderful.accumulativeLogin.Hbox");
    this.addChild(this._hBox);
    var _loc4_: number = 0;
    while (_loc4_ < this._movieStringArr.length) {
      _loc8_ = new AccumulativeMovieSprite(this._movieStringArr[_loc4_]);
      _loc8_.addEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
      this.addChild(_loc8_);
      PositionUtils.setPos(_loc8_, "wonderful.accumulativeLogin.moviePos" + (_loc4_ + 1));
      this._movieVector.push(_loc8_);
      _loc4_++;
    }
    this._getButton = ComponentFactory.Instance.creatComponentByStylename("wonderful.ActivityState.GetButton");
    this.addChild(this._getButton);
    this._getButton.enable = false;
  }

  __showAwardHandler(param1: MouseEvent): void {
    var _loc2_: number = this._clickSpriteArr.indexOf(param1.target);
    if (_loc2_ != -1 && _loc2_ + 1 != this.selectedDay) {
      this.selectedDay = _loc2_ + 1;
    }
  }

  __onClickHandler(param1: MouseEvent): void {
    var _loc2_: AccumulativeMovieSprite = null;
    if (this._loginDayNum < 7) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("wonderfulactivity.accumulativelogin.txt"));
      return;
    }
    if (param1.currentTarget.state == 3) {
      return;
    }
    for (_loc2_ of $each(this._movieVector)) {
      if (_loc2_ == param1.currentTarget) {
        _loc2_.state = 3;
        this._selectedFiveWeaponId = _loc2_.data.ID;
      }
      else {
        _loc2_.state = 1;
      }
    }
  }

  __onOverHandler(param1: MouseEvent): void {
    ($as(param1.target, MovieClip)).gotoAndPlay(2);
  }

  checkMovieCanClick(): void {
    var _loc1_: AccumulativeMovieSprite = null;
    var _loc2_: AccumulativeMovieSprite = null;
    if (this._loginDayNum >= 7 && this._awardDayNum >= 7) {
      for (_loc1_ of $each(this._movieVector)) {
        _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
        _loc1_.state = 1;
      }
    }
    if (this._loginDayNum >= 7 && this._awardDayNum < 7) {
      for (_loc2_ of $each(this._movieVector)) {
        _loc2_.state = 2;
      }
    }
  }

  initData(): void {
    this._loginDayNum = PlayerManager.Instance.Self.accumulativeLoginDays > 7 ? int(int(7)) : int(int(PlayerManager.Instance.Self.accumulativeLoginDays));
    this._awardDayNum = PlayerManager.Instance.Self.accumulativeAwardDays;
    if (this._awardDayNum < this._loginDayNum && this._awardDayNum < 7) {
      this._getButton.enable = true;
      this._getButton.addEventListener(MouseEvent.CLICK, $m(this, "__getAward"));
    }
    else {
      this._getButton.enable = false;
    }
    this._dataDic = AccumulativeManager.instance.dataDic;
  }

  initViewWithData(): void {
    var _loc3_: any[] = null;
    var _loc4_: AccumulativeLoginRewardData = null;
    var _loc5_: Sprite = null;
    this.checkMovieCanClick();
    this._loginDayTxt.text = "" + this._loginDayNum;
    if (this._loginDayNum < 7) {
      this._progressBar.width = !!Boolean(this._progressBarItemArr[this._loginDayNum - 1]) ? Number(Number(this._progressBarItemArr[this._loginDayNum - 1].x - 265)) : Number(Number(0));
      this._progressCompleteItem.x = this._progressBar.width + 256;
    }
    else if (this._loginDayNum >= 7) {
      this._progressBar.width = this._progressBarItemArr[5].x - 265 + 55;
      this._progressCompleteItem.x = this._progressBar.width + 258;
    }
    if (!this._dataDic) {
      return;
    }
    var _loc1_: number = 1;
    while (_loc1_ < 8) {
      _loc3_ = new Array();
      for (_loc4_ of $each(this._dataDic.get(_loc1_))) {
        _loc5_ = this.createBagCellSp(_loc4_, _loc1_);
        _loc3_.push(_loc5_);
      }
      this._dayGiftPackDic.set(_loc1_, _loc3_);
      _loc1_++;
    }
    var _loc2_: number = 0;
    while (_loc2_ < this._movieVector.length) {
      this._movieVector[_loc2_].tipData = this._fiveWeaponArr[_loc2_].tipData;
      this._movieVector[_loc2_].data = this._dataDic.get(7)[_loc2_];
      _loc2_++;
    }
  }

  __getAward(param1: MouseEvent): void {
    if (this._loginDayNum >= 7 && this._selectedFiveWeaponId == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("wonderfulactivity.accumulativelogin.txt2"));
      return;
    }
    SocketManager.Instance.out.sendAccumulativeLoginAward(this._selectedFiveWeaponId);
  }

  set selectedDay(param1: number) {
    param1 |= 0;
    var _loc2_: Sprite = null;
    this._selectedDay = param1;
    if (this._selectedDay > 7) {
      this._selectedDay = 7;
    }
    this._hBox.removeAllChild();
    for (_loc2_ of $each(this._dayGiftPackDic.get(this._selectedDay))) {
      if (this._selectedDay <= this._awardDayNum) {
        this.graySp(_loc2_);
      }
      else {
        _loc2_.filters = null;
      }
      this._hBox.addChild(_loc2_);
    }
  }

  graySp(param1: Sprite): void {
    param1.filters = [this._filter];
  }

  get selectedDay(): number {
    return this._selectedDay;
  }

  createBagCellSp(param1: AccumulativeLoginRewardData, param2: number): Sprite {
    param2 |= 0;
    var _loc4_: Bitmap = null;
    var _loc3_: Sprite = new Sprite();
    _loc4_ = ComponentFactory.Instance.creat("wonderfulactivity.login.bagCellBg");
    _loc4_.scaleX = _loc4_.scaleY = 0.7;
    _loc3_.addChild(_loc4_);
    var _loc5_: InventoryItemInfo = new InventoryItemInfo();
    _loc5_.TemplateID = param1.RewardItemID;
    _loc5_ = ItemManager.fill(_loc5_);
    _loc5_.IsBinds = param1.IsBind;
    _loc5_.ValidDate = param1.RewardItemValid;
    _loc5_._StrengthenLevel = param1.StrengthenLevel;
    _loc5_.AttackCompose = param1.AttackCompose;
    _loc5_.DefendCompose = param1.DefendCompose;
    _loc5_.AgilityCompose = param1.AgilityCompose;
    _loc5_.LuckCompose = param1.LuckCompose;
    var _loc6_: BagCell = new BagCell(0);
    _loc6_.info = _loc5_;
    _loc6_.setCount(param1.RewardItemCount);
    _loc6_.setBgVisible(false);
    _loc6_.x = _loc6_.y = 4;
    _loc3_.addChild(_loc6_);
    if (param2 == 7) {
      this._fiveWeaponArr.push(_loc6_);
    }
    return _loc3_;
  }

  content(): Sprite {
    return this;
  }

  dispose(): void {
    var _loc1_: any[] = null;
    var _loc2_: BagCell = null;
    var _loc3_: number = 0;
    var _loc4_: Bitmap = null;
    var _loc5_: Sprite = null;
    var _loc6_: FilterFrameText = null;
    var _loc7_: number = 0;
    var _loc8_: Sprite = null;
    AccumulativeManager.instance.removeEventListener(AccumulativeManager.ACCUMULATIVE_AWARD_REFRESH, $m(this, "__refreshAward"));
    for (_loc1_ of $each(this._dayGiftPackDic)) {
      _loc7_ = 0;
      while (_loc7_ < _loc1_.length) {
        _loc8_ = _loc1_[_loc7_];
        ObjectUtils.disposeAllChildren(_loc8_);
        ObjectUtils.disposeObject(_loc8_);
        _loc7_++;
      }
    }
    this._dayGiftPackDic = null;
    for (_loc2_ of $each(this._fiveWeaponArr)) {
      ObjectUtils.disposeObject(_loc2_);
      _loc2_ = null;
    }
    this._fiveWeaponArr = null;
    _loc3_ = 0;
    while (_loc3_ < this._movieVector.length) {
      this._movieVector[_loc3_].removeEventListener(MouseEvent.CLICK, $m(this, "__onClickHandler"));
      this._movieVector[_loc3_].dispose();
      this._movieVector[_loc3_] = null;
      _loc3_++;
    }
    this._movieVector = null;
    for (_loc4_ of $each(this._progressBarItemArr)) {
      if (_loc4_) {
        ObjectUtils.disposeObject(_loc4_);
      }
      _loc4_ = null;
    }
    this._progressBarItemArr = null;
    for (_loc5_ of $each(this._clickSpriteArr)) {
      if (_loc5_) {
        _loc5_.graphics.clear();
      }
      _loc5_.removeEventListener(MouseEvent.CLICK, $m(this, "__showAwardHandler"));
      _loc5_ = null;
    }
    this._clickSpriteArr = null;
    for (_loc6_ of $each(this._dayTxtArr)) {
      if (_loc6_) {
        ObjectUtils.disposeObject(_loc6_);
      }
      _loc6_ = null;
    }
    this._dayTxtArr = null;
    if (this._back) {
      ObjectUtils.disposeObject(this._back);
    }
    this._back = null;
    if (this._hBox) {
      ObjectUtils.disposeObject(this._hBox);
    }
    this._hBox = null;
    if (this._progressCompleteItem) {
      ObjectUtils.disposeObject(this._progressCompleteItem);
    }
    this._progressCompleteItem = null;
    if (this._loginDayTxt) {
      ObjectUtils.disposeObject(this._loginDayTxt);
    }
    this._loginDayTxt = null;
    if (this._progressBarBack) {
      ObjectUtils.disposeObject(this._progressBarBack);
    }
    this._progressBarBack = null;
    if (this._progressBar) {
      ObjectUtils.disposeObject(this._progressBar);
    }
    this._progressBar = null;
    if (this._getButton) {
      this._getButton.removeEventListener(MouseEvent.CLICK, $m(this, "__getAward"));
    }
    ObjectUtils.disposeObject(this._getButton);
    this._getButton = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AccumulativeLoginView, "accumulativeLogin.view.AccumulativeLoginView", {
  implements: [IRightView],
  fields(this: AccumulativeLoginView) {
    this._back ??= null;
    this._progressBarBack ??= null;
    this._progressBar ??= null;
    this._progressBarItemArr ??= null;
    this._clickSpriteArr ??= null;
    this._progressCompleteItem ??= null;
    this._dayTxtArr ??= null;
    this._loginDayTxt ??= null;
    this._loginDayNum ??= 0;
    this._awardDayNum ??= 0;
    this._hBox ??= null;
    this._dataDic ??= null;
    this._selectedDay ??= 0;
    this._selectedFiveWeaponId ??= 0;
    this._dayGiftPackDic ??= null;
    this._fiveWeaponArr ??= null;
    this._bagCellBgArr ??= null;
    this._filter ??= null;
    this._movieStringArr ??= null;
    this._movieVector ??= null;
    this._getButton ??= null;
    this._movieStringArr = ["wonderfulactivity.login.gun", "wonderfulactivity.login.axe", "wonderfulactivity.login.chick", "wonderfulactivity.login.boomerang", "wonderfulactivity.login.cannon"];
  },
});
