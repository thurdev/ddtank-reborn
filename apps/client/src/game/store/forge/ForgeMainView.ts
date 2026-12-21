// Gerado de `store/forge/ForgeMainView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import { ForgeRightBgView } from "./ForgeRightBgView";
import { WishBeadMainView } from "./wishBead/WishBeadMainView";
import { StoreExaltBG } from "../view/exalt/StoreExaltBG";
import { LatentEnergyMainView } from "../../latentEnergy/LatentEnergyMainView";
import { GemstoneFrame } from "../../gemstone/GemstoneFrame";
import { UIModuleSmallLoading } from "../../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../../ddt/data/UIModuleTypes";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ChoosePanelEvnet } from "../events/ChoosePanelEvnet";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { StoreMainView } from "../StoreMainView";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { GemstoneManager } from "../../gemstone/GemstoneManager";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";

export class ForgeMainView extends Sprite {
  declare _tabVbox: VBox;
  declare _tabSBG: SelectedButtonGroup;
  declare _tabSBList: SelectedButton[];
  declare bg: ScaleFrameImage;
  declare _rightBgView: ForgeRightBgView;
  declare _wishBeadView: WishBeadMainView;
  declare _exaltPanel: StoreExaltBG;
  declare _initIndex: number;
  declare _currentPanelIndex: number;
  declare _latentEnergyView: LatentEnergyMainView;
  declare _gemstoneFrame: GemstoneFrame;

  static ISFRIST: boolean = false;
  static IsExalt: boolean = false;

