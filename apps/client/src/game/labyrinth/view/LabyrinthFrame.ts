// Gerado de `labyrinth/view/LabyrinthFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { BuySingleGoodsView } from "../../shop/view/BuySingleGoodsView";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LabyrinthManager } from "../LabyrinthManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LabyrinthBoxIcon } from "./LabyrinthBoxIcon";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { BagInfo } from "../../ddt/data/BagInfo";
import { EquipType } from "../../ddt/data/EquipType";
import { RoomInfo } from "../../room/model/RoomInfo";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleTileList } from "../../com/pickgliss/ui/controls/container/SimpleTileList";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { Event } from "@ddt/flash/events/Event";
import type { LabyrinthModel } from "../data/LabyrinthModel";
import type { LabyrinthShopFrame } from "./LabyrinthShopFrame";
import type { RankingListFrame } from "./RankingListFrame";
import type { CleanOutFrame } from "./CleanOutFrame";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { HelpFrame } from "../../roulette/HelpFrame";

export class LabyrinthFrame extends BaseAlerFrame {
  declare _rightBg: Bitmap;
  declare _startGameBtn: SimpleBitmapButton;
  declare _continueBtn: SimpleBitmapButton;
  declare _cleanOutBtn: SimpleBitmapButton;
  declare _continueCleanOutBtn: SimpleBitmapButton;
  declare _resetBtn: SimpleBitmapButton;
  declare _rankingBtn: SimpleBitmapButton;
  declare _shopBtn: SimpleBitmapButton;
  declare _helpBtn: SimpleBitmapButton;
  declare _myRankingText: FilterFrameText;
  declare _myProgressText: FilterFrameText;
  declare _titleList: SimpleTileList;
  declare _doubleAward: SelectedCheckButton;
  declare _todayNum: Bitmap;
  declare _todayNumText: FilterFrameText;
  declare _explain: FilterFrameText;
  declare _explainII: FilterFrameText;
  declare _currentFloor: FilterFrameText;
  declare _currentFloorNum: FilterFrameText;
  declare _accumulateExp: FilterFrameText;
  declare _accumulateExpNum: FilterFrameText;
  declare _buySingleGoodsView: BuySingleGoodsView;
  declare _isDoubleAward: boolean;
  declare _cleanOutContainer: Sprite;
  declare _startContainer: Sprite;
  declare _serverDoubleIcon: Bitmap;
  declare _clickDate: number;

