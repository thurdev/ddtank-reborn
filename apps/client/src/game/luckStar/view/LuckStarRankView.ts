// Gerado de `luckStar/view/LuckStarRankView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LuckStarRankItem } from "./LuckStarRankItem";
import { LuckStarNewAwardItem } from "./LuckStarNewAwardItem";
import { LuckStarAwardView } from "./LuckStarAwardView";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { LuckStarManager } from "../manager/LuckStarManager";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LoadingLuckStarUI } from "../LoadingLuckStarUI";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { LuckStarPlayerInfo } from "../model/LuckStarPlayerInfo";

export class LuckStarRankView extends Sprite {
  declare _rankBG: Bitmap;
  declare _awardListBG: Bitmap;
  declare _awardBtn: BaseButton;
  declare _preBtn: SimpleBitmapButton;
  declare _nextBtn: SimpleBitmapButton;
  declare _pageBG: Scale9CornerImage;
  declare _pageText: FilterFrameText;
  declare _updateTimeText: FilterFrameText;
  declare _timeText: FilterFrameText;
  declare _myRankText: FilterFrameText;
  declare _luckyStarNumText: FilterFrameText;
  declare _rankInfo: LuckStarRankItem[];
  declare _currentPage: number;
  declare _maxPage: number;
  declare _newAward: Sprite;
  declare _newAwardList: LuckStarNewAwardItem[];
  declare _list: any[][];
  declare _isMove: boolean;
  declare _textHeight: number;
  declare _awardView: LuckStarAwardView;
  declare _index: number;
  declare _rankTitle: FilterFrameText;
  declare _rankName: FilterFrameText;
  declare _rankNum: FilterFrameText;
  declare _awardNmae: FilterFrameText;
  declare _awardListText: FilterFrameText;
  declare _time: Timer;
  declare _helpText: FilterFrameText;

