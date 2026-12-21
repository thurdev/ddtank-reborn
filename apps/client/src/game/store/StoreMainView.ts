// Gerado de `store/StoreMainView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { BagEvent } from "../ddt/events/BagEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { StoreIIEvent } from "./events/StoreIIEvent";
import { Event } from "@ddt/flash/events/Event";
import { ChoosePanelEvnet } from "./events/ChoosePanelEvnet";
import { SocketManager } from "../ddt/manager/SocketManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { StoreIIComposeBG } from "./view/Compose/StoreIIComposeBG";
import type { StoreIIStrengthBG } from "./view/strength/StoreIIStrengthBG";
import type { StoreIIFusionBG } from "./view/fusion/StoreIIFusionBG";
import type { StoreEmbedBG } from "./view/embed/StoreEmbedBG";
import type { StoreIITransferBG } from "./view/transfer/StoreIITransferBG";
import type { BaseButton } from "../com/pickgliss/ui/controls/BaseButton";
import type { ScaleFrameImage } from "../com/pickgliss/ui/image/ScaleFrameImage";
import type { MovieImage } from "../com/pickgliss/ui/image/MovieImage";
import type { IStoreViewBG } from "./IStoreViewBG";

export class StoreMainView extends Sprite {
  declare _composePanel: StoreIIComposeBG;
  declare _strengthPanel: StoreIIStrengthBG;
  declare _fusionPanel: StoreIIFusionBG;
  declare _embedPanel: StoreEmbedBG;
  declare _transferPanel: StoreIITransferBG;
  declare _currentPanelIndex: number;
  declare strength_btn: BaseButton;
  declare compose_btn: BaseButton;
  declare fusion_btn: BaseButton;
  declare embed_btn: BaseButton;
  declare transf_Btn: BaseButton;
  declare bg: ScaleFrameImage;
  declare _embedBtn_shine: MovieImage;
  declare panelIndex: number;

  static readonly STRENGTH: number = 0;
  static readonly COMPOSE: number = 1;
  static readonly FUSION: number = 2;
  static readonly LIANGHUA: number = 4;
  static readonly EMBED: number = 3;
  static readonly TRANSF: number = 5;
  static readonly EXALT: number = 6;
  static readonly WISHBEAD: number = 7;
  static readonly LatentEnergy: number = 8;
  static readonly GemStone: number = 9;
  static _instance: StoreMainView = null;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  static get instance(): StoreMainView {
    if (StoreMainView._instance == null) {
      StoreMainView._instance = new StoreMainView();
    }
    return StoreMainView._instance;
  }

  init(): void {
    this.bg = ComponentFactory.Instance.creatComponentByStylename("store.MainViewBG");
    this.addChild(this.bg);
    this.strength_btn = ComponentFactory.Instance.creatComponentByStylename("store.strength_btn");
    this.addChild(this.strength_btn);
    this.compose_btn = ComponentFactory.Instance.creatComponentByStylename("store.compose_btn");
    this.addChild(this.compose_btn);
    this.fusion_btn = ComponentFactory.Instance.creatComponentByStylename("store.fusion_btn");
    this.addChild(this.fusion_btn);
    this.embed_btn = ComponentFactory.Instance.creatComponentByStylename("store.embed_btn");
    this.addChild(this.embed_btn);
    this.transf_Btn = ComponentFactory.Instance.creatComponentByStylename("store.transf_Btn");
    this.addChild(this.transf_Btn);
    this._embedBtn_shine = ComponentFactory.Instance.creatComponentByStylename("store.embed_btnMC");
    this.addChild(this._embedBtn_shine);
    this._strengthPanel = ComponentFactory.Instance.creatCustomObject("store.StoreIIStrengthBG");
    this._composePanel = ComponentFactory.Instance.creatCustomObject("store.StoreIICompose");
    this._transferPanel = ComponentFactory.Instance.creatCustomObject("store.StoreIITransfer");
    this._fusionPanel = ComponentFactory.Instance.creatCustomObject("store.StoreIIFusionBG");
    this._embedPanel = ComponentFactory.Instance.creatCustomObject("store.StoreEmbedBG");
    this.addChild(this._strengthPanel);
    this._strengthPanel.show();
    this._currentPanelIndex = StoreMainView.STRENGTH;
    this.addChild(this._composePanel);
    this.addChild(this._transferPanel);
    this.addChild(this._fusionPanel);
    this.addChild(this._embedPanel);
    this._embedBtn_shine.mouseEnabled = false;
    this._embedBtn_shine.mouseChildren = false;
    this._embedBtn_shine.movie.gotoAndStop(1);
    this.bg.setFrame(1);
    this.sortBtn();
  }