  static flag: boolean = false;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    LabyrinthFrame.flag = true;
    var _loc1_: AlertInfo = new AlertInfo(LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthFrame.title"));
    _loc1_.moveEnable = false;
    this.info = _loc1_;
    this._rightBg = ComponentFactory.Instance.creatBitmap("ddt.labyrinth.rightBG");
    this.addToContent(this._rightBg);
    this._startGameBtn = ComponentFactory.Instance.creatComponentByStylename("ddt.view.labyrinth.StartGmaeBtn");
    this.addToContent(this._startGameBtn);
    this._cleanOutBtn = ComponentFactory.Instance.creatComponentByStylename("ddt.view.LabyrinthFrame.CleanOutBtn");
    this.addToContent(this._cleanOutBtn);
    this._continueBtn = ComponentFactory.Instance.creatComponentByStylename("ddt.view.LabyrinthFrame.continueGameBtn");
    this.addToContent(this._continueBtn);
    this._continueCleanOutBtn = ComponentFactory.Instance.creatComponentByStylename("ddt.view.LabyrinthFrame.continueCleabOut");
    this.addToContent(this._continueCleanOutBtn);
    this._resetBtn = ComponentFactory.Instance.creatComponentByStylename("ddt.view.LabyrinthFrame.resetBtn");
    this.addToContent(this._resetBtn);
    this._cleanOutContainer = ComponentFactory.Instance.creatCustomObject("labyrinth.LabyrinthFrame.cleanOutContainer");
    this.addToContent(this._cleanOutContainer);
    this._startContainer = ComponentFactory.Instance.creatCustomObject("labyrinth.LabyrinthFrame.startContainer");
    this.addToContent(this._startContainer);
    this._rankingBtn = ComponentFactory.Instance.creatComponentByStylename("ddt.view.labyrinth.RankingBtn");
    this.addToContent(this._rankingBtn);
    this._shopBtn = ComponentFactory.Instance.creatComponentByStylename("ddt.view.labyrinth.shopBtn");
    this.addToContent(this._shopBtn);
    this._helpBtn = ComponentFactory.Instance.creatComponentByStylename("ddt.view.labyrinth.helpBtn");
    this.addToContent(this._helpBtn);
    this._myProgressText = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.LabyrinthFrame.text1");
    this._myProgressText.text = "0";
    this.addToContent(this._myProgressText);
    this._myRankingText = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.LabyrinthFrame.text2");
    this._myRankingText.text = "0";
    this.addToContent(this._myRankingText);
    this._todayNum = ComponentFactory.Instance.creatBitmap("ddt.labyrinth.todayNum");
    this._startContainer.addChild(this._todayNum);
    this._todayNumText = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.LabyrinthFrame.text3");
    this._todayNumText.text = "0";
    this._startContainer.addChild(this._todayNumText);
    this._explain = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.LabyrinthFrame.text4");
    this._explain.text = LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthFrame.text1");
    this.addToContent(this._explain);
    this._currentFloor = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.LabyrinthFrame.currentFloor");
    this._currentFloor.text = LanguageMgr.GetTranslation("dt.labyrinth.LabyrinthFrame.text4");
    this._cleanOutContainer.addChild(this._currentFloor);
    this._currentFloorNum = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.LabyrinthFrame.currentFloorNum");
    this._cleanOutContainer.addChild(this._currentFloorNum);
    this._accumulateExp = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.LabyrinthFrame.accumulateExp");
    this._accumulateExp.text = LanguageMgr.GetTranslation("dt.labyrinth.LabyrinthFrame.text5");
    this._cleanOutContainer.addChild(this._accumulateExp);
    this._accumulateExpNum = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.LabyrinthFrame.accumulateExpNum");
    this._cleanOutContainer.addChild(this._accumulateExpNum);
    this._doubleAward = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.LabyrinthFrame.CheckButton");
    this._doubleAward.text = LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthFrame.text2");
    this._doubleAward.selected = true;
    this._startContainer.addChild(this._doubleAward);
    this._titleList = ComponentFactory.Instance.creat("ddt.labyrinth.BoxTextList", [2]);
    this.addToContent(this._titleList);
    if (LabyrinthManager.Instance.model.serverMultiplyingPower) {
      this._serverDoubleIcon = ComponentFactory.Instance.creatBitmap("ddt.labyrinth.doubleAwardIcon");
      this.addToContent(this._serverDoubleIcon);
    }
    this.creatBox();
    this.initEvent();
    this.btnState = true;
    SocketManager.Instance.out.labyrinthDouble(this._doubleAward.selected);
    SocketManager.Instance.out.labyrinthRequestUpdate();
  }

  initEvent(): void {
    this._startGameBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._rankingBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._shopBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._continueBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._cleanOutBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._continueCleanOutBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._resetBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._helpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._doubleAward.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    LabyrinthManager.Instance.addEventListener(LabyrinthManager.UPDATE_INFO, $m(this, "__updateInfo"));
  }

  removeEvent(): void {
    if (this._startGameBtn) {
      this._startGameBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    }
    if (this._rankingBtn) {
      this._rankingBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    }
    if (this._shopBtn) {
      this._shopBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    }
    if (this._continueBtn) {
      this._continueBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    }
    if (this._cleanOutBtn) {
      this._cleanOutBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    }
    if (this._continueCleanOutBtn) {
      this._continueCleanOutBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    }
    if (this._resetBtn) {
      this._resetBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    }
    if (this._helpBtn) {
      this._helpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    }
    if (this._doubleAward) {
      this._doubleAward.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    }
    LabyrinthManager.Instance.removeEventListener(LabyrinthManager.UPDATE_INFO, $m(this, "__updateInfo"));
  }

  creatBox(): void {
    var _loc2_: LabyrinthBoxIcon = null;
    var _loc1_: number = 0;
    while (_loc1_ < 10) {
      _loc2_ = new LabyrinthBoxIcon(_loc1_ + 1);
      this._titleList.addChild(_loc2_);
      _loc1_++;
    }
  }

  __updateInfo(param1: Event): void {
    this._myProgressText.text = LabyrinthManager.Instance.model.myProgress.toString();
    this._myRankingText.text = LabyrinthManager.Instance.model.myRanking.toString();
    this._todayNumText.text = !!LabyrinthManager.Instance.model.completeChallenge ? "1/1" : "0/1";
    this._currentFloorNum.text = LabyrinthManager.Instance.model.currentFloor.toString();
    this._accumulateExpNum.text = LabyrinthManager.Instance.model.accumulateExp.toString();
    if (LabyrinthManager.Instance.model.serverMultiplyingPower) {
      this._serverDoubleIcon = ComponentFactory.Instance.creatBitmap("ddt.labyrinth.doubleAwardIcon");
      this.addToContent(this._serverDoubleIcon);
    }
    this.updataState();
  }

