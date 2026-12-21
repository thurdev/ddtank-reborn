// Gerado de `luckStar/view/LuckStarFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { LuckStarCell } from "../cell/LuckStarCell";
import { LuckStarRankView } from "./LuckStarRankView";
import { LuckStarTurnControl } from "../manager/LuckStarTurnControl";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { EquipType } from "../../ddt/data/EquipType";
import { LuckStarEvent } from "../event/LuckStarEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BagEvent } from "../../ddt/events/BagEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LuckStarManager } from "../manager/LuckStarManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { AwardsView } from "../../ddt/view/bossbox/AwardsView";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { ShopBuyManager } from "../../shop/manager/ShopBuyManager";
import { ItemManager } from "../../ddt/manager/ItemManager";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { LuckStarCoinsView } from "./LuckStarCoinsView";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { HelpPrompt } from "../../store/HelpPrompt";
import type { HelpFrame } from "../../store/HelpFrame";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";

export class LuckStarFrame extends Frame {
  declare _bg: ScaleBitmapImage;
  declare _superLuckyStarBg: Bitmap;
  declare _luckyStarCount: number;
  declare _cell: LuckStarCell[];
  declare _startBtn: BaseButton;
  declare _stopBtn: BaseButton;
  declare _autoCheck: SelectedCheckButton;
  declare _numText: FilterFrameText;
  declare _coinsView: LuckStarCoinsView;
  declare _rankView: LuckStarRankView;
  declare _buyBtn: BaseButton;
  declare _helpBtn: BaseButton;
  declare _explain: FilterFrameText;
  declare _coins: FilterFrameText;
  declare _coinsAward: FilterFrameText;
  declare _awardAction: MovieClip;
  declare _turnControl: LuckStarTurnControl;
  declare _select: number;
  declare _rewardList: any[];
  declare _turnComplete: boolean;
  declare _helpNumText: FilterFrameText;
  declare _helpRewardPrice: FilterFrameText;
  declare _getRewardPrice: number;
  declare _frame: BaseAlerFrame;
  declare _alert: BaseAlerFrame;

  static readonly MAX_CELL: number = 14;

  constructor() {
    super();
    this.initView();
  }

