// Gerado de `game/view/experience/ExpView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, Class, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ExpLeftView } from "./ExpLeftView";
import { Shape } from "@ddt/flash/display/Shape";
import { ExpResultSeal } from "./ExpResultSeal";
import { ExpFightExpItem } from "./ExpFightExpItem";
import { ExpAttatchExpItem } from "./ExpAttatchExpItem";
import { ExpExploitItem } from "./ExpExploitItem";
import { ExpTotalItem } from "./ExpTotalItem";
import { TakeOutCardController } from "../card/TakeOutCardController";
import { BlurFilter } from "@ddt/flash/filters/BlurFilter";
import { GameManager } from "../../GameManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { Player } from "../../model/Player";
import { RoomManager } from "../../../room/RoomManager";
import { ExpTweenManager } from "./ExpTweenManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { Font } from "@ddt/flash/text/Font";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { RoomInfo } from "../../../room/model/RoomInfo";
import { TweenPlugin } from "../../../com/greensock/plugins/TweenPlugin";
import { MotionBlurPlugin } from "../../../com/greensock/plugins/MotionBlurPlugin";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { TweenMax } from "../../../com/greensock/TweenMax";
import { Quint } from "../../../com/greensock/easing/Quint";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { EnthrallManager } from "../../../ddt/manager/EnthrallManager";
import { TimeManager } from "../../../ddt/manager/TimeManager";
import { GameEvent } from "../../../ddt/events/GameEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SmallCardsView } from "../card/SmallCardsView";
import type { LargeCardsView } from "../card/LargeCardsView";
import type { GameInfo } from "../../model/GameInfo";
import type { SelfInfo } from "../../../ddt/data/player/SelfInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Living } from "../../model/Living";

export class ExpView extends Sprite {
  declare _bg: Bitmap;
  declare _leftView: ExpLeftView;
  declare _rightView: Sprite;
  declare _shape: Shape;
  declare _resultSeal: ExpResultSeal;
  declare _titleBitmap: Bitmap;
  declare _fightView: ExpFightExpItem;
  declare _attatchView: ExpAttatchExpItem;
  declare _exploitView: ExpExploitItem;
  declare _totalView: ExpTotalItem;
  declare _cardController: TakeOutCardController;
  declare _smallCardsView: SmallCardsView;
  declare _largeCardsView: LargeCardsView;
  declare _blurStep: number;
  declare _blurFilter: BlurFilter;
  declare _totalExp: number;
  declare _totalExploit: number;
  declare _fightNums: any[];
  declare _attatchNums: any[];
  declare _exploitNums: any[];
  declare _gameInfo: GameInfo;
  declare _isOnlyLeftOut: boolean;
  declare _isNoCardView: boolean;
  declare _luckyExp: boolean;
  declare _luckyOffer: boolean;
  declare _expObj: any;

  static readonly GAME_OVER_TYPE_0: number = 0;
  static readonly GAME_OVER_TYPE_1: number = 1;
  static readonly GAME_OVER_TYPE_2: number = 2;
  static readonly GAME_OVER_TYPE_3: number = 3;
  static readonly GAME_OVER_TYPE_4: number = 4;
  static readonly GAME_OVER_TYPE_5: number = 5;
  static readonly GAME_OVER_TYPE_6: number = 6;

  constructor(param1: Bitmap = null) {
    super();
    $init(this);
    this._bg = param1;
  }