  refreshCurrentPanel(): void {
    PlayerManager.Instance.Self.StoreBag.addEventListener(BagEvent.UPDATE, $m(this, "__updateStoreBag"));
    this._composePanel.hide();
    this._strengthPanel.hide();
    this._transferPanel.hide();
    if (this.currentPanel) {
      this.currentPanel.show();
    }
  }

  changeToConsortiaState(): void {
    this._strengthPanel.consortiaRate();
  }

  changeToBaseState(): void {
    this._strengthPanel.consortiaRate();
  }

  initEvent(): void {
    PlayerManager.Instance.Self.StoreBag.addEventListener(BagEvent.UPDATE, $m(this, "__updateStoreBag"));
    this.strength_btn.addEventListener(MouseEvent.CLICK, $m(this, "__strengthClick"));
    this.compose_btn.addEventListener(MouseEvent.CLICK, $m(this, "__composeClick"));
    this.fusion_btn.addEventListener(MouseEvent.CLICK, $m(this, "__fusionClick"));
    this.embed_btn.addEventListener(MouseEvent.CLICK, $m(this, "__embedBtnClick"));
    this.transf_Btn.addEventListener(MouseEvent.CLICK, $m(this, "__transferClick"));
    this._embedPanel.addEventListener(StoreIIEvent.EMBED_INFORCHANGE, $m(this, "embedInfoChangeHandler"));
    this._strengthPanel.addEventListener(Event.CHANGE, $m(this, "changeHandler"));
  }

  removeEvents(): void {
    PlayerManager.Instance.Self.StoreBag.removeEventListener(BagEvent.UPDATE, $m(this, "__updateStoreBag"));
    this.strength_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__strengthClick"));
    this.compose_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__composeClick"));
    this.fusion_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__fusionClick"));
    this.embed_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__embedBtnClick"));
    this.transf_Btn.addEventListener(MouseEvent.CLICK, $m(this, "__transferClick"));
    this._embedPanel.removeEventListener(StoreIIEvent.EMBED_INFORCHANGE, $m(this, "embedInfoChangeHandler"));
    this._strengthPanel.removeEventListener(Event.CHANGE, $m(this, "changeHandler"));
  }

  changeHandler(param1: Event): void {
    this._embedBtn_shine.movie.gotoAndStop(1);
  }

  __updateStoreBag(param1: BagEvent): void {
    this.currentPanel.refreshData(param1.changedSlots);
  }

  set currentPanelIndex(param1: number) {
    param1 |= 0;
    this._currentPanelIndex = param1;
    this.panelIndex = param1;
    this.dispatchEvent(new ChoosePanelEvnet(this._currentPanelIndex));
  }

  get currentPanelIndex(): number {
    return this._currentPanelIndex;
  }

  get currentPanel(): IStoreViewBG {
    switch (this.currentPanelIndex) {
      case StoreMainView.STRENGTH:
        return this._strengthPanel;
      case StoreMainView.COMPOSE:
        return this._composePanel;
      case StoreMainView.FUSION:
        return this._fusionPanel;
      case StoreMainView.EMBED:
        return this._embedPanel;
      case StoreMainView.TRANSF:
        return this._transferPanel;
      default:
        return null;
    }
  }

  __strengthClick(param1: MouseEvent): void {
    if (this.currentPanelIndex == StoreMainView.STRENGTH) {
      return;
    }
    this.currentPanelIndex = StoreMainView.STRENGTH;
    if (param1 == null) {
      this.changeToTab(this.currentPanelIndex, false);
    }
    else {
      this.changeToTab(this.currentPanelIndex);
    }
    this.sortBtn();
    this.addChild(this.strength_btn);
  }

  __composeClick(param1: MouseEvent): void {
    if (this.currentPanelIndex == StoreMainView.COMPOSE) {
      return;
    }
    this.currentPanelIndex = StoreMainView.COMPOSE;
    this.changeToTab(this.currentPanelIndex);
    this.sortBtn();
    this.addChild(this.compose_btn);
  }

  __fusionClick(param1: MouseEvent): void {
    if (this.currentPanelIndex == StoreMainView.FUSION) {
      return;
    }
    this.currentPanelIndex = StoreMainView.FUSION;
    this.changeToTab(this.currentPanelIndex);
    this.sortBtn();
    this.addChild(this.fusion_btn);
  }

  __lianhuaClick(param1: MouseEvent): void {
  }