  constructor(param1: number = 0) {
    param1 |= 0;
    super();
    $init(this);
    this._initIndex = param1;
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.FORGE_MAIN);
  }

  onUimoduleLoadProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.FORGE_MAIN) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  loadCompleteHandler(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.FORGE_MAIN) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
      this.initView();
      this.initEvent();
      this._tabSBG.selectIndex = this._initIndex;
    }
  }

  initView(): void {
    var _loc2_: SelectedButton = null;
    this.bg = ComponentFactory.Instance.creatComponentByStylename("store.MainViewBG1");
    this.bg.x = 57;
    this.bg.y = 31;
    this.addChild(this.bg);
    this._rightBgView = new ForgeRightBgView();
    PositionUtils.setPos(this._rightBgView, "forgeMainView.rightBgViewPos");
    this.addChild(this._rightBgView);
    this._tabVbox = ComponentFactory.Instance.creatComponentByStylename("forgeMainView.tabVBox");
    this._tabSBList = [];
    this._tabSBG = new SelectedButtonGroup();
    var _loc1_: number = 0;
    while (_loc1_ < 4) {
      _loc2_ = ComponentFactory.Instance.creatComponentByStylename("forgeMainView.tabSelectedButton" + _loc1_);
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "clickHandler"), false, 0, true);
      this._tabVbox.addChild(_loc2_);
      this._tabSBG.addSelectItem(_loc2_);
      this._tabSBList.push(_loc2_);
      _loc1_++;
    }
    this.bg.setFrame(1);
    this._tabSBG.selectIndex = this._initIndex;
    this.addChild(this._tabVbox);
  }

  initEvent(): void {
    this._tabSBG.addEventListener(Event.CHANGE, $m(this, "changeHandler"), false, 0, true);
  }

  clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._tabSBList.indexOf($as(param1.currentTarget, SelectedButton)) == 3 && PlayerManager.Instance.Self.Grade < 30) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("gemstone.limitLevel.tipTxt"));
      param1.stopImmediatePropagation();
    }
  }

  set currentPanelIndex(param1: number) {
    param1 |= 0;
    this._currentPanelIndex = param1;
    this.dispatchEvent(new ChoosePanelEvnet(this._currentPanelIndex));
  }

  get currentPanelIndex(): number {
    return this._currentPanelIndex;
  }

  changeHandler(param1: Event): void {
    ForgeMainView.IsExalt = false;
    SocketManager.Instance.out.sendClearStoreBag();
    this._tabVbox.arrange();
    if (this._wishBeadView) {
      this._wishBeadView.visible = false;
    }
    if (this._exaltPanel) {
      this._exaltPanel.visible = false;
    }
    if (this._latentEnergyView) {
      this._latentEnergyView.visible = false;
    }
    if (this._gemstoneFrame) {
      this._gemstoneFrame.visible = false;
    }
    switch (this._tabSBG.selectIndex) {
      case 0:
        if (!this._wishBeadView) {
          this._wishBeadView = new WishBeadMainView();
          PositionUtils.setPos(this._wishBeadView, "forgeMainView.wishBeadViewPos");
          this.addChild(this._wishBeadView);
        }
        this._wishBeadView.visible = true;
        this._rightBgView.showStoreBagViewText("forgeMainView.wishBead.equipTipTxt", "forgeMainView.wishBead.itemTipTxt");
        this._rightBgView.visible = true;
        this.bg.setFrame(1);
        this.currentPanelIndex = StoreMainView.WISHBEAD;
        break;
      case 1:
        ForgeMainView.IsExalt = true;
        if (this._exaltPanel) {
          ObjectUtils.disposeObject(this._exaltPanel);
          this._exaltPanel = null;
        }
        if (this._exaltPanel == null) {
          this._exaltPanel = new StoreExaltBG();
          PositionUtils.setPos(this._exaltPanel, "forgeMainView.exaltPanelPos");
          this.addChild(this._exaltPanel);
        }
        this._exaltPanel.visible = true;
        this._rightBgView.visible = false;
        this.bg.setFrame(1);
        this.currentPanelIndex = StoreMainView.EXALT;
        break;
      case 2:
        if (!this._latentEnergyView) {
          this._latentEnergyView = new LatentEnergyMainView();
          PositionUtils.setPos(this._latentEnergyView, "forgeMainView.latentEnergyViewPos");
          this.addChild(this._latentEnergyView);
        }
        this._latentEnergyView.visible = true;
        this._rightBgView.showStoreBagViewText("forgeMainView.latentEnergy.equipTipTxt", "forgeMainView.latentEnergy.itemTipTxt");
        this._rightBgView.visible = true;
        this.bg.setFrame(1);
        this.currentPanelIndex = StoreMainView.LatentEnergy;
        break;
      case 3:
        this._rightBgView.visible = false;
        if (!this._gemstoneFrame) {
          this._gemstoneFrame = new GemstoneFrame();
          PositionUtils.setPos(this._gemstoneFrame, "forgeMainView.gemstoneFramePos");
          this.addChild(this._gemstoneFrame);
          GemstoneManager.Instance.initFrame(this._gemstoneFrame);
        }
        this._gemstoneFrame.visible = true;
        this._rightBgView.visible = false;
        this.bg.setFrame(2);
        //this.currentPanelIndex = StoreMainView.GemStone;
        break;
    }
  }

  set visible(param1: boolean) {
    super.visible = param1;
    if (this.visible) {
      if (this._wishBeadView) {
        this._wishBeadView.clearCellInfo();
        this._wishBeadView.refreshListData();
      }
      if (this._tabSBG) {
        this.changeHandler(null);
      }
      if (this._latentEnergyView) {
        this._latentEnergyView.clearCellInfo();
        this._latentEnergyView.refreshListData();
      }
    }
  }

  removeEvent(): void {
    if (this._tabSBG) {
      this._tabSBG.removeEventListener(Event.CHANGE, $m(this, "changeHandler"));
    }
  }

  dispose(): void {
    var _loc1_: SelectedButton = null;
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
    this.removeEvent();
    for (_loc1_ of $each(this._tabSBList)) {
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "clickHandler"));
    }
    ObjectUtils.disposeAllChildren(this);
    this._tabVbox = null;
    this._tabSBG = null;
    this._tabSBList = null;
    this._rightBgView = null;
    this._wishBeadView = null;
    this._exaltPanel = null;
    this._latentEnergyView = null;
    this._gemstoneFrame = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get exaltPanel(): StoreExaltBG {
    return this._exaltPanel;
  }

  get visible(): any { return super.visible; }
}
$class(ForgeMainView, "store.forge.ForgeMainView", {
  implements: [Disposeable],
  fields(this: ForgeMainView) {
    this._tabVbox ??= null;
    this._tabSBG ??= null;
    this._tabSBList ??= null;
    this.bg ??= null;
    this._rightBgView ??= null;
    this._wishBeadView ??= null;
    this._exaltPanel ??= null;
    this._initIndex = 0;
    this._currentPanelIndex ??= 0;
    this._latentEnergyView ??= null;
    this._gemstoneFrame ??= null;
  },
  describe: "a:currentPanelIndex:int:readwrite;a:visible:Boolean:writeonly;a:exaltPanel:store.view.exalt::StoreExaltBG:readonly",
});
