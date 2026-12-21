// Gerado de `store/view/ConsortiaRateManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { ConsortionModelControl } from "../../consortion/ConsortionModelControl";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import { StoreIIEvent } from "../events/StoreIIEvent";
import type { ConsortionBuildingUseConditionAnalyer } from "../../consortion/analyze/ConsortionBuildingUseConditionAnalyer";
import type { ConsortiaAssetLevelOffer } from "../../consortion/data/ConsortiaAssetLevelOffer";
import type { ConsortionListAnalyzer } from "../../consortion/analyze/ConsortionListAnalyzer";
import type { ConsortiaInfo } from "../../ddt/data/ConsortiaInfo";
import type { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class ConsortiaRateManager extends EventDispatcher {
  declare _SmithLevel: number;
  declare _data: string;
  declare _rate: number;
  declare _selfRich: number;
  declare _needRich: number;

  static _instance: ConsortiaRateManager = null;
  static readonly CHANGE_CONSORTIA: string = "loadComplete_consortia";

  constructor() {
    super();
    $init(this);
    this.initEvents();
  }

  static get instance(): ConsortiaRateManager {
    if (ConsortiaRateManager._instance == null) {
      ConsortiaRateManager._instance = new ConsortiaRateManager();
    }
    return ConsortiaRateManager._instance;
  }

  initEvents(): void {
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "_propertyChange"));
  }

  __resultConsortiaEquipContro(param1: ConsortionBuildingUseConditionAnalyer): void {
    var _loc4_: ConsortiaAssetLevelOffer = null;
    var _loc2_: number = param1.useConditionList.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      _loc4_ = param1.useConditionList[_loc3_];
      if (_loc4_.Type == 2) {
        this.setStripTipDataRichs(_loc4_.Riches);
      }
      _loc3_++;
    }
  }

  __consortiaClubSearchResult(param1: ConsortionListAnalyzer): void {
    var _loc2_: ConsortiaInfo = null;
    if (param1.consortionList.length > 0) {
      _loc2_ = param1.consortionList[0];
      if (_loc2_) {
        this._SmithLevel = _loc2_.SmithLevel;
      }
      this._rate = this._SmithLevel;
      this.setStripTipData();
    }
  }

  setStripTipData(): void {
    if (PlayerManager.Instance.Self.ConsortiaID != 0) {
      if (this._SmithLevel <= 0) {
        this._loadComplete();
      }
      else {
        ConsortionModelControl.Instance.loadUseConditionList($m(this, "__resultConsortiaEquipContro"), PlayerManager.Instance.Self.ConsortiaID);
      }
    }
    else {
      this._loadComplete();
    }
  }

  setStripTipDataRichs(param1: number): void {
    param1 |= 0;
    this._selfRich = PlayerManager.Instance.Self.RichesOffer + PlayerManager.Instance.Self.RichesRob;
    if (this._selfRich < param1) {
      this._rate = 0;
    }
    this._needRich = param1;
    this._loadComplete();
  }

  __onLoadErrorII(param1: LoaderEvent): void {
    var _loc2_: string = param1.loader.loadErrorMessage;
    if (param1.loader.analyzer) {
      _loc2_ = param1.loader.loadErrorMessage + "\n" + param1.loader.analyzer.message;
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), param1.loader.loadErrorMessage, LanguageMgr.GetTranslation("tank.view.bagII.baglocked.sure"));
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponseII"));
  }

  __onAlertResponseII(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponseII"));
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  _propertyChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("SmithLevel")) {
      this._SmithLevel = PlayerManager.Instance.Self.consortiaInfo.SmithLevel;
    }
    if (param1.changedProperties.get("RichesOffer") || param1.changedProperties.get("RichesRob")) {
      this._selfRich = PlayerManager.Instance.Self.RichesOffer + PlayerManager.Instance.Self.RichesRob;
    }
    this._rate = this._SmithLevel;
    this._loadComplete();
  }

  reset(): void {
    this._SmithLevel = PlayerManager.Instance.Self.consortiaInfo.SmithLevel;
    this._selfRich = PlayerManager.Instance.Self.Riches;
    ConsortionModelControl.Instance.getConsortionList($m(this, "__consortiaClubSearchResult"), 1, 6, "", -1, -1, -1, PlayerManager.Instance.Self.ConsortiaID);
  }

  get consortiaTipData(): string {
    this._rate = PlayerManager.Instance.Self.consortiaInfo.SmithLevel;
    if (PlayerManager.Instance.Self.ConsortiaID != 0) {
      if (PlayerManager.Instance.Self.consortiaInfo.SmithLevel <= 0) {
        this._data = LanguageMgr.GetTranslation("tank.view.store.consortiaRateIII");
      }
      else if (PlayerManager.Instance.Self.UseOffer < this._needRich) {
        this._rate = 0;
        this._data = LanguageMgr.GetTranslation("tank.view.store.consortiaRateII", PlayerManager.Instance.Self.UseOffer, this._needRich);
      }
      else {
        this._data = LanguageMgr.GetTranslation("store.StoreIIComposeBG.consortiaRate_txt", PlayerManager.Instance.Self.consortiaInfo.SmithLevel * 10);
      }
    }
    else {
      this._rate = 0;
      this._data = LanguageMgr.GetTranslation("tank.view.store.consortiaRateI");
    }
    return this._data;
  }

  get smithLevel(): number {
    return PlayerManager.Instance.Self.consortiaInfo.SmithLevel;
  }

  get rate(): number {
    this._rate = PlayerManager.Instance.Self.consortiaInfo.SmithLevel;
    if (PlayerManager.Instance.Self.ConsortiaID != 0) {
      if (PlayerManager.Instance.Self.consortiaInfo.SmithLevel > 0 && PlayerManager.Instance.Self.UseOffer < this._needRich) {
        this._rate = 0;
      }
    }
    else {
      this._rate = 0;
    }
    return this._rate;
  }

  _loadComplete(): void {
    this.dispatchEvent(new Event(ConsortiaRateManager.CHANGE_CONSORTIA));
  }

  sendTransferShowLightEvent(param1: ItemTemplateInfo, param2: boolean): void {
    this.dispatchEvent(new StoreIIEvent(StoreIIEvent.TRANSFER_LIGHT, param1, param2));
  }

  dispose(): void {
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "_propertyChange"));
  }

}
$class(ConsortiaRateManager, "store.view.ConsortiaRateManager", {
  fields(this: ConsortiaRateManager) {
    this._SmithLevel = 0;
    this._data ??= null;
    this._rate ??= 0;
    this._selfRich ??= 0;
    this._needRich = 100;
  },
  describe: "a:consortiaTipData:String:readonly;a:smithLevel:int:readonly;a:rate:int:readonly",
});
