// Gerado de `luckStar/manager/LuckStarManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { LuckStarModel } from "../model/LuckStarModel";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { LuckStarEvent } from "../event/LuckStarEvent";
import { HallIconManager } from "../../hallIcon/HallIconManager";
import { HallIconType } from "../../hallIcon/HallIconType";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { LoadingLuckStarUI } from "../LoadingLuckStarUI";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { LuckStarFrame } from "../view/LuckStarFrame";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class LuckStarManager {
  declare _frame: LuckStarFrame;
  declare _model: LuckStarModel;
  declare _isOpen: boolean;

  static _instance: LuckStarManager = null;

  constructor() {
    $init(this);
    this._model = new LuckStarModel();
  }

  static get Instance(): LuckStarManager {
    if (LuckStarManager._instance == null) {
      LuckStarManager._instance = new LuckStarManager();
    }
    return LuckStarManager._instance;
  }

  setup(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LUCKYSTAR_OPEN, $m(this, "__onActivityOpen"));
  }

  __onActivityOpen(param1: CrazyTankSocketEvent): void {
    if (!this._isOpen) {
      SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LUCKYSTAR_END, $m(this, "__onActivityEnd"));
    }
    this._isOpen = true;
    this.addEnterIcon();
  }

  __onActivityEnd(param1: CrazyTankSocketEvent): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.LUCKYSTAR_END, $m(this, "__onActivityEnd"));
    this._isOpen = false;
    this.disposeEnterIcon();
  }

  __onAllGoodsInfo(param1: CrazyTankSocketEvent): void {
    var _loc8_: number = 0;
    var _loc9_: InventoryItemInfo = null;
    var _loc2_: PackageIn = param1.pkg;
    this._model.coins = _loc2_.readInt();
    this._model.setActivityDate(_loc2_.readDate(), _loc2_.readDate());
    this._model.minUseNum = _loc2_.readInt();
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: InventoryItemInfo[] = [];
    var _loc5_: number = 0;
    while (_loc5_ < _loc3_) {
      _loc8_ = _loc2_.readInt();
      _loc9_ = this.getTemplateInfo(_loc8_);
      _loc9_.StrengthenLevel = _loc2_.readInt();
      _loc9_.Count = _loc2_.readInt();
      _loc9_.ValidDate = _loc2_.readInt();
      _loc9_.AttackCompose = _loc2_.readInt();
      _loc9_.DefendCompose = _loc2_.readInt();
      _loc9_.AgilityCompose = _loc2_.readInt();
      _loc9_.LuckCompose = _loc2_.readInt();
      _loc9_.IsBinds = _loc2_.readBoolean();
      _loc9_.Quality = _loc2_.readInt();
      _loc4_.push(_loc9_);
      _loc5_++;
    }
    var _loc6_: InventoryItemInfo[] = _loc4_.slice();
    var _loc7_: number = _loc6_.length;
    while (_loc7_) {
      _loc6_.push(_loc6_.splice(int(Math.random() * _loc7_--), 1)[0]);
    }
    this._model.goods = _loc6_;
    if (this._frame) {
      this._frame.updateActivityDate();
    }
  }

  __onTurnGoodsInfo(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    this._model.coins = _loc2_.readInt();
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: InventoryItemInfo = this.getTemplateInfo(_loc3_);
    _loc4_.StrengthenLevel = _loc2_.readInt();
    _loc4_.Count = _loc2_.readInt();
    _loc4_.ValidDate = _loc2_.readInt();
    _loc4_.AttackCompose = _loc2_.readInt();
    _loc4_.DefendCompose = _loc2_.readInt();
    _loc4_.AgilityCompose = _loc2_.readInt();
    _loc4_.LuckCompose = _loc2_.readInt();
    _loc4_.IsBinds = _loc2_.readBoolean();
    this._frame.getAwardGoods(_loc4_);
  }

  __onUpdateReward(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: number = _loc2_.readInt();
    var _loc5_: string = _loc2_.readUTF();
    this._frame.updateNewAwardList(_loc5_, _loc3_, _loc4_);
  }

  __onReward(param1: CrazyTankSocketEvent): void {
    var _loc6_: any[] = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: any[][] = [];
    var _loc5_: number = 0;
    while (_loc5_ < _loc3_) {
      _loc6_ = [];
      _loc6_.push(_loc2_.readInt());
      _loc6_.push(_loc2_.readInt());
      _loc6_.push(_loc2_.readUTF());
      _loc4_.push(_loc6_);
      _loc5_++;
    }
    this._model.newRewardList = _loc4_;
  }

  __onAwardRank(param1: CrazyTankSocketEvent): void {
    var _loc6_: number = 0;
    var _loc7_: InventoryItemInfo = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: InventoryItemInfo[] = [];
    var _loc5_: number = 0;
    while (_loc5_ < _loc3_) {
      _loc6_ = _loc2_.readInt();
      _loc7_ = this.getTemplateInfo(_loc6_);
      _loc7_.StrengthenLevel = _loc2_.readInt();
      _loc7_.Count = _loc2_.readInt();
      _loc7_.ValidDate = _loc2_.readInt();
      _loc7_.AttackCompose = _loc2_.readInt();
      _loc7_.DefendCompose = _loc2_.readInt();
      _loc7_.AgilityCompose = _loc2_.readInt();
      _loc7_.LuckCompose = _loc2_.readInt();
      _loc7_.IsBinds = _loc2_.readBoolean();
      _loc7_.Quality = _loc2_.readInt();
      _loc4_.push(_loc7_);
      _loc5_++;
    }
    this._model.reward = _loc4_;
  }

  getTemplateInfo(param1: number): InventoryItemInfo {
    param1 |= 0;
    var _loc2_: InventoryItemInfo = new InventoryItemInfo();
    _loc2_.TemplateID = param1;
    ItemManager.fill(_loc2_);
    return _loc2_;
  }

  _onLuckyStarEvent(param1: LuckStarEvent): void {
    if (this._frame) {
      if (param1.code == LuckStarEvent.GOODS) {
        this._frame.updateCellInfo();
        this._frame.updateMinUseNum();
      }
      else if (param1.code == LuckStarEvent.COINS) {
        this._frame.updateLuckyStarCoins();
      }
      else if (param1.code == LuckStarEvent.NEW_REWARD_LIST) {
        this._frame.updatePlayActionList();
      }
    }
  }

  addEnterIcon(): void {
    HallIconManager.instance.updateSwitchHandler(HallIconType.LUCKSTAR, true);
  }

  onClickLuckyStarIocn(param1: MouseEvent): void {
    if (StateManager.currentStateType == StateType.MAIN) {
      LoadingLuckStarUI.Instance.startLoad();
    }
  }

  disposeEnterIcon(): void {
    HallIconManager.instance.updateSwitchHandler(HallIconType.LUCKSTAR, false);
  }

  dispose(): void {
    this.disposeEnterIcon();
  }

  openLuckyStarFrame(): void {
    if (this._frame == null) {
      this._frame = ComponentFactory.Instance.creat("luckyStar.view.LuckStarFrame");
      this._frame.titleText = LanguageMgr.GetTranslation("ddt.luckStar.frameTitle");
      this._frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__onFrameClose"));
      this._model.addEventListener(LuckStarEvent.LUCKYSTAR_EVENT, $m(this, "_onLuckyStarEvent"));
    }
    LoadingLuckStarUI.Instance.RequestActivityRank();
    LayerManager.Instance.addToLayer(this._frame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this.addSocketEvent();
    SocketManager.Instance.out.sendLuckyStarEnter();
  }

  __onFrameClose(param1: FrameEvent): void {
    SoundManager.instance.playButtonSound();
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      if (this._frame.isTurn) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.luckStar.notExit"));
        return;
      }
      this._frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onFrameClose"));
      this._model.removeEventListener(LuckStarEvent.LUCKYSTAR_EVENT, $m(this, "_onLuckyStarEvent"));
      ObjectUtils.disposeObject(this._frame);
      this._frame = null;
      SocketManager.Instance.out.sendLuckyStarClose();
      this.removeSocketEvent();
    }
  }

  addSocketEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LUCKYSTAR_GOODSINFO, $m(this, "__onTurnGoodsInfo"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LUCKYSTAR_REWARDINFO, $m(this, "__onUpdateReward"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LUCKYSTAR_ALLGOODS, $m(this, "__onAllGoodsInfo"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LUCKYSTAR_RECORD, $m(this, "__onReward"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LUCKYSTAR_AWARDRANK, $m(this, "__onAwardRank"));
  }

  removeSocketEvent(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.LUCKYSTAR_GOODSINFO, $m(this, "__onTurnGoodsInfo"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.LUCKYSTAR_REWARDINFO, $m(this, "__onUpdateReward"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.LUCKYSTAR_ALLGOODS, $m(this, "__onAllGoodsInfo"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.LUCKYSTAR_RECORD, $m(this, "__onReward"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.LUCKYSTAR_AWARDRANK, $m(this, "__onAwardRank"));
  }

  updateLuckyStarRank(param1: any): void {
    if (this._frame) {
      this._frame.updateRankInfo();
    }
  }

  get openState(): boolean {
    return this._frame != null;
  }

  get isOpen(): boolean {
    return this._isOpen;
  }

  get model(): LuckStarModel {
    return this._model;
  }

}
$class(LuckStarManager, "luckStar.manager.LuckStarManager", {
  fields(this: LuckStarManager) {
    this._frame ??= null;
    this._model ??= null;
    this._isOpen ??= false;
  },
  describe: "a:openState:Boolean:readonly;a:isOpen:Boolean:readonly;a:model:luckStar.model::LuckStarModel:readonly",
});