  updataState(): void {
    var _loc1_: LabyrinthModel = LabyrinthManager.Instance.model;
    this._isDoubleAward = _loc1_.isDoubleAward;
    if (!_loc1_.isInGame && !_loc1_.isCleanOut) {
      this.btnState = true;
    }
    else {
      this.btnState = false;
    }
    if (_loc1_.currentFloor == _loc1_.myProgress + 1) {
      this._cleanOutBtn.enable = this._continueCleanOutBtn.enable = false;
    }
    else {
      this._cleanOutBtn.enable = this._continueCleanOutBtn.enable = true;
    }
  }

  openShop(): void {
    var _loc1_: LabyrinthShopFrame = ComponentFactory.Instance.creatCustomObject("labyrinth.view.labyrinthShopFrame");
    _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    _loc1_.show();
  }

  openRanking(): void {
    var _loc1_: RankingListFrame = ComponentFactory.Instance.creatCustomObject("labyrinth.rankingListFrame");
    _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    _loc1_.show();
  }

  __frameEvent(param1: FrameEvent): void {
    SoundManager.instance.playButtonSound();
    var _loc2_: Disposeable = $as(param1.target, Disposeable);
    _loc2_.dispose();
    _loc2_ = null;
  }

  set btnState(param1: boolean) {
    this._startGameBtn.visible = param1;
    this._cleanOutBtn.visible = param1;
    this._continueBtn.visible = !param1;
    this._continueCleanOutBtn.visible = !param1;
    this._resetBtn.visible = !param1;
    this._startContainer.visible = param1;
    this._cleanOutContainer.visible = !param1;
  }