  initView(): void {
    var _loc2_: LuckStarCell = null;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("luckyStar.view.scale9ImageBg");
    this._superLuckyStarBg = ComponentFactory.Instance.creatBitmap("luckyStar.view.SuperLuckyStarBg");
    this._autoCheck = ComponentFactory.Instance.creatComponentByStylename("luckyStar.view.AutoOpenButton");
    this._numText = ComponentFactory.Instance.creatComponentByStylename("luckyStar.view.starNumText");
    this._startBtn = ComponentFactory.Instance.creat("luckyStar.view.TurnStartBtn");
    this._startBtn.tipData = LanguageMgr.GetTranslation("ddt.luckStar.buttonTip");
    this._stopBtn = ComponentFactory.Instance.creat("luckyStar.view.TurnStopBtn");
    this._stopBtn.tipData = LanguageMgr.GetTranslation("ddt.luckStar.stopBtnTip");
    this._coinsView = ComponentFactory.Instance.creatCustomObject("luckyStar.view.luckyStarCoinsView");
    this._buyBtn = ComponentFactory.Instance.creatComponentByStylename("luckyStar.view.BoxBtn");
    this._buyBtn.tipData = LanguageMgr.GetTranslation("ddt.luckStar.buyLuckStar");
    this._rankView = new LuckStarRankView();
    PositionUtils.setPos(this._rankView, "luckyStar.view.rankViewPos");
    this._helpBtn = ComponentFactory.Instance.creatComponentByStylename("luckyStar.view.HelpBtn");
    this._getRewardPrice = int(ShopManager.Instance.getMoneyShopItemByTemplateID(EquipType.LUCKYSTAR_ID).getItemPrice(1).moneyValue / 2);
    this._explain = ComponentFactory.Instance.creatComponentByStylename("luckyStar.view.explainText");
    this._explain.text = LanguageMgr.GetTranslation("ddt.luckStar.explain", this._getRewardPrice);
    this._coins = ComponentFactory.Instance.creatComponentByStylename("luckyStar.view.coinsText");
    this._coins.text = this._getRewardPrice + LanguageMgr.GetTranslation("money");
    this._coinsAward = ComponentFactory.Instance.creatComponentByStylename("luckyStar.view.coinsAwardText");
    this._coinsAward.text = LanguageMgr.GetTranslation("ddt.luckStar.explainAward");
    this._turnControl = new LuckStarTurnControl();
    this.addToContent(this._bg);
    this.addToContent(this._helpBtn);
    this.addToContent(this._superLuckyStarBg);
    this.addToContent(this._startBtn);
    this.addToContent(this._stopBtn);
    this.addToContent(this._coinsView);
    this.addToContent(this._buyBtn);
    this.addToContent(this._numText);
    this.addToContent(this._autoCheck);
    this.addToContent(this._rankView);
    this.addToContent(this._explain);
    this.addToContent(this._coins);
    this.addToContent(this._coinsAward);
    this._rewardList = [];
    this._cell = [];
    var _loc1_: number = 0;
    while (_loc1_ < LuckStarFrame.MAX_CELL) {
      _loc2_ = new LuckStarCell();
      _loc2_.selected = false;
      PositionUtils.setPos(_loc2_, "luckyStar.view.cellPos" + _loc1_);
      _loc2_.addEventListener(LuckStarEvent.LUCKYSTAR_EVENT, $m(this, "__onPlayActionEnd"));
      this._cell.push(_loc2_);
      this.addToContent(_loc2_);
      _loc1_++;
    }
    this._autoCheck.addEventListener(Event.SELECT, $m(this, "__selectedChanged"));
    this._startBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onStartLuckyStar"));
    this._stopBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onStopLuckyStar"));
    this._buyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBuyLuckyStar"));
    this._helpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onHelpClick"));
    this._turnControl.addEventListener(LuckStarTurnControl.TURNCOMPLETE, $m(this, "__onTurnComplete"));
    PlayerManager.Instance.Self.PropBag.addEventListener(BagEvent.UPDATE, $m(this, "__onbagUpdate"));
    this.updateCellInfo();
    this.updateLuckyStarCount();
    this.updateLuckyStarCoins();
    this.aotuButton = false;
  }

  __onHelpClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: HelpPrompt = ComponentFactory.Instance.creat("luckyStar.view.HelpPrompt");
    var _loc3_: HelpFrame = ComponentFactory.Instance.creat("luckyStar.view.HelpFrame");
    _loc3_.setView(_loc2_);
    _loc3_.titleText = LanguageMgr.GetTranslation("store.view.HelpButtonText");
    if (!this._helpNumText) {
      this._helpNumText = ComponentFactory.Instance.creat("luckyStar.view.HelpNumText");
    }
    if (!this._helpRewardPrice) {
      this._helpRewardPrice = ComponentFactory.Instance.creat("luckyStar.view.HelpNumText");
    }
    PositionUtils.setPos(this._helpRewardPrice, "luckyStar.view.helpRewardPricePos");
    this._helpNumText.text = LuckStarManager.Instance.model.minUseNum.toString();
    this._helpRewardPrice.text = this._coins.text;
    _loc3_.addChild(this._helpRewardPrice);
    _loc3_.addChild(this._helpNumText);
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __selectedChanged(param1: Event): void {
    SoundManager.instance.play("008");
    if (this._turnControl.turnContinue == this._autoCheck.selected) {
      return;
    }
    this._turnControl.turnContinue = this._autoCheck.selected;
    if (this._turnControl.isTurn) {
      if (this._autoCheck.selected) {
        this.aotuButton = true;
      }
      else {
        this.aotuButton = false;
      }
    }
  }

