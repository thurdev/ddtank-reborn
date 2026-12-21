// Gerado de `store/fineStore/view/FineStoreView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { FineForgeView } from "./FineForgeView";
import { FineBringUpView } from "./pageBringUp/FineBringUpView";
import { FineGhostView } from "./FineGhostView";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { HelpBtnEnable } from "../../../ddt/utils/HelpBtnEnable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { AssetModuleLoader } from "../../../ddt/utils/AssetModuleLoader";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { FineBringUpController } from "../../FineBringUpController";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { SelectedButton } from "../../../com/pickgliss/ui/controls/SelectedButton";
import type { StoreController } from "../../StoreController";
import type { Event } from "@ddt/flash/events/Event";

export class FineStoreView extends Sprite {
  declare _tabVbox: VBox;
  declare _btnGroup: SelectedButtonGroup;
  declare _forgeBtn: SelectedButton;
  declare _forgeView: FineForgeView;
  declare _bringUpBtn: SelectedButton;
  declare _bringUpView: FineBringUpView;
  declare _ghostBtn: SelectedButton;
  declare _ghostView: FineGhostView;
  declare _content: Sprite;
  declare _index: number;
  declare _controller: StoreController;

  static readonly _forgeGroupType: any[] = ["storeFineForge", "equipGhost", "storeFineBringUp"];

  constructor(param1: StoreController, param2: number) {
    param2 |= 0;
    super();
    $init(this);
    this._index = param2;
    this._controller = param1;
    this.init();
    this.setIndex();
  }

  setIndex(): void {
    var _loc1_: any = null;
    var _loc2_: number = 0;
    var _loc3_: number = this._btnGroup.length();
    _loc2_ = this._index;
    while (_loc2_ < _loc3_) {
      _loc1_ = $as(this._btnGroup.getItemByIndex(_loc2_), ITipedDisplay);
      if (HelpBtnEnable.getInstance().isForbidden(_loc1_) == false) {
        this._btnGroup.selectIndex = 1;
        break;
      }
      _loc2_++;
    }
  }

  init(): void {
    //var _loc1_:DisplayObject = ComponentFactory.Instance.creatCustomObject("ddtstore.BagStoreFrame.ContentBg");
    //addChild(_loc1_);
    //_loc1_.height = 425;
    this._content = new Sprite();
    this.addChild(this._content);
    this._forgeBtn = ComponentFactory.Instance.creatComponentByStylename("ddtstore.fineStore.forgeBtn");
    this._ghostBtn = ComponentFactory.Instance.creatComponentByStylename("ddtstore.equipGhost.ghost");
    this._bringUpBtn = ComponentFactory.Instance.creatComponentByStylename("ddtstore.fineStore.bringUpBtn");
    this._bringUpBtn.x = this._forgeBtn.x = 999;
    this._bringUpBtn.y = this._forgeBtn.y = 999;
    HelpBtnEnable.getInstance().addMouseOverTips(this._forgeBtn, 15);
    HelpBtnEnable.getInstance().addMouseOverTips(this._ghostBtn, 15);
    HelpBtnEnable.getInstance().addMouseOverTips(this._bringUpBtn, 15);
    this._tabVbox = ComponentFactory.Instance.creatComponentByStylename("ddtstore.BagStoreFrame.TabSelectedBtnContainer");
    PositionUtils.setPos(this._tabVbox, "ddtstore.FineStore.VboxPos");
    this.addChild(this._tabVbox);
    this._tabVbox.addChild(this._forgeBtn);
    this._tabVbox.addChild(this._ghostBtn);
    this._tabVbox.addChild(this._bringUpBtn);
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addEventListener("change", $m(this, "__changeHandler"), false, 0, true);
    this._btnGroup.addSelectItem(this._forgeBtn);
    this._btnGroup.addSelectItem(this._ghostBtn);
    this._btnGroup.addSelectItem(this._bringUpBtn);
    AssetModuleLoader.addModelLoader("storeFineForge", 6);
    AssetModuleLoader.startCodeLoader($m(this, "showView2"));
  }