  show(): void {
    this._gameInfo = GameManager.Instance.Current;
    var _loc1_: SelfInfo = PlayerManager.Instance.Self;
    this._cardController = new TakeOutCardController();
    var _loc2_: Player = this._gameInfo.findPlayerByPlayerID(_loc1_.ID);
    if (RoomManager.Instance.current.selfRoomPlayer.isViewer || !_loc2_) {
      this.onAllComplete();
      return;
    }
    ExpTweenManager.Instance.isPlaying = true;
    LayerManager.Instance.clearnGameDynamic();
    LayerManager.Instance.clearnStageDynamic();
    Font.registerFont($as(ClassUtils.uiSourceDomain.getDefinition("game.crazyTank.view.ExpViewFont1"), "Class"));
    var _loc3_: any = this._expObj = this._gameInfo.selfGamePlayer.expObj;
    if (_loc3_ && _loc3_.hasOwnProperty("luckyExp") && _loc3_.luckyExp > 0) {
      this._luckyExp = true;
    }
    if (_loc3_ && _loc3_.hasOwnProperty("luckyOffer") && _loc3_.luckyOffer > 0) {
      this._luckyOffer = true;
    }
    switch (_loc3_.gameOverType) {
      case ExpView.GAME_OVER_TYPE_0:
        this.onAllComplete();
        return;
      case ExpView.GAME_OVER_TYPE_1:
        SoundManager.instance.play(!!this._gameInfo.selfGamePlayer.isWin ? "063" : "064");
        this._fightNums = [_loc3_.killGP, _loc3_.hertGP, _loc3_.fightGP, _loc3_.ghostGP];
        this._attatchNums = [_loc3_.gpForVIP, _loc3_.gpForConsortia, _loc3_.gpForSpouse, _loc3_.gpForServer, _loc3_.gpForApprenticeOnline, _loc3_.gpForApprenticeTeam, _loc3_.gpForDoubleCard, _loc3_.gpForPower, _loc3_.consortiaSkill];
        this._exploitNums = [_loc3_.offerFight, _loc3_.offerDoubleCard, _loc3_.offerVIP, _loc3_.offerService, _loc3_.offerBuff, _loc3_.offerConsortia];
        this.setDefyInfo();
        break;
      case ExpView.GAME_OVER_TYPE_2:
        SoundManager.instance.play(!!this._gameInfo.selfGamePlayer.isWin ? "063" : "064");
        this._isOnlyLeftOut = true;
        break;
      case ExpView.GAME_OVER_TYPE_3:
        SoundManager.instance.play(!!this._gameInfo.selfGamePlayer.isWin ? "063" : "064");
        if (this._bg) {
          this.addChild(this._bg);
        }
        this.changeDark();
        this.onAllComplete();
        return;
      case ExpView.GAME_OVER_TYPE_4:
        SoundManager.instance.play(!!this._gameInfo.selfGamePlayer.isWin ? "063" : "064");
        this._fightNums = [_loc3_.killGP, _loc3_.hertGP, _loc3_.fightGP, _loc3_.ghostGP];
        this._attatchNums = [_loc3_.gpForVIP, _loc3_.gpForSpouse, _loc3_.gpForServer, _loc3_.gpForApprenticeOnline, _loc3_.gpForApprenticeTeam, _loc3_.gpForDoubleCard, _loc3_.consortiaSkill];
        break;
      case ExpView.GAME_OVER_TYPE_5:
        if (this._gameInfo.roomType == RoomInfo.FIGHT_LIB_ROOM) {
          this.onAllComplete();
          return;
        }
        this._isNoCardView = true;
        SoundManager.instance.play(!!this._gameInfo.selfGamePlayer.isWin ? "063" : "064");
        this._fightNums = [_loc3_.killGP, _loc3_.hertGP, _loc3_.fightGP, _loc3_.ghostGP];
        this._attatchNums = [_loc3_.gpForVIP, _loc3_.gpForSpouse, _loc3_.gpForServer, _loc3_.gpForApprenticeOnline, _loc3_.gpForApprenticeTeam, _loc3_.gpForDoubleCard, _loc3_.consortiaSkill];
        break;
      case ExpView.GAME_OVER_TYPE_6:
        this._fightNums = [_loc3_.killGP, _loc3_.hertGP, _loc3_.fightGP, _loc3_.ghostGP];
        SoundManager.instance.play(!!this._gameInfo.selfGamePlayer.isWin ? "063" : "064");
        this._attatchNums = [_loc3_.gpForVIP, _loc3_.gpForSpouse, _loc3_.gpForServer, _loc3_.gpForApprenticeOnline, _loc3_.gpForApprenticeTeam, _loc3_.gpForDoubleCard, _loc3_.consortiaSkill];
    }
    this.validateData(this._fightNums);
    this.validateData(this._attatchNums);
    this._blurFilter = new BlurFilter();
    TweenPlugin.activate([MotionBlurPlugin]);
    this._rightView = new Sprite();
    PositionUtils.setPos(this._rightView, "experience.RightViewPos");
    if (this._bg) {
      this.addChild(this._bg);
    }
    this.changeDark();
    this.addChild(this._rightView);
    this.leftView();
    if (this._isOnlyLeftOut) {
      ExpTweenManager.Instance.appendTween(TweenMax.to(this, 0.5, { "onComplete": $m(this, "onAllComplete"), "onStart": $m(this, "fastComplete") }));
    }
    else {
      this.resultSealView();
      this.titleView();
      this.fightView();
      this.attatchView();
      this.exploitView();
      ExpTweenManager.Instance.appendTween(TweenMax.to(this, 2, { "onComplete": $m(this, "onAllComplete"), "onStart": $m(this, "fastComplete") }));
    }
    ExpTweenManager.Instance.startTweens();
  }