  startGame(): void {
    if (PlayerManager.Instance.Self.Bag.getItemAt(6) == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.room.RoomIIController.weapon"));
      return;
    }
    if (PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).getItemByTemplateId(EquipType.LABYINTH_DOBLE_AWARD) == null && this._doubleAward.selected && !this._isDoubleAward) {
      this.buy();
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthFrame.warningII"));
      return;
    }
    SocketManager.Instance.out.labyrinthDouble(this._doubleAward.selected);
    SocketManager.Instance.out.createUserGuide(RoomInfo.LANBYRINTH_ROOM);
  }

  continueGame(): void {
    if (PlayerManager.Instance.Self.Bag.getItemAt(6) == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.room.RoomIIController.weapon"));
      return;
    }
    SocketManager.Instance.out.createUserGuide(RoomInfo.LANBYRINTH_ROOM);
  }

  openCleanOutFrame(): void {
    var _loc1_: LabyrinthModel = LabyrinthManager.Instance.model;
    if (!_loc1_.isCleanOut) {
      this.cleanOut();
    }
    else {
      this.continueCleanOut();
    }
  }

  cleanOut(): void {
    var _loc1_: LabyrinthModel = LabyrinthManager.Instance.model;
    if (!LabyrinthManager.Instance.model.completeChallenge) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.labyrinth.CleanOutFrame.warningI"));
      return;
    }
    if (PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).getItemByTemplateId(EquipType.LABYINTH_DOBLE_AWARD) == null && this._doubleAward.selected && !this._isDoubleAward && !_loc1_.isInGame && !_loc1_.isCleanOut) {
      this.buy();
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthFrame.warningII"));
      return;
    }
    SocketManager.Instance.out.labyrinthDouble(this._doubleAward.selected);
    var _loc2_: CleanOutFrame = ComponentFactory.Instance.creatCustomObject("labyrinth.view.cleanOutFrame");
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    _loc2_.show();
  }

  continueCleanOut(): void {
    if (!LabyrinthManager.Instance.model.completeChallenge) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.labyrinth.CleanOutFrame.warningI"));
      return;
    }
    var _loc1_: CleanOutFrame = ComponentFactory.Instance.creatCustomObject("labyrinth.view.cleanOutFrame");
    _loc1_.continueCleanOut();
    _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    _loc1_.show();
  }

  doubleChange(): void {
    SocketManager.Instance.out.labyrinthDouble(this._doubleAward.selected);
  }

  buy(): void {
    this._buySingleGoodsView = new BuySingleGoodsView();
    LayerManager.Instance.addToLayer(this._buySingleGoodsView, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._buySingleGoodsView.goodsID = EquipType.LABYINTH_DOBLE_AWARD_GOODS_ID;
  }

  openHelpFrame(): void {
    var _loc1_: MovieClip = ComponentFactory.Instance.creatCustomObject("ddt.labyrinth.LabyrinthFrame.help");
    var _loc2_: HelpFrame = ComponentFactory.Instance.creat("ddt.labyrinth.LabyrinthFrame.helpFrame");
    _loc2_.setView(_loc1_);
    _loc2_.submitButtonPos = "dt.labyrinth.LabyrinthFrame.helpFrame.submitButtonPos";
    _loc2_.titleText = LanguageMgr.GetTranslation("store.view.HelpButtonText");
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND, true);
  }

  reset(): void {
    var _loc1_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("dt.labyrinth.LabyrinthFrame.text6"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, false, false, 2);
    _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      SocketManager.Instance.out.labyrinthReset();
    }
  }

  __onBtnClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    switch (param1.target) {
      case this._startGameBtn:
        if (new Date().time - this._clickDate > 1000) {
          this._clickDate = new Date().time;
          this.startGame();
        }
        break;
      case this._continueBtn:
        if (new Date().time - this._clickDate > 1000) {
          this._clickDate = new Date().time;
          this.continueGame();
        }
        break;
      case this._shopBtn:
        this.openShop();
        break;
      case this._rankingBtn:
        this.openRanking();
        break;
      case this._resetBtn:
        this.reset();
        break;
      case this._continueCleanOutBtn:
      case this._cleanOutBtn:
        this.openCleanOutFrame();
        break;
      case this._helpBtn:
        this.openHelpFrame();
        break;
      case this._doubleAward:
        this.doubleChange();
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    LabyrinthFrame.flag = false;
    ObjectUtils.disposeObject(this._startGameBtn);
    this._startGameBtn = null;
    ObjectUtils.disposeObject(this._rankingBtn);
    this._rankingBtn = null;
    ObjectUtils.disposeObject(this._shopBtn);
    this._shopBtn = null;
    ObjectUtils.disposeObject(this._rightBg);
    this._rightBg = null;
    ObjectUtils.disposeObject(this._shopBtn);
    this._shopBtn = null;
    ObjectUtils.disposeObject(this._titleList);
    this._titleList = null;
    ObjectUtils.disposeObject(this._doubleAward);
    this._doubleAward = null;
    ObjectUtils.disposeObject(this._todayNum);
    this._todayNum = null;
    ObjectUtils.disposeObject(this._todayNumText);
    this._todayNumText = null;
    ObjectUtils.disposeObject(this._explain);
    this._explain = null;
    ObjectUtils.disposeObject(this._explainII);
    this._explainII = null;
    ObjectUtils.disposeObject(this._helpBtn);
    this._helpBtn = null;
    ObjectUtils.disposeObject(this._myRankingText);
    this._myRankingText = null;
    ObjectUtils.disposeObject(this._myProgressText);
    this._myProgressText = null;
    ObjectUtils.disposeObject(this._resetBtn);
    this._resetBtn = null;
    ObjectUtils.disposeObject(this._continueCleanOutBtn);
    this._continueCleanOutBtn = null;
    ObjectUtils.disposeObject(this._continueBtn);
    this._continueBtn = null;
    ObjectUtils.disposeObject(this._currentFloor);
    this._currentFloor = null;
    ObjectUtils.disposeObject(this._currentFloorNum);
    this._currentFloorNum = null;
    ObjectUtils.disposeObject(this._accumulateExp);
    this._accumulateExp = null;
    ObjectUtils.disposeObject(this._accumulateExpNum);
    this._accumulateExpNum = null;
    ObjectUtils.disposeObject(this._cleanOutContainer);
    this._cleanOutContainer = null;
    ObjectUtils.disposeObject(this._startContainer);
    this._startContainer = null;
    ObjectUtils.disposeObject(this._buySingleGoodsView);
    this._buySingleGoodsView = null;
    ObjectUtils.disposeObject(this._serverDoubleIcon);
    this._serverDoubleIcon = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LabyrinthFrame, "labyrinth.view.LabyrinthFrame", {
  fields(this: LabyrinthFrame) {
    this._rightBg ??= null;
    this._startGameBtn ??= null;
    this._continueBtn ??= null;
    this._cleanOutBtn ??= null;
    this._continueCleanOutBtn ??= null;
    this._resetBtn ??= null;
    this._rankingBtn ??= null;
    this._shopBtn ??= null;
    this._helpBtn ??= null;
    this._myRankingText ??= null;
    this._myProgressText ??= null;
    this._titleList ??= null;
    this._doubleAward ??= null;
    this._todayNum ??= null;
    this._todayNumText ??= null;
    this._explain ??= null;
    this._explainII ??= null;
    this._currentFloor ??= null;
    this._currentFloorNum ??= null;
    this._accumulateExp ??= null;
    this._accumulateExpNum ??= null;
    this._buySingleGoodsView ??= null;
    this._isDoubleAward = true;
    this._cleanOutContainer ??= null;
    this._startContainer ??= null;
    this._serverDoubleIcon ??= null;
    this._clickDate = 0;
  },
});
