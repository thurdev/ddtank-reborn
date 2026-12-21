// Gerado de `store/states/BaseStoreView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $is, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { StoreMainView } from "../StoreMainView";
import { ForgeMainView } from "../forge/ForgeMainView";
import { StoreTips } from "../StoreTips";
import { StoreBagController } from "../view/storeBag/StoreBagController";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { CellEvent } from "../../ddt/events/CellEvent";
import { StoreDargEvent } from "../events/StoreDargEvent";
import { ChoosePanelEvnet } from "../events/ChoosePanelEvnet";
import { StoreIIEvent } from "../events/StoreIIEvent";
import { ConsortiaRateManager } from "../view/ConsortiaRateManager";
import { StrengthDataManager } from "../StrengthDataManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { StoreBagCell } from "../view/storeBag/StoreBagCell";
import { BagInfo } from "../../ddt/data/BagInfo";
import { StoreIIStrengthBG } from "../view/strength/StoreIIStrengthBG";
import { StoreIIComposeBG } from "../view/Compose/StoreIIComposeBG";
import { StoreIIFusionBG } from "../view/fusion/StoreIIFusionBG";
import { EquipType } from "../../ddt/data/EquipType";
import { StoneType } from "../../ddt/data/StoneType";
import { StoreEmbedBG } from "../view/embed/StoreEmbedBG";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { StoreIITransferBG } from "../view/transfer/StoreIITransferBG";
import { TaskManager } from "../../ddt/manager/TaskManager";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ConsortionModelControl } from "../../consortion/ConsortionModelControl";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { StoreController } from "../StoreController";
import type { StoreModel } from "../data/StoreModel";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { MovieImage } from "../../com/pickgliss/ui/image/MovieImage";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { IStoreViewBG } from "../IStoreViewBG";
import type { BagCell } from "../../bagAndInfo/cell/BagCell";
import type { Event } from "@ddt/flash/events/Event";

export class BaseStoreView extends Sprite {
  declare _controller: StoreController;
  declare _model: StoreModel;
  declare _storeview: StoreMainView;
  declare _forgeview: ForgeMainView;
  declare _tip: StoreTips;
  declare _storeBag: StoreBagController;
  declare _soundTimer: Timer;
  declare _guideEmbed: MovieClip;
  declare _type: string;
  declare _consortiaManagerBtn: BaseButton;
  declare _consortiaBtnEffect: MovieImage;

  constructor(param1: StoreController, param2: string) {
    super();
    $init(this);
    this._controller = param1;
    this._model = this._controller.Model;
    this.init();
    this.initEvent();
    this.type = param2;
    this._soundTimer = new Timer(7500, 1);
  }

  init(): void {
    var _loc1_: Scale9CornerImage = ComponentFactory.Instance.creatComponentByStylename("store.scale9BG");
    this.addChild(_loc1_);
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.store.StoreBG");
    this.addChild(_loc2_);
    this._consortiaManagerBtn = ComponentFactory.Instance.creat("store.consortiaManagerBtn");
    this.addChild(this._consortiaManagerBtn);
    this._consortiaBtnEffect = ComponentFactory.Instance.creatComponentByStylename("store.ManagerEffect");
    this.addChild(this._consortiaBtnEffect);
    this._consortiaManagerBtn.visible = this._consortiaBtnEffect.visible = this._consortiaBtnEffect.mouseChildren = this._consortiaBtnEffect.mouseEnabled = false;
    this._forgeview = ComponentFactory.Instance.creat("store.forgeview");
    this._forgeview.visible = false;
    this.addChild(this._forgeview);
    this._storeview = ComponentFactory.Instance.creat("store.MainView");
    this._storeview.visible = true;
    this.addChild(this._storeview);
    this._storeBag = new StoreBagController(this._model);
    this._storeBag.getBagView().visible = true;
    this.addChild(this._storeBag.getView());
    this._tip = ComponentFactory.Instance.creat("store.storeTip");
    this.addChild(this._tip);
  }

  showForeView(param1: number = 0): void {
    param1 |= 0;
    ForgeMainView.IsExalt = false;
    if (param1 == 0) {
      this._storeBag.getBagView().visible = true;
      if (this._forgeview) {
        this._forgeview.visible = false;
      }
      this._storeview.currentPanelIndex = this._storeview.panelIndex;
      this._storeview.visible = true;
      return;
    }
    this._forgeview.changeHandler(null);
    ForgeMainView.ISFRIST = true;
    if (ForgeMainView.IsExalt) {
      this._storeBag.getBagView().visible = true;
    }
    else {
      this._storeBag.getBagView().visible = false;
    }
    this._storeview.visible = false;
    this._forgeview.visible = true;
  }

