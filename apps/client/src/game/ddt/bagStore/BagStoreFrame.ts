// Gerado de `ddt/bagStore/BagStoreFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { FineStoreView } from "../../store/fineStore/view/FineStoreView";
import { LanguageMgr } from "../manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SocketManager } from "../manager/SocketManager";
import { BaseStoreView } from "../../store/states/BaseStoreView";
import { PlayerManager } from "../manager/PlayerManager";
import { MessageTipManager } from "../manager/MessageTipManager";
import { PositionUtils } from "../utils/PositionUtils";
import { SoundManager } from "../manager/SoundManager";
import { BagStore } from "./BagStore";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { StoreState } from "../data/store/StoreState";
import { ForgeMainView } from "../../store/forge/ForgeMainView";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { StoreController } from "../../store/StoreController";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";

export class BagStoreFrame extends Frame {
  declare _view: Sprite;
  declare _controller: StoreController;
  declare _storeBtn: SelectedButton;
  declare _forgeBtn: SelectedButton;
  declare _fineStoreBtn: SelectedButton;
  declare _btnGroup: SelectedButtonGroup;
  declare _fineStoreView: FineStoreView;
  declare _index: number;

  constructor() {
    super();
    this.titleText = LanguageMgr.GetTranslation("tank.view.store.title");
    this.escEnable = true;
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._storeBtn = ComponentFactory.Instance.creatComponentByStylename("newStore.tabStoreBtn");
    this._forgeBtn = ComponentFactory.Instance.creatComponentByStylename("newStore.tabForgeBtn");
    this._fineStoreBtn = ComponentFactory.Instance.creatComponentByStylename("newStore.tabFineStoreBtn");
    this.addToContent(this._storeBtn);
    this.addToContent(this._forgeBtn);
    this.addToContent(this._fineStoreBtn);
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._storeBtn);
    this._btnGroup.addSelectItem(this._forgeBtn);
    this._btnGroup.addSelectItem(this._fineStoreBtn);
    this._btnGroup.selectIndex = 0;
  }

  initEvent(): void {
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__changeHandler"), false, 0, true);
    this._storeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"), false, 0, true);
    this._forgeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"), false, 0, true);
    this._fineStoreBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"), false, 0, true);
  }

  __changeHandler(param1: Event): void {
    SocketManager.Instance.out.sendClearStoreBag();
    if (this._fineStoreView) {
      this._fineStoreView.visible = false;
    }
    switch (this._btnGroup.selectIndex) {
      case 0:
        this._view.visible = true;
        ($as(this._view, BaseStoreView)).showForeView(0);
        break;
      case 1:
        if (PlayerManager.Instance.Self.Grade < 20) {
          SocketManager.Instance.out.sendErrorMsg("this._index 1: " + this._index);
          this._btnGroup.selectIndex = this._index;
          //0;
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ShowForeView.NoLevelTip"));
          return;
        }
        this._view.visible = true;
        ($as(this._view, BaseStoreView)).showForeView(1);
        break;
      case 2:
        if (!this._fineStoreView) {
          this._fineStoreView = new FineStoreView(this._controller, this._controller.selectedIndex.get("fine_store"));
          PositionUtils.setPos(this._fineStoreView, "ddtstore.BagStoreViewPos");
          this._fineStoreView.x = this._view.x - 5;
          this._fineStoreView.y = this._view.y - 10;
          this.addToContent(this._fineStoreView);
        }
        this._fineStoreView.visible = true;
        this._view.visible = false;
        break;
    }
  }

  __soundPlay(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  set controller(param1: StoreController) {
    this._controller = param1;
  }

  show(param1: string, param2: number): void {
    param2 |= 0;
    BagStore.instance.isInBagStoreFrame = true;
    this._index = param2;
    this._view = this._controller.getView(this.getStoreType(param1));
    this.addToContent(this._view);
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.BLCAK_BLOCKGOUND);
    if (param1 != StoreState.CONSORTIASTORE) {
      this._controller.startupEvent();
    }
  }

  getStoreType(param1: string): string {
    if (param1 == BagStore.BAG_STORE) {
      if (PlayerManager.Instance.Self.ConsortiaID != 0) {
        param1 = BagStore.CONSORTIA;
      }
      else {
        param1 = BagStore.GENERAL;
      }
    }
    return param1;
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      BagStore.instance._isStoreOpen = false;
      this.dispose();
    }
  }

  dispose(): void {
    super.dispose();
    ForgeMainView.IsExalt = false;
    ObjectUtils.disposeObject(this._fineStoreView);
    this._fineStoreView = null;
    this._controller.shutdownEvent();
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this._view = null;
    this._controller = null;
    BagStore.instance.storeOpenAble = false;
    BagStore.instance.closed();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BagStoreFrame, "ddt.bagStore.BagStoreFrame", {
  fields(this: BagStoreFrame) {
    this._view ??= null;
    this._controller ??= null;
    this._storeBtn ??= null;
    this._forgeBtn ??= null;
    this._fineStoreBtn ??= null;
    this._btnGroup ??= null;
    this._fineStoreView ??= null;
    this._index ??= 0;
  },
  describe: "a:controller:store::StoreController:writeonly",
});