  showView2(): void {
    if (!this._forgeView) {
      this._forgeView = new FineForgeView();
      PositionUtils.setPos(this._forgeView, "ddtstore.FineStore.ItemViewPos");
      this._content.addChild(this._forgeView);
    }
    this._forgeView.visible = true;
  }

  __changeHandler(param1: Event): void {
    SoundManager.instance.playButtonSound();
    var _loc2_: string = FineStoreView._forgeGroupType[this._btnGroup.selectIndex];
    this._tabVbox.arrange();
    if (this._btnGroup.selectIndex == 4) {
      AssetModuleLoader.addModelLoader(_loc2_, 5);
      AssetModuleLoader.addModelLoader("uigeneral", 7);
    }
    else {
      AssetModuleLoader.addModelLoader(_loc2_, 6);
    }
    AssetModuleLoader.startCodeLoader($m(this, "showView"));
  }

  showView(): void {
    if (this._forgeView) {
      this._forgeView.visible = false;
    }
    if (this._ghostView) {
      this._ghostView.visible = false;
    }
    if (this._bringUpView) {
      ObjectUtils.disposeObject(this._bringUpView);
      this._bringUpView = null;
      FineBringUpController.getInstance().dispose();
      SocketManager.Instance.out.sendClearStoreBag();
    }
    switch (int(this._btnGroup.selectIndex)) {
      case 0:
        if (!this._forgeView) {
          this._forgeView = new FineForgeView();
          PositionUtils.setPos(this._forgeView, "ddtstore.FineStore.ItemViewPos");
          this._content.addChild(this._forgeView);
        }
        this._forgeView.visible = true;
        break;
      case 1:
        SocketManager.Instance.out.sendClearStoreBag();
        if (!this._ghostView) {
          this._ghostView = new FineGhostView(this._controller);
          PositionUtils.setPos(this._ghostView, "ddtstore.FineStore.ghostViewPos");
          this._content.addChild(this._ghostView);
        }
        this._ghostView.show();
        break;
      case 2:
        if (!this._bringUpView) {
          this._bringUpView = new FineBringUpView();
          PositionUtils.setPos(this._bringUpView, "ddtstore.FineStore.ItemViewPos");
          this._content.addChild(this._bringUpView);
          FineBringUpController.getInstance().setup();
        }
        FineBringUpController.getInstance().usingLock = false;
        SocketManager.Instance.out.sendClearStoreBag();
        this._bringUpView.refreshBagList();
        this._bringUpView.visible = true;
    }
  }

  dispose(): void {
    FineBringUpController.getInstance().dispose();
    this._controller = null;
    this._bringUpBtn && HelpBtnEnable.getInstance().removeMouseOverTips(this._bringUpBtn);
    this._forgeBtn && HelpBtnEnable.getInstance().removeMouseOverTips(this._forgeBtn);
    this._ghostBtn && HelpBtnEnable.getInstance().removeMouseOverTips(this._ghostBtn);
    if (this._btnGroup) {
      this._btnGroup.removeEventListener("change", $m(this, "__changeHandler"));
      this._btnGroup.dispose();
      this._btnGroup = null;
    }
    ObjectUtils.disposeAllChildren(this._content);
    ObjectUtils.disposeAllChildren(this);
    this._tabVbox = null;
  }

}
$class(FineStoreView, "store.fineStore.view.FineStoreView", {
  implements: [Disposeable],
  fields(this: FineStoreView) {
    this._tabVbox ??= null;
    this._btnGroup ??= null;
    this._forgeBtn ??= null;
    this._forgeView ??= null;
    this._bringUpBtn ??= null;
    this._bringUpView ??= null;
    this._ghostBtn ??= null;
    this._ghostView ??= null;
    this._content ??= null;
    this._index ??= 0;
    this._controller ??= null;
  },
});