  initEvent(): void {
    this._consortiaManagerBtn.addEventListener(MouseEvent.CLICK, $m(this, "assetBtnClickHandler"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ITEM_COMPOSE, $m(this, "__showTipsIII"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ITEM_STRENGTH, $m(this, "__showTip"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ITEM_FUSION, $m(this, "__showTipII"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ITEM_TRANSFER, $m(this, "__showTipsIII"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ITEM_REFINERY, $m(this, "__showTipsIII"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ITEM_ADVANCE, $m(this, "__showExaltTips"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ITEM_EMBED, $m(this, "__showTipsIII"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.OPEN_FIVE_SIX_HOLE_EMEBED, $m(this, "__openHoleComplete"));
    this._storeBag.getView().addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    this._storeBag.getView().addEventListener(StoreDargEvent.START_DARG, $m(this, "startShine"));
    this._storeBag.getView().addEventListener(StoreDargEvent.STOP_DARG, $m(this, "stopShine"));
    this._storeview.addEventListener(ChoosePanelEvnet.CHOOSEPANELEVENT, $m(this, "refresh"));
    this._storeview.addEventListener(StoreIIEvent.EMBED_CLICK, $m(this, "embedClickHandler"));
    this._storeview.addEventListener(StoreIIEvent.EMBED_INFORCHANGE, $m(this, "embedInfoChangeHandler"));
    this._forgeview.addEventListener(ChoosePanelEvnet.CHOOSEPANELEVENT, $m(this, "refresh"));
    ConsortiaRateManager.instance.addEventListener(ConsortiaRateManager.CHANGE_CONSORTIA, $m(this, "_changeConsortia"));
  }

  removeEvent(): void {
    this._consortiaManagerBtn.removeEventListener(MouseEvent.CLICK, $m(this, "assetBtnClickHandler"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.ITEM_COMPOSE, $m(this, "__showTipsIII"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.ITEM_STRENGTH, $m(this, "__showTip"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.ITEM_FUSION, $m(this, "__showTipII"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.ITEM_TRANSFER, $m(this, "__showTipsIII"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.ITEM_REFINERY, $m(this, "__showTipsIII"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.ITEM_EMBED, $m(this, "__showTipsIII"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.ITEM_ADVANCE, $m(this, "__showExaltTips"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.OPEN_FIVE_SIX_HOLE_EMEBED, $m(this, "__openHoleComplete"));
    this._storeBag.getView().removeEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    this._storeBag.getView().removeEventListener(StoreDargEvent.START_DARG, $m(this, "startShine"));
    this._storeBag.getView().removeEventListener(StoreDargEvent.STOP_DARG, $m(this, "stopShine"));
    this._storeview.removeEventListener(ChoosePanelEvnet.CHOOSEPANELEVENT, $m(this, "refresh"));
    this._storeview.removeEventListener(StoreIIEvent.EMBED_CLICK, $m(this, "embedClickHandler"));
    this._storeview.removeEventListener(StoreIIEvent.EMBED_INFORCHANGE, $m(this, "embedInfoChangeHandler"));
    this._forgeview.removeEventListener(ChoosePanelEvnet.CHOOSEPANELEVENT, $m(this, "refresh"));
    ConsortiaRateManager.instance.removeEventListener(ConsortiaRateManager.CHANGE_CONSORTIA, $m(this, "_changeConsortia"));
  }

  __showExaltTips(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = param1.pkg.readByte();
    var _loc3_: number = param1.pkg.readInt();
    if (_loc2_ == 0) {
      this._tip.showSuccess();
      StrengthDataManager.instance.exaltFinish();
    }
    else {
      StrengthDataManager.instance.exaltFail(_loc3_);
    }
  }

  setAutoLinkNum(param1: number): void {
    param1 |= 0;
    this._model.NeedAutoLink = param1;
  }

  refresh(param1: ChoosePanelEvnet): void {
    this._model.currentPanel = param1.currentPanle;
    this._storeBag.setList(this._model);
    this._storeBag.changeMsg(this._model.currentPanel + 1);
  }

  __cellDoubleClick(param1: CellEvent): void {
    var _loc2_: IStoreViewBG = null;
    param1.stopImmediatePropagation();
    if (PlayerManager.Instance.Self.bagLocked) {
      SoundManager.instance.play("008");
      BaglockedManager.Instance.show();
      return;
    }
    var _loc3_: BagCell = $as(param1.data, StoreBagCell);
    if (ForgeMainView.IsExalt) {
      _loc2_ = this._forgeview.exaltPanel;
    }
    else {
      _loc2_ = this._storeview.currentPanel;
    }
    _loc2_.dragDrop(_loc3_);
  }

  autoLink(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: BagCell = null;
    var _loc4_: IStoreViewBG = null;
    if (ForgeMainView.IsExalt) {
      _loc4_ = this._forgeview.exaltPanel;
    }
    else {
      _loc4_ = this._storeview.currentPanel;
    }
    if (param1 == BagInfo.EQUIPBAG) {
      _loc3_ = this._storeBag.getEquipCell(param2);
    }
    else {
      _loc3_ = this._storeBag.getPropCell(param2);
    }
    _loc4_.dragDrop(_loc3_);
  }

  startShine(param1: StoreDargEvent): void {
    var _loc2_: StoreIIStrengthBG = null;
    var _loc3_: StoreIIComposeBG = null;
    var _loc4_: StoreIIFusionBG = null;
    var _loc5_: IStoreViewBG = this._storeview.currentPanel;
    if ($is(_loc5_, StoreIIStrengthBG)) {
      _loc2_ = $as(_loc5_, StoreIIStrengthBG);
      if (param1.sourceInfo.CanEquip) {
        _loc2_.startShine(5);
      }
      else if (EquipType.isStrengthStone(param1.sourceInfo)) {
        _loc2_.startShine(0);
        _loc2_.startShine(1);
        _loc2_.startShine(2);
      }
      else if (param1.sourceInfo.Property1 == StoneType.LUCKY) {
        _loc2_.startShine(4);
      }
      else if (param1.sourceInfo.Property1 == StoneType.SOULSYMBOL) {
        _loc2_.startShine(3);
      }
    }
    else if ($is(_loc5_, StoreIIComposeBG)) {
      _loc3_ = $as(_loc5_, StoreIIComposeBG);
      if (param1.sourceInfo.CanEquip) {
        _loc3_.startShine(1);
      }
      else if (param1.sourceInfo.Property1 == StoneType.COMPOSE) {
        _loc3_.startShine(2);
      }
      else if (param1.sourceInfo.Property1 == StoneType.LUCKY) {
        _loc3_.startShine(0);
      }
    }
    else if ($is(_loc5_, StoreIIFusionBG)) {
      _loc4_ = $as(_loc5_, StoreIIFusionBG);
      if (param1.sourceInfo.Property1 == StoneType.FORMULA) {
        _loc4_.startShine(0);
      }
      else if (EquipType.isFusion(param1.sourceInfo)) {
        _loc4_.startShine(1);
        _loc4_.startShine(2);
        _loc4_.startShine(3);
        _loc4_.startShine(4);
      }
    }
    else if ($is(_loc5_, StoreEmbedBG)) {
      if (param1.sourceInfo.CanEquip) {
        ($as(_loc5_, StoreEmbedBG)).startShine();
      }
      else {
        if (param1.sourceInfo.Property1 == "31" && param1.sourceInfo.Property2 == "1") {
          ($as(_loc5_, StoreEmbedBG)).stoneStartShine(1, $as(param1.sourceInfo, InventoryItemInfo));
        }
        if (param1.sourceInfo.Property1 == "31" && param1.sourceInfo.Property2 == "2") {
          ($as(_loc5_, StoreEmbedBG)).stoneStartShine(2, $as(param1.sourceInfo, InventoryItemInfo));
        }
        if (param1.sourceInfo.Property1 == "31" && param1.sourceInfo.Property2 == "3") {
          ($as(_loc5_, StoreEmbedBG)).stoneStartShine(3, $as(param1.sourceInfo, InventoryItemInfo));
        }
      }
      _loc5_ = null;
    }
  }

  stopShine(param1: StoreDargEvent): void {
    if ($is(this._storeview.currentPanel, StoreIIStrengthBG)) {
      ($as(this._storeview.currentPanel, StoreIIStrengthBG)).stopShine();
    }
    else if ($is(this._storeview.currentPanel, StoreIIComposeBG)) {
      ($as(this._storeview.currentPanel, StoreIIComposeBG)).stopShine();
    }
    else if ($is(this._storeview.currentPanel, StoreIIFusionBG)) {
      ($as(this._storeview.currentPanel, StoreIIFusionBG)).stopShine();
    }
    else if ($is(this._storeview.currentPanel, StoreIITransferBG)) {
      ($as(this._storeview.currentPanel, StoreIITransferBG)).stopShine();
    }
    else if ($is(this._storeview.currentPanel, StoreEmbedBG)) {
      ($as(this._storeview.currentPanel, StoreEmbedBG)).stopShine();
    }
  }

  __showTip(param1: CrazyTankSocketEvent): void {
    var _loc2_: InventoryItemInfo = null;
    this._tip.isDisplayerTip = true;
    var _loc3_: number = param1.pkg.readByte();
    var _loc4_: boolean = param1.pkg.readBoolean();
    if (_loc3_ == 0) {
      TaskManager.checkHighLight();
      this._tip.showStrengthSuccess(($as(this._storeview.currentPanel, StoreIIStrengthBG)).getStrengthItemCellInfo(), _loc4_);
      if (_loc4_) {
        _loc2_ = ($as(this._storeview.currentPanel, StoreIIStrengthBG)).getStrengthItemCellInfo();
        this.appearHoleTips(_loc2_);
        this.checkHasStrengthLevelThree(_loc2_);
      }
    }
    else if (_loc3_ == 1) {
      this._tip.showFail();
    }
    else if (_loc3_ == 2) {
      this._tip.showFiveFail();
    }
    else if (_loc3_ == 3) {
      ConsortiaRateManager.instance.reset();
    }
  }

  checkHasStrengthLevelThree(param1: InventoryItemInfo): void {
    if (PlayerManager.Instance.Self.Grade < 15 && this._model.checkEmbeded() && SharedManager.Instance.hasStrength3[PlayerManager.Instance.Self.ID] == undefined && param1.StrengthenLevel == 3) {
      this.matteGuideEmbed();
      $dset(SharedManager.Instance.hasStrength3, PlayerManager.Instance.Self.ID, true);
      SharedManager.Instance.save();
    }
  }

  __showTipsIII(param1: CrazyTankSocketEvent): void {
    this._tip.isDisplayerTip = true;
    var _loc2_: number = param1.pkg.readByte();
    if (_loc2_ == 0) {
      switch (param1.type) {
        case CrazyTankSocketEvent.ITEM_TRANSFER:
          this._tip.showSuccess(StoreTips.TRANSFER);
          if ($is(this._storeview.currentPanel, StoreIITransferBG)) {
            ($as(this._storeview.currentPanel, StoreIITransferBG)).clearTransferItemCell();
            break;
          }
          break;
        case CrazyTankSocketEvent.ITEM_EMBED:
          this._tip.showSuccess(StoreTips.EMBED);
          break;
        default:
          this._tip.showSuccess();
      }
    }
    else if (_loc2_ == 1) {
      this._tip.showFail();
    }
    else if (_loc2_ == 3) {
      ConsortiaRateManager.instance.reset();
    }
  }

  __openHoleComplete(param1: CrazyTankSocketEvent): void {
    var _loc2_: StoreEmbedBG = null;
    this._tip.isDisplayerTip = true;
    var _loc3_: number = param1.pkg.readByte();
    var _loc4_: boolean = param1.pkg.readBoolean();
    var _loc5_: number = param1.pkg.readInt();
    if (_loc3_ == 0) {
      _loc2_ = $as(this._storeview.currentPanel, StoreEmbedBG);
      if (_loc4_) {
        SoundManager.instance.pauseMusic();
        SoundManager.instance.play("063", false, false);
        this._soundTimer.reset();
        this._soundTimer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__soundComplete"));
        this._soundTimer.start();
        _loc2_.holeLvUp(_loc5_ - 1);
      }
    }
    else if (_loc3_ == 1) {
      this._tip.showFail();
    }
  }

  __soundComplete(param1: TimerEvent): void {
    this._soundTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__soundComplete"));
    SoundManager.instance.resumeMusic();
    SoundManager.instance.stop("063");
    SoundManager.instance.stop("064");
  }

  __showTipII(param1: CrazyTankSocketEvent): void {
    this._tip.isDisplayerTip = false;
    if (!param1.pkg.readBoolean()) {
      this._tip.showFail();
    }
    else {
      this._tip.showSuccess();
    }
    StrengthDataManager.instance.fusionFinish();
  }

  appearHoleTips(param1: InventoryItemInfo): void {
    SoundManager.instance.play("1001");
    this._storeview.shineEmbedBtn();
  }

  showHoleTip(param1: InventoryItemInfo): void {
    if (param1.CategoryID == 1) {
      if (param1.StrengthenLevel == 3 || param1.StrengthenLevel == 9 || param1.StrengthenLevel == 12) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.states.hatOpenProperty"));
      }
      if (param1.StrengthenLevel == 6) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.states.hatOpenDefense"));
      }
    }
    if (param1.CategoryID == 5) {
      if (param1.StrengthenLevel == 3 || param1.StrengthenLevel == 9 || param1.StrengthenLevel == 12) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.states.clothOpenProperty"));
      }
      if (param1.StrengthenLevel == 6) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.states.clothOpenDefense"));
      }
    }
    if (param1.CategoryID == 7) {
      if (param1.StrengthenLevel == 3) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.states.weaponOpenAttack"));
      }
      if (param1.StrengthenLevel == 6 || param1.StrengthenLevel == 9 || param1.StrengthenLevel == 12) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.states.weaponOpenProperty"));
      }
    }
  }

  assetBtnClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._consortiaBtnEffect.visible = false;
    ConsortionModelControl.Instance.alertManagerFrame();
  }

  matteGuideEmbed(): void {
    this._guideEmbed = ComponentFactory.Instance.creat("asset.store.TutorialStepAsset");
    this._guideEmbed.gotoAndStop(1);
    LayerManager.Instance.addToLayer(this._guideEmbed, LayerManager.GAME_TOP_LAYER);
  }

  embedClickHandler(param1: StoreIIEvent): void {
    if (this._guideEmbed) {
      this._guideEmbed.gotoAndStop(6);
    }
  }

  embedInfoChangeHandler(param1: StoreIIEvent): void {
    var _loc2_: BaseAlerFrame = null;
    if (this._guideEmbed) {
      this._guideEmbed.gotoAndStop(11);
      param1.stopImmediatePropagation();
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("store.states.embedTitle"), LanguageMgr.GetTranslation("tank.view.store.matteTips"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, true, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.info.showCancel = false;
      _loc2_.moveEnable = false;
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    }
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK || param1.responseCode == FrameEvent.CANCEL_CLICK) {
      this.okFunction();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  okFunction(): void {
    if (this._guideEmbed) {
      ObjectUtils.disposeObject(this._guideEmbed);
    }
    this._guideEmbed = null;
  }

  set type(param1: string) {
    this._consortiaManagerBtn.visible = this._consortiaBtnEffect.visible = PlayerManager.Instance.Self.ConsortiaID != 0 ? Boolean(Boolean(Boolean(true))) : Boolean(Boolean(Boolean(false)));
  }

  _changeConsortia(param1: Event): void {
    this._consortiaManagerBtn.visible = this._consortiaBtnEffect.visible = PlayerManager.Instance.Self.ConsortiaID != 0 ? Boolean(Boolean(Boolean(true))) : Boolean(Boolean(Boolean(false)));
  }

  set visible(param1: boolean) {
    super.visible = param1;
    if (this._storeview) {
      if (this.visible) {
        this._storeview.refreshCurrentPanel();
      }
      else {
        this._storeview.deleteSomeDataTemp();
      }
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._storeview) {
      ObjectUtils.disposeObject(this._storeview);
    }
    this._storeview = null;
    if (this._tip) {
      ObjectUtils.disposeObject(this._tip);
    }
    this._tip = null;
    if (this._consortiaManagerBtn) {
      ObjectUtils.disposeObject(this._consortiaManagerBtn);
    }
    this._consortiaManagerBtn = null;
    if (this._consortiaBtnEffect) {
      ObjectUtils.disposeObject(this._consortiaBtnEffect);
    }
    this._consortiaBtnEffect = null;
    if (this._guideEmbed) {
      ObjectUtils.disposeObject(this._guideEmbed);
    }
    this._guideEmbed = null;
    if (this._storeBag) {
      ObjectUtils.disposeObject(this._storeBag);
    }
    this._storeBag = null;
    this._controller = null;
    this._model.currentPanel = StoreMainView.STRENGTH;
    this._model = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get visible(): any { return super.visible; }
}
$class(BaseStoreView, "store.states.BaseStoreView", {
  implements: [Disposeable],
  fields(this: BaseStoreView) {
    this._controller ??= null;
    this._model ??= null;
    this._storeview ??= null;
    this._forgeview ??= null;
    this._tip ??= null;
    this._storeBag ??= null;
    this._soundTimer ??= null;
    this._guideEmbed ??= null;
    this._type ??= null;
    this._consortiaManagerBtn ??= null;
    this._consortiaBtnEffect ??= null;
  },
  describe: "v:_storeview:store::StoreMainView;v:_forgeview:store.forge::ForgeMainView;a:type:String:writeonly;a:visible:Boolean:writeonly",
});