  __embedBtnClick(param1: MouseEvent): void {
    if (this.currentPanelIndex == StoreMainView.EMBED) {
      return;
    }
    this.currentPanelIndex = StoreMainView.EMBED;
    this.changeToTab(this.currentPanelIndex);
    this.sortBtn();
    this.addChild(this.embed_btn);
    this.dispatchEvent(new StoreIIEvent(StoreIIEvent.EMBED_CLICK));
  }

  __transferClick(param1: MouseEvent): void {
    if (this.currentPanelIndex == StoreMainView.TRANSF) {
      return;
    }
    this.currentPanelIndex = StoreMainView.TRANSF;
    this.changeToTab(this.currentPanelIndex);
    this.sortBtn();
    this.addChild(this.transf_Btn);
  }

  changeToTab(param1: number, param2: boolean = true): void {
    param1 |= 0;
    SocketManager.Instance.out.sendClearStoreBag();
    SoundManager.instance.play("008");
    this._composePanel.hide();
    this._strengthPanel.hide();
    this._fusionPanel.hide();
    this._embedPanel.hide();
    this._transferPanel.hide();
    this.currentPanel.show();
    this.bg.setFrame(param1 + 1);
    this._embedBtn_shine.movie.gotoAndStop(1);
  }

  sortBtn(): void {
    this.addChild(this.fusion_btn);
    this.addChild(this.transf_Btn);
    this.addChild(this.compose_btn);
    this.addChild(this.embed_btn);
    this.addChild(this.strength_btn);
  }

  shineEmbedBtn(): void {
    this.addChild(this._embedBtn_shine);
    this._embedBtn_shine.movie.play();
  }

  embedInfoChangeHandler(param1: StoreIIEvent): void {
    this.dispatchEvent(new StoreIIEvent(StoreIIEvent.EMBED_INFORCHANGE));
  }

  deleteSomeDataTemp(): void {
    this._strengthPanel.hide();
    PlayerManager.Instance.Self.StoreBag.removeEventListener(BagEvent.UPDATE, $m(this, "__updateStoreBag"));
  }

  dispose(): void {
    this.removeEvents();
    if (this._composePanel) {
      ObjectUtils.disposeObject(this._composePanel);
    }
    this._composePanel = null;
    if (this._strengthPanel) {
      ObjectUtils.disposeObject(this._strengthPanel);
    }
    this._strengthPanel = null;
    if (this._fusionPanel) {
      ObjectUtils.disposeObject(this._fusionPanel);
    }
    this._fusionPanel = null;
    if (this._embedPanel) {
      ObjectUtils.disposeObject(this._embedPanel);
    }
    this._embedPanel = null;
    if (this._transferPanel) {
      ObjectUtils.disposeObject(this._transferPanel);
    }
    this._transferPanel = null;
    if (this.bg) {
      ObjectUtils.disposeObject(this.bg);
    }
    this.bg = null;
    if (this.strength_btn) {
      ObjectUtils.disposeObject(this.strength_btn);
    }
    this.strength_btn = null;
    if (this.transf_Btn) {
      ObjectUtils.disposeObject(this.transf_Btn);
    }
    this.transf_Btn = null;
    if (this.compose_btn) {
      ObjectUtils.disposeObject(this.compose_btn);
    }
    this.compose_btn = null;
    if (this.embed_btn) {
      ObjectUtils.disposeObject(this.embed_btn);
    }
    this.embed_btn = null;
    if (this._embedBtn_shine) {
      ObjectUtils.disposeObject(this._embedBtn_shine);
    }
    this._embedBtn_shine = null;
    if (this.fusion_btn) {
      ObjectUtils.disposeObject(this.fusion_btn);
    }
    this.fusion_btn = null;
    SocketManager.Instance.out.sendClearStoreBag();
    SocketManager.Instance.out.sendSaveDB();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StoreMainView, "store.StoreMainView", {
  implements: [Disposeable],
  fields(this: StoreMainView) {
    this._composePanel ??= null;
    this._strengthPanel ??= null;
    this._fusionPanel ??= null;
    this._embedPanel ??= null;
    this._transferPanel ??= null;
    this._currentPanelIndex ??= 0;
    this.strength_btn ??= null;
    this.compose_btn ??= null;
    this.fusion_btn ??= null;
    this.embed_btn ??= null;
    this.transf_Btn ??= null;
    this.bg ??= null;
    this._embedBtn_shine ??= null;
    this.panelIndex ??= 0;
  },
  describe: "v:panelIndex:int;a:currentPanelIndex:int:readwrite;a:currentPanel:store::IStoreViewBG:readonly",
});