  getAwardGoods(param1: InventoryItemInfo): void {
    var _loc2_: number = 0;
    while (_loc2_ < this._cell.length) {
      if (this._cell[_loc2_].info.TemplateID == param1.TemplateID) {
        this._select = _loc2_;
      }
      _loc2_++;
    }
    this._rewardList.push(param1);
    this.startTurn();
  }

  __onPlayActionEnd(param1: LuckStarEvent): void {
    if (param1.code == LuckStarEvent.CELL_ACTION_COMPLETE) {
      SocketManager.Instance.out.sendLuckyStarTurnComplete();
      if (this._cell[this._select].isMaxAward) {
        LuckStarManager.Instance.model.coins = 1000;
      }
      if (this._autoCheck.selected && this._luckyStarCount > 0 && LuckStarManager.Instance.isOpen) {
        this.turnLuckyStar();
      }
      else {
        this.showAward();
      }
    }
  }

  showAward(): void {
    if (!LuckStarManager.Instance.isOpen) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.luckStar.activityOver"));
    }
    SoundManager.instance.resumeMusic();
    this._turnComplete = true;
    this.aotuButton = false;
    if (this._rewardList.length > 1) {
      this.showAwardFrame();
      return;
    }
    this._rewardList.splice(0, this._rewardList.length);
  }

  showAwardFrame(): void {
    if (this._frame) {
      return;
    }
    this._frame = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.ItemPreviewListFrame");
    var _loc1_: AwardsView = new AwardsView();
    _loc1_.goodsList = this._rewardList;
    _loc1_.boxType = 4;
    var _loc2_: FilterFrameText = ComponentFactory.Instance.creat("bagandinfo.awardsFFT");
    _loc2_.text = LanguageMgr.GetTranslation("roulette.tipTxt4");
    var _loc3_: AlertInfo = new AlertInfo(LanguageMgr.GetTranslation("dice.reward.title"));
    _loc3_.showCancel = false;
    _loc3_.moveEnable = false;
    this._frame.info = _loc3_;
    this._frame.addToContent(_loc1_);
    this._frame.addToContent(_loc2_);
    this._frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__onFrameClose"));
    LayerManager.Instance.addToLayer(this._frame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __onFrameClose(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    (param1.currentTarget as BaseAlerFrame).removeEventListener(FrameEvent.RESPONSE, $m(this, "__onFrameClose"));
    ObjectUtils.disposeObject(param1.currentTarget);
    this._frame = null;
    this._rewardList.splice(0, this._rewardList.length);
  }

  __onTurnComplete(param1: Event): void {
    this._cell[this._select].selected = false;
    if (this._cell[this._select].isMaxAward) {
      this._autoCheck.selected = false;
    }
    this._cell[this._select].playAction();
  }

  __onStartLuckyStar(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (LuckStarManager.Instance.isOpen) {
      this.turnLuckyStar();
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.luckStar.activityOver"));
    }
  }

  __onStopLuckyStar(param1: MouseEvent): void {
    this.aotuButton = false;
  }

  set aotuButton(param1: boolean) {
    if (param1) {
      this._startBtn.enable = false;
      if (this._autoCheck.selected) {
        this._stopBtn.visible = true;
        this._startBtn.visible = false;
      }
    }
    else {
      this._startBtn.visible = true;
      if (!this._turnControl.isTurn) {
        this._startBtn.enable = true;
      }
      this._autoCheck.selected = false;
      this._stopBtn.visible = false;
    }
  }

  turnLuckyStar(): void {
    if (this._luckyStarCount <= 0) {
      this.helpBuyAlert();
    }
    else {
      this.aotuButton = true;
      SocketManager.Instance.out.sendLuckyStarTurn();
    }
  }

  helpBuyAlert(): void {
    this._alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("church.churchScene.SceneUI.info"), LanguageMgr.GetTranslation("ddt.luckStar.notLuckStar"), "", "", true, true, true, LayerManager.BLCAK_BLOCKGOUND);
    this._alert.moveEnable = false;
    this._alert.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this._alert.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    ObjectUtils.disposeObject(this._alert);
    this._alert = null;
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.buyStar();
    }
  }

  startTurn(): void {
    SoundManager.instance.pauseMusic();
    this._turnComplete = false;
    this.aotuButton = true;
    this.playCoinsAction();
    this._turnControl.turnContinue = this._autoCheck.selected;
    this._turnControl.turn(this._cell, this._select - 1);
  }

  playCoinsAction(): void {
    if (this._awardAction) {
      this._awardAction.stop();
      this._awardAction.removeEventListener(Event.ENTER_FRAME, $m(this, "disposeAwardAction"));
    }
    ObjectUtils.disposeObject(this._awardAction);
    this._awardAction = null;
    this._awardAction = ComponentFactory.Instance.creat("luckyStar.view.CoinsAwardAction");
    PositionUtils.setPos(this._awardAction, "luckyStar.view.awardActionPos");
    this.addToContent(this._awardAction);
    this._awardAction.gotoAndPlay(1);
    this._awardAction.addEventListener(Event.ENTER_FRAME, $m(this, "disposeAwardAction"));
  }

  disposeAwardAction(param1: Event): void {
    if (this._awardAction.currentFrame == this._awardAction.totalFrames - 1) {
      if (this._awardAction) {
        this._awardAction.stop();
        this._awardAction.removeEventListener(Event.ENTER_FRAME, $m(this, "disposeAwardAction"));
      }
      ObjectUtils.disposeObject(this._awardAction);
      this._awardAction = null;
    }
  }

  __onBuyLuckyStar(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.buyStar();
  }

  buyStar(): void {
    var _loc1_: ShopItemInfo = ShopManager.Instance.getShopItemByTemplateID(EquipType.LUCKYSTAR_ID, 3);
    ShopBuyManager.Instance.buy(_loc1_.GoodsID);
    //,_loc1_.isDiscount,_loc1_.getItemPrice(1).PriceType);
  }

  __onbagUpdate(param1: BagEvent): void {
    this.updateLuckyStarCount();
  }

  updateLuckyStarCount(): void {
    var _loc1_: number = PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(EquipType.LUCKYSTAR_ID);
    if (this._luckyStarCount != _loc1_) {
      this._luckyStarCount = _loc1_;
      this._numText.text = this._luckyStarCount.toString();
    }
  }

  updateCellInfo(): void {
    var _loc1_: number = LuckStarManager.Instance.model.goods.length;
    if (!this._cell) {
      return;
    }
    var _loc2_: number = 0;
    while (_loc2_ < LuckStarFrame.MAX_CELL && _loc2_ < _loc1_) {
      this._cell[_loc2_].info = LuckStarManager.Instance.model.goods[_loc2_];
      this._cell[_loc2_].info.Quality = ItemManager.Instance.getTemplateById(this._cell[_loc2_].info.TemplateID).Quality;
      this._cell[_loc2_].count = LuckStarManager.Instance.model.goods[_loc2_].Count;
      _loc2_++;
    }
  }

  updateMinUseNum(): void {
    this._rankView.updateHelpText();
  }

  updateLuckyStarCoins(): void {
    if (LuckStarManager.Instance.model.coins != 0) {
      this._coinsView.count = LuckStarManager.Instance.model.coins;
    }
  }

  updateRankInfo(): void {
    this._rankView.lastUpdateTime();
    this._rankView.updateSelfInfo();
    this._rankView.updateRankInfo();
    this.updateActivityDate();
  }

  updateActivityDate(): void {
    this._rankView.updateActivityDate();
  }

  updatePlayActionList(): void {
    this._rankView.updateNewAwardList();
  }

  updateNewAwardList(param1: string, param2: number, param3: number): void {
    param2 |= 0; param3 |= 0;
    this._rankView.insertNewAwardItem(param1, param2, param3);
  }

  get isTurn(): boolean {
    return !this._turnComplete;
  }

  dispose(): void {
    var _loc1_: LuckStarCell = null;
    PlayerManager.Instance.Self.PropBag.removeEventListener(BagEvent.UPDATE, $m(this, "__onbagUpdate"));
    this._startBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onStartLuckyStar"));
    this._stopBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onStopLuckyStar"));
    this._autoCheck.removeEventListener(Event.SELECT, $m(this, "__selectedChanged"));
    this._helpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onHelpClick"));
    this._buyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBuyLuckyStar"));
    this._turnControl.removeEventListener(LuckStarTurnControl.TURNCOMPLETE, $m(this, "__onTurnComplete"));
    if (this._frame) {
      this._frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onFrameClose"));
      ObjectUtils.disposeObject(this._frame);
      this._frame = null;
    }
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._superLuckyStarBg);
    this._superLuckyStarBg = null;
    ObjectUtils.disposeObject(this._startBtn);
    this._startBtn = null;
    ObjectUtils.disposeObject(this._stopBtn);
    this._stopBtn = null;
    while (this._cell.length) {
      _loc1_ = this._cell.pop();
      _loc1_.removeEventListener(LuckStarEvent.LUCKYSTAR_EVENT, $m(this, "__onPlayActionEnd"));
      ObjectUtils.disposeObject(_loc1_);
    }
    this._rewardList = null;
    this._cell = null;
    ObjectUtils.disposeObject(this._autoCheck);
    this._autoCheck = null;
    ObjectUtils.disposeObject(this._numText);
    this._numText = null;
    ObjectUtils.disposeObject(this._coinsView);
    this._coinsView = null;
    ObjectUtils.disposeObject(this._rankView);
    this._rankView = null;
    ObjectUtils.disposeObject(this._helpBtn);
    this._helpBtn = null;
    ObjectUtils.disposeObject(this._buyBtn);
    this._buyBtn = null;
    ObjectUtils.disposeObject(this._explain);
    this._explain = null;
    ObjectUtils.disposeObject(this._coins);
    this._coins = null;
    ObjectUtils.disposeObject(this._coinsAward);
    this._coinsAward = null;
    ObjectUtils.disposeObject(this._helpNumText);
    this._helpNumText = null;
    ObjectUtils.disposeObject(this._helpRewardPrice);
    this._helpRewardPrice = null;
    if (this._awardAction) {
      this._awardAction.stop();
      this._awardAction.removeEventListener(Event.ENTER_FRAME, $m(this, "disposeAwardAction"));
    }
    ObjectUtils.disposeObject(this._awardAction);
    this._awardAction = null;
    if (this._turnControl) {
      this._turnControl.dispose();
      this._turnControl = null;
    }
    super.dispose();
  }

}
$class(LuckStarFrame, "luckStar.view.LuckStarFrame", {
  fields(this: LuckStarFrame) {
    this._bg ??= null;
    this._superLuckyStarBg ??= null;
    this._luckyStarCount = 10;
    this._cell ??= null;
    this._startBtn ??= null;
    this._stopBtn ??= null;
    this._autoCheck ??= null;
    this._numText ??= null;
    this._coinsView ??= null;
    this._rankView ??= null;
    this._buyBtn ??= null;
    this._helpBtn ??= null;
    this._explain ??= null;
    this._coins ??= null;
    this._coinsAward ??= null;
    this._awardAction ??= null;
    this._turnControl ??= null;
    this._select ??= 0;
    this._rewardList ??= null;
    this._turnComplete = true;
    this._helpNumText ??= null;
    this._helpRewardPrice ??= null;
    this._getRewardPrice ??= 0;
    this._frame ??= null;
    this._alert ??= null;
  },
  describe: "a:isTurn:Boolean:readonly",
});