  static readonly MAX_RANK_VIEW: number = 5;
  static readonly MAX_PAGE: number = 2;
  static readonly MAX_AWARD: number = 3;
  static readonly REQUEST_TIME: number = 300000;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: LuckStarRankItem = null;
    var _loc6_: LuckStarNewAwardItem = null;
    this._rankBG = ComponentFactory.Instance.creat("luckyStar.view.RankBG");
    this._awardListBG = ComponentFactory.Instance.creat("luckyStar.view.NewAwardListBG");
    this._awardBtn = ComponentFactory.Instance.creat("luckyStar.view.AwardBtn");
    this._preBtn = ComponentFactory.Instance.creat("luckyStar.view.preBtn");
    this._nextBtn = ComponentFactory.Instance.creat("luckyStar.view.nextBtn");
    this._pageBG = ComponentFactory.Instance.creat("luckyStar.view.pageLastBg");
    this._pageText = ComponentFactory.Instance.creat("luckyStar.view.pageText");
    this._updateTimeText = ComponentFactory.Instance.creat("luckyStar.view.updateTimeText");
    this._myRankText = ComponentFactory.Instance.creat("luckyStar.view.myRankText");
    this._luckyStarNumText = ComponentFactory.Instance.creat("luckyStar.view.luckyStarNumText");
    this._timeText = ComponentFactory.Instance.creat("luckyStar.view.timeText");
    this._rankTitle = ComponentFactory.Instance.creat("luckyStar.view.rankTitle");
    this._rankTitle.text = LanguageMgr.GetTranslation("repute");
    this._rankName = ComponentFactory.Instance.creat("luckyStar.view.rankName");
    this._rankName.text = LanguageMgr.GetTranslation("civil.rightview.listname");
    this._rankNum = ComponentFactory.Instance.creat("luckyStar.view.rankNum");
    this._rankNum.text = LanguageMgr.GetTranslation("ddt.luckStar.useStarNum");
    this._awardNmae = ComponentFactory.Instance.creat("luckyStar.view.awardNum");
    this._awardNmae.text = LanguageMgr.GetTranslation("itemview.listname");
    this._awardListText = ComponentFactory.Instance.creat("luckyStar.view.awardListText");
    this._awardListText.text = LanguageMgr.GetTranslation("ddt.luckStar.awardList");
    this._helpText = ComponentFactory.Instance.creat("luckyStar.view.helpTextText");
    this._newAward = new Sprite();
    this._newAward.scrollRect = ComponentFactory.Instance.creat("luckyStar.view.newAwardViewRec");
    PositionUtils.setPos(this._newAward, "luckyStar.view.newAwardPos");
    this.addChild(this._rankBG);
    this.addChild(this._awardListBG);
    this.addChild(this._awardBtn);
    this.addChild(this._preBtn);
    this.addChild(this._nextBtn);
    this.addChild(this._pageBG);
    this.addChild(this._pageText);
    this.addChild(this._updateTimeText);
    this.addChild(this._myRankText);
    this.addChild(this._luckyStarNumText);
    this.addChild(this._timeText);
    this.addChild(this._newAward);
    this.addChild(this._rankTitle);
    this.addChild(this._rankName);
    this.addChild(this._rankNum);
    this.addChild(this._awardNmae);
    this.addChild(this._awardListText);
    this.addChild(this._helpText);
    _loc1_ = 87;
    _loc2_ = 35;
    var _loc3_: number = 24;
    this._rankInfo = [];
    _loc4_ = 0;
    while (_loc4_ < LuckStarRankView.MAX_RANK_VIEW) {
      _loc5_ = new LuckStarRankItem();
      _loc5_.x = _loc3_;
      _loc5_.y = _loc1_;
      _loc1_ += _loc2_;
      this.addChild(_loc5_);
      this._rankInfo.push(_loc5_);
      _loc4_++;
    }
    this._newAwardList = [];
    _loc4_ = 0;
    while (_loc4_ < LuckStarRankView.MAX_AWARD) {
      _loc6_ = new LuckStarNewAwardItem();
      this._textHeight = int(_loc6_.height);
      _loc6_.y = this._textHeight * _loc4_;
      this._newAward.addChild(_loc6_);
      this._newAwardList.push(_loc6_);
      _loc4_++;
    }
    this._awardBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onAwardClick"));
    this._preBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onPreClick"));
    this._nextBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onNextClick"));
    this._time = new Timer(LuckStarRankView.REQUEST_TIME, 1);
    this._time.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onTimer"));
    this._time.start();
    this.currentPage = 1;
    this.updateActivityDate();
    this.updateNewAwardList();
    this.updateHelpText();
  }

  updateNewAwardList(): void {
    this._list = LuckStarManager.Instance.model.newRewardList;
    this.moreItemPlay();
  }

  insertNewAwardItem(param1: string, param2: number, param3: number): void {
    param2 |= 0; param3 |= 0;
    var _loc4_: LuckStarNewAwardItem = new LuckStarNewAwardItem();
    _loc4_.setText(param1, param2, param3);
    _loc4_.y = this._newAwardList[this._newAwardList.length - 1].y + this._textHeight;
    this._newAward.addChild(_loc4_);
    this._newAwardList.push(_loc4_);
    if (this._newAwardList.length > LuckStarRankView.MAX_AWARD) {
      if (!this._isMove) {
        this.addEventListener(Event.ENTER_FRAME, $m(this, "__onMove"));
      }
      this._isMove = true;
    }
  }

  __onMove(param1: Event): void {
    if (!this._isMove) {
      return;
    }
    var _loc2_: number = this._newAwardList.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      this._newAwardList[_loc3_].y -= 1;
      _loc3_++;
    }
    this.check();
  }

  check(): void {
    if (this._newAwardList.length > LuckStarRankView.MAX_AWARD) {
      if (Math.abs(this._newAwardList[0].y) > this._textHeight) {
        ObjectUtils.disposeObject(this._newAwardList.shift());
        if (this._newAwardList.length == LuckStarRankView.MAX_AWARD) {
          this._isMove = false;
          this._newAwardList[0].y = 0;
          this._newAwardList[1].y = this._textHeight;
          this._newAwardList[2].y = this._textHeight * 2;
          this.removeEventListener(Event.ENTER_FRAME, $m(this, "__onMove"));
          this.moreItemPlay();
        }
        ++this._index;
      }
    }
  }

  moreItemPlay(): void {
    if (this._list != null && this._list.length > 0) {
      if (this._index >= this._list.length) {
        this._index = 0;
      }
      this.insertNewAwardItem(this._list[this._index][2], int(this._list[this._index][0]), int(this._list[this._index][1]));
    }
  }

  __onPreClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: number = this._currentPage - 1;
    if (_loc2_ < 1) {
      _loc2_ = this._maxPage;
    }
    this.currentPage = _loc2_;
  }

  __onNextClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: number = this._currentPage + 1;
    if (_loc2_ > this._maxPage) {
      _loc2_ = 1;
    }
    this.currentPage = _loc2_;
  }

  __onAwardClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._awardView == null) {
      this._awardView = new LuckStarAwardView();
    }
    if (this._awardView.parent == null) {
      this.addChild(this._awardView);
    }
  }

  set currentPage(param1: number) {
    param1 |= 0;
    if (this._currentPage == param1) {
      return;
    }
    this._currentPage = param1;
    this.updateRankInfo();
  }

  updateRankInfo(): void {
    if (LuckStarManager.Instance.model.rank == null || LuckStarManager.Instance.model.rank.length == 0) {
      return;
    }
    this._maxPage = LuckStarManager.Instance.model.rank.length;
    this._pageText.text = this._currentPage.toString() + "/" + this._maxPage.toString();
    var _loc1_: LuckStarPlayerInfo[] = $as(LuckStarManager.Instance.model.rank[this._currentPage - 1], "Vector");
    var _loc2_: number = 0;
    while (_loc2_ < LuckStarRankView.MAX_RANK_VIEW) {
      this._rankInfo[_loc2_].resetItem();
      if (_loc2_ < _loc1_.length && _loc1_[_loc2_] != null) {
        this._rankInfo[_loc2_].info = _loc1_[_loc2_];
      }
      _loc2_++;
    }
  }

  lastUpdateTime(): void {
    this._updateTimeText.text = LanguageMgr.GetTranslation("ddt.luckStar.updateTime", LuckStarManager.Instance.model.lastDate);
  }

  updateSelfInfo(): void {
    var _loc1_: LuckStarPlayerInfo = LuckStarManager.Instance.model.selfInfo;
    if (_loc1_) {
      this._myRankText.text = _loc1_.rank.toString();
      this._luckyStarNumText.text = _loc1_.starNum.toString();
    }
  }

  updateHelpText(): void {
    this._helpText.text = LanguageMgr.GetTranslation("ddt.luckStar.useLuckStarHelp", LuckStarManager.Instance.model.minUseNum);
  }

  updateActivityDate(): void {
    var _loc2_: Date = null;
    var _loc3_: Date = null;
    var _loc4_: string = null;
    var _loc5_: string = null;
    var _loc1_: any[] = LuckStarManager.Instance.model.activityDate;
    if (_loc1_) {
      _loc2_ = $as(_loc1_[0], Date);
      _loc3_ = $as(_loc1_[1], Date);
      _loc4_ = LanguageMgr.GetTranslation("ddt.luckStar.fullDate", _loc2_.getFullYear(), _loc2_.getMonth() + 1, _loc2_.getDate());
      _loc5_ = LanguageMgr.GetTranslation("ddt.luckStar.fullDate", _loc3_.getFullYear(), _loc3_.getMonth() + 1, _loc3_.getDate());
      this._timeText.text = LanguageMgr.GetTranslation("ddt.luckStar.activityTime", _loc4_, _loc5_);
    }
  }

  __onTimer(param1: TimerEvent): void {
    LoadingLuckStarUI.Instance.RequestActivityRank();
    this._time.reset();
    this._time.start();
  }

  dispose(): void {
    this._time.stop();
    this._time.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onTimer"));
    this._time = null;
    this._awardBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onAwardClick"));
    this._preBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onPreClick"));
    this._nextBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onNextClick"));
    if (this._isMove) {
      this._isMove = false;
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__onMove"));
    }
    ObjectUtils.disposeObject(this._rankBG);
    this._rankBG = null;
    ObjectUtils.disposeObject(this._awardListBG);
    this._awardListBG = null;
    ObjectUtils.disposeObject(this._awardBtn);
    this._awardBtn = null;
    ObjectUtils.disposeObject(this._preBtn);
    this._preBtn = null;
    ObjectUtils.disposeObject(this._nextBtn);
    this._nextBtn = null;
    ObjectUtils.disposeObject(this._pageBG);
    this._pageBG = null;
    ObjectUtils.disposeObject(this._pageText);
    this._pageText = null;
    ObjectUtils.disposeObject(this._updateTimeText);
    this._updateTimeText = null;
    ObjectUtils.disposeObject(this._myRankText);
    this._myRankText = null;
    ObjectUtils.disposeObject(this._luckyStarNumText);
    this._luckyStarNumText = null;
    ObjectUtils.disposeObject(this._timeText);
    this._timeText = null;
    ObjectUtils.disposeObject(this._awardView);
    this._awardView = null;
    ObjectUtils.disposeObject(this._rankTitle);
    this._rankTitle = null;
    ObjectUtils.disposeObject(this._rankName);
    this._rankName = null;
    ObjectUtils.disposeObject(this._rankNum);
    this._rankNum = null;
    ObjectUtils.disposeObject(this._awardNmae);
    this._awardNmae = null;
    ObjectUtils.disposeObject(this._awardListText);
    this._awardListText = null;
    ObjectUtils.disposeObject(this._helpText);
    this._helpText = null;
    while (this._rankInfo.length) {
      ObjectUtils.disposeObject(this._rankInfo.pop());
    }
    this._rankInfo = null;
    while (this._newAwardList.length) {
      ObjectUtils.disposeObject(this._newAwardList.pop());
    }
    this._newAwardList = null;
    this._newAward = null;
  }

}
$class(LuckStarRankView, "luckStar.view.LuckStarRankView", {
  implements: [Disposeable],
  fields(this: LuckStarRankView) {
    this._rankBG ??= null;
    this._awardListBG ??= null;
    this._awardBtn ??= null;
    this._preBtn ??= null;
    this._nextBtn ??= null;
    this._pageBG ??= null;
    this._pageText ??= null;
    this._updateTimeText ??= null;
    this._timeText ??= null;
    this._myRankText ??= null;
    this._luckyStarNumText ??= null;
    this._rankInfo ??= null;
    this._currentPage = 1;
    this._maxPage = 1;
    this._newAward ??= null;
    this._newAwardList ??= null;
    this._list ??= null;
    this._isMove = false;
    this._textHeight ??= 0;
    this._awardView ??= null;
    this._index ??= 0;
    this._rankTitle ??= null;
    this._rankName ??= null;
    this._rankNum ??= null;
    this._awardNmae ??= null;
    this._awardListText ??= null;
    this._time ??= null;
    this._helpText ??= null;
  },
});