  __clickHandler(param1: MouseEvent): void {
    this.showCard();
  }

  validateData(param1: any[]): void {
    if (param1 == null) {
      return;
    }
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      if (isNaN(param1[_loc2_])) {
        param1[_loc2_] = 0;
      }
      _loc2_++;
    }
  }

  fastComplete(): void {
    if (this._totalView) {
      this._totalView.playGreenLight();
    }
    ExpTweenManager.Instance.speedRecover();
  }

  changeDark(): void {
    this._shape = new Shape();
    this._shape.graphics.beginFill(0, 1);
    this._shape.graphics.drawRect(-2, -2, 1002, 602);
    this._shape.graphics.endFill();
    this._shape.alpha = 0;
    TweenMax.to(this._shape, 0.5, { "alpha": 0.8 });
    this.addChild(this._shape);
  }

  leftView(): void {
    this._leftView = new ExpLeftView();
    this._leftView.alpha = 0;
    this.addChild(this._leftView);
    ExpTweenManager.Instance.appendTween(TweenMax.to(this._leftView, 0.5, { "alpha": 1 }));
  }

  resultSealView(): void {
    var _loc1_: string = !!this._gameInfo.selfGamePlayer.isWin ? ExpResultSeal.WIN : ExpResultSeal.LOSE;
    this._resultSeal = new ExpResultSeal(_loc1_, this._luckyExp, this._luckyOffer);
    this._rightView.addChild(this._resultSeal);
    ExpTweenManager.Instance.appendTween(TweenMax.from(this._resultSeal, 0.5, { "x": 1000, "ease": $m(Quint, "easeIn"), "motionBlur": { "strength": 2, "quality": 1 }, "onComplete": $m(this, "blurTween") }), -0.4);
  }

  titleView(): void {
    this._titleBitmap = ComponentFactory.Instance.creatBitmap("asset.experience.rightViewTitleBg");
    this._rightView.addChildAt(this._titleBitmap, 0);
    ExpTweenManager.Instance.appendTween(TweenMax.from(this._titleBitmap, 0.5, { "x": 1000, "ease": $m(Quint, "easeIn"), "motionBlur": { "strength": 2, "quality": 1 } }));
  }

  fightView(): void {
    var checkZero: Function = null;
    checkZero = (): void => {
      if (this._fightNums.every($m(this, "equalsZero"))) {
        this._totalView.updateTotalExp(0);
      }
    };
    this._fightView = new ExpFightExpItem(this._fightNums);
    this._fightView.addEventListener(Event.CHANGE, $m(this, "__updateTotalExp"));
    ExpTweenManager.Instance.appendTween(TweenMax.from(this._fightView, 0.5, { "x": 1000, "ease": $m(Quint, "easeIn"), "motionBlur": { "strength": 2, "quality": 1 } }));
    this._fightView.createView();
    this._rightView.addChildAt(this._fightView, 0);
    this._totalView = new ExpTotalItem();
    this._rightView.addChild(this._totalView);
    ExpTweenManager.Instance.appendTween(TweenMax.from(this._totalView, 0.5, { "x": 1000, "ease": $m(Quint, "easeIn"), "motionBlur": { "strength": 2, "quality": 1 }, "onComplete": checkZero }), -1);
  }

  attatchView(): void {
    this._attatchView = new ExpAttatchExpItem(this._attatchNums);
    this._attatchView.addEventListener(Event.CHANGE, $m(this, "__updateTotalExp"));
    ExpTweenManager.Instance.appendTween(TweenMax.from(this._attatchView, 0.5, { "x": 1000, "ease": $m(Quint, "easeIn"), "motionBlur": { "strength": 2, "quality": 1 }, "onStart": $m(this._totalView, "playRedLight") }));
    this._attatchView.createView();
    this._rightView.addChild(this._attatchView);
  }

  exploitView(): void {
    var checkZero: Function = null;
    checkZero = (): void => {
      if (this._exploitNums.every($m(this, "equalsZero"))) {
        this._totalView.updateTotalExploit(0);
      }
    };
    if (!this._exploitNums || this._exploitNums.length == 0) {
      return;
    }
    this._exploitView = new ExpExploitItem(this._exploitNums);
    this._exploitView.addEventListener(Event.CHANGE, $m(this, "__updateTotalExploit"));
    ExpTweenManager.Instance.appendTween(TweenMax.from(this._exploitView, 0.5, { "x": 1000, "ease": $m(Quint, "easeIn"), "motionBlur": { "strength": 2, "quality": 1 }, "onStart": $m(this._totalView, "playRedLight"), "onComplete": checkZero }));
    this._exploitView.createView();
    this._rightView.addChild(this._exploitView);
  }

  __updateTotalExp(param1: Event): void {
    var _loc2_: number = 0;
    this._totalExp = int(this._fightView.targetValue);
    if (this._expObj && this._expObj.hasOwnProperty("luckyExp")) {
      this._totalExp = int(this._totalExp + this._expObj.luckyExp);
    }
    if (param1.currentTarget == this._attatchView) {
      this._totalExp = int(this._totalExp + this._attatchView.targetValue);
    }
    if (EnthrallManager.getInstance().isEnthrall && TimeManager.Instance.totalGameTime >= EnthrallManager.STATE_3) {
      _loc2_ = int(GameManager.Instance.Current.selfGamePlayer.expObj.gainGP);
      if (this._totalExp >= _loc2_) {
        this._totalView.updateTotalExp(_loc2_);
      }
      else {
        this._totalView.updateTotalExp(this._totalExp);
      }
    }
    else {
      this._totalView.updateTotalExp(this._totalExp);
    }
  }

  equalsZero(param1: any, param2: number, param3: any[]): boolean {
    param2 |= 0;
    return param1 == 0;
  }

  __updateTotalExploit(param1: Event): void {
    this._totalExploit = int(this._totalExploit + param1.currentTarget.targetValue);
    if (this._expObj && this._expObj.hasOwnProperty("luckyOffer")) {
      this._totalView.updateTotalExploit(param1.currentTarget.targetValue + this._expObj.luckyOffer);
    }
    else {
      this._totalView.updateTotalExploit(param1.currentTarget.targetValue);
    }
  }

  close(): void {
    this._cardController.setState();
  }

  showCard(): void {
    this._cardController.showSmallCardView = $m(this, "showSmallCardView");
    this._cardController.showLargeCardView = $m(this, "showLargeCardView");
    this._cardController.tryShowCard();
  }

  onAllComplete(): void {
    ExpTweenManager.Instance.completeTweens();
    ExpTweenManager.Instance.deleteTweens();
    this._cardController.setup(this._gameInfo, RoomManager.Instance.current);
    this._cardController.disposeFunc = $m(this, "dispose");
    this.dispatchEvent(new GameEvent(GameEvent.EXPSHOWED, null));
  }

  showSmallCardView(param1: DisplayObject): void {
    var view: DisplayObject = null;
    var addCardView: Function = null;
    view = param1;
    addCardView = (): void => {
      TweenMax.killTweensOf(this._rightView);
      this.addChild(view);
    };
    if (this._rightView) {
      TweenMax.to(this._rightView, 0.4, { "x": "1000", "ease": $m(Quint, "easeOut"), "onComplete": addCardView });
    }
    else {
      addCardView();
    }
  }

  showLargeCardView(param1: DisplayObject): void {
    var view: DisplayObject = null;
    var addCardView: Function = null;
    view = param1;
    addCardView = (): void => {
      TweenMax.killTweensOf(this._rightView);
      TweenMax.killTweensOf(this._leftView);
      this.addChild(view);
    };
    if (this._rightView) {
      TweenMax.to(this._rightView, 0.4, { "x": "1000", "ease": $m(Quint, "easeOut"), "onComplete": addCardView });
    }
    else {
      addCardView();
    }
    if (this._leftView) {
      TweenMax.to(this._leftView, 0.4, { "x": "-1000", "ease": $m(Quint, "easeOut") });
    }
  }

  blurTween(param1: Event = null): void {
    if (this._blurStep == 0) {
      this.addEventListener(Event.ENTER_FRAME, $m(this, "blurTween"));
    }
    switch (this._blurStep) {
      case 0:
        this._blurFilter.blurX = this._blurFilter.blurY = 10;
        this.filters = [this._blurFilter];
        this.x -= 10;
        this.y -= 6;
        this.scaleY = this.scaleX = 1.01;
        break;
      case 1:
        this._blurFilter.blurY = 5;
        this.filters = [this._blurFilter];
        this.y += 6;
        this.scaleY = 1.005;
        break;
      default:
        this.filters = [];
        this.x += 10;
        this.scaleY = this.scaleX = 1;
        this.removeEventListener(Event.ENTER_FRAME, $m(this, "blurTween"));
    }
    ++this._blurStep;
  }

  setDefyInfo(): void {
    var _loc4_: Living = null;
    var _loc5_: Player = null;
    var _loc1_: any[] = [];
    var _loc2_: any[] = [];
    var _loc3_: any[] = [];
    for (_loc4_ of $each(this._gameInfo.livings)) {
      _loc5_ = $as(_loc4_, Player);
      if (_loc5_ == null) {
        return;
      }
      if (_loc5_.isWin) {
        _loc1_.unshift(_loc5_.playerInfo.NickName);
      }
      else {
        _loc2_.unshift(_loc5_.playerInfo.NickName);
      }
    }
    _loc3_[0] = _loc1_;
    _loc3_[1] = _loc2_;
    RoomManager.Instance.setRoomDefyInfo(_loc3_);
  }

  dispose(): void {
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "blurTween"));
    if (this._fightView) {
      this._fightView.removeEventListener(Event.CHANGE, $m(this, "__updateTotalExp"));
    }
    if (this._attatchView) {
      this._attatchView.removeEventListener(Event.CHANGE, $m(this, "__updateTotalExp"));
    }
    if (this._exploitView) {
      this._exploitView.removeEventListener(Event.CHANGE, $m(this, "__updateTotalExploit"));
    }
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    if (this._leftView) {
      this._leftView.dispose();
      this._leftView = null;
    }
    if (this._resultSeal) {
      this._resultSeal.dispose();
      this._resultSeal = null;
    }
    if (this._titleBitmap) {
      this._titleBitmap.parent.removeChild(this._titleBitmap);
      this._titleBitmap.bitmapData.dispose();
      this._titleBitmap = null;
    }
    if (this._fightView) {
      this._fightView.dispose();
      this._fightView = null;
    }
    if (this._attatchView) {
      this._attatchView.dispose();
      this._attatchView = null;
    }
    if (this._exploitView) {
      this._exploitView.dispose();
      this._exploitView = null;
    }
    if (this._totalView) {
      this._totalView.dispose();
      this._totalView = null;
    }
    if (this._smallCardsView) {
      this._smallCardsView.dispose();
      this._smallCardsView = null;
    }
    if (this._rightView) {
      this.removeChild(this._rightView);
    }
    this._cardController = null;
    this._rightView = null;
    this._blurFilter = null;
    this._fightNums = null;
    this._attatchNums = null;
    this._exploitNums = null;
    this._shape = null;
    this._gameInfo = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ExpView, "game.view.experience.ExpView", {
  implements: [Disposeable],
  fields(this: ExpView) {
    this._bg ??= null;
    this._leftView ??= null;
    this._rightView ??= null;
    this._shape ??= null;
    this._resultSeal ??= null;
    this._titleBitmap ??= null;
    this._fightView ??= null;
    this._attatchView ??= null;
    this._exploitView ??= null;
    this._totalView ??= null;
    this._cardController ??= null;
    this._smallCardsView ??= null;
    this._largeCardsView ??= null;
    this._blurStep ??= 0;
    this._blurFilter ??= null;
    this._totalExp ??= 0;
    this._totalExploit ??= 0;
    this._fightNums ??= null;
    this._attatchNums ??= null;
    this._exploitNums ??= null;
    this._gameInfo ??= null;
    this._isOnlyLeftOut ??= false;
    this._isNoCardView ??= false;
    this._luckyExp = false;
    this._luckyOffer = false;
    this._expObj ??= null;
  },
});
