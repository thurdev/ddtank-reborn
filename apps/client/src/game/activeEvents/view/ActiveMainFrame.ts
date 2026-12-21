// Gerado de `activeEvents/view/ActiveMainFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import { ActiveMainItem } from "./ActiveMainItem";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ActiveEventsInfo } from "../data/ActiveEventsInfo";
import { ActiveConductEvent } from "../ActiveConductEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { ActiveController } from "../ActiveController";

export class ActiveMainFrame extends Frame {
  declare _panel: ScrollPanel;
  declare _list: VBox;
  declare _activeLeftLine: Bitmap;
  declare _bg: Bitmap;
  declare _closeBtn: TextButton;
  declare _control: ActiveController;
  declare _isSelect: boolean;
  declare _selectBg: Bitmap;
  declare _currentItem: ActiveMainItem;
  declare _activitiesLine: Bitmap;
  declare _items: any[];

  constructor() {
    super();
    this._init();
  }

  set control(param1: ActiveController) {
    this._control = param1;
  }

  dispose(): void {
    super.dispose();
    this.remvoeEvent();
    ObjectUtils.disposeObject(this._panel);
    this._panel = null;
    ObjectUtils.disposeObject(this._list);
    this._list = null;
    ObjectUtils.disposeObject(this._activeLeftLine);
    this._activeLeftLine = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._closeBtn);
    this._closeBtn = null;
    ObjectUtils.disposeObject(this._selectBg);
    this._selectBg = null;
    ObjectUtils.disposeObject(this._currentItem);
    this._currentItem = null;
    ObjectUtils.disposeObject(this._activitiesLine);
    this._activitiesLine = null;
    this._control.activeMainFrame = null;
    this._control = null;
    this._items = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  show(): void {
    this.upData();
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.ALPHA_BLOCKGOUND, true);
  }

  _init(): void {
    this._items = [];
    this.titleText = LanguageMgr.GetTranslation("tank.view.movement.MovementLeftView.action");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.activeEvents.mainBg");
    this.addToContent(this._bg);
    this._list = new VBox();
    this._list.spacing = 3;
    this._panel = ComponentFactory.Instance.creatComponentByStylename("activeEvents.leftSrollPanel");
    this._panel.setView(this._list);
    this._closeBtn = ComponentFactory.Instance.creatComponentByStylename("activeEvents.activeCloseBtn");
    this._closeBtn.text = LanguageMgr.GetTranslation("close");
    this.addToContent(this._closeBtn);
    this.addToContent(this._panel);
    this.addEvent();
  }

  upData(): void {
    var _loc3_: ActiveEventsInfo = null;
    var _loc4_: ActiveMainItem = null;
    this._list.disposeAllChildren();
    var _loc1_: any[] = this._control.actives;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_.length) {
      _loc3_ = $as(_loc1_[_loc2_], ActiveEventsInfo);
      if (_loc3_.Type < 10) {
        _loc4_ = new ActiveMainItem();
        _loc4_.info = _loc3_;
        _loc4_.addEventListener(ActiveConductEvent.ONLINK, $m(this, "_onClickItemHandler"));
        this._list.addChild(_loc4_);
        this._activitiesLine = ComponentFactory.Instance.creatBitmap("asset.activeEvents.leftLine");
        this._list.addChild(this._activitiesLine);
      }
      _loc2_++;
    }
    this._panel.invalidateViewport();
  }

  _onClickItemHandler(param1: ActiveConductEvent): void {
    var _loc2_: ActiveMainItem = $as(param1.currentTarget, ActiveMainItem);
    this.displayerActiveContext(_loc2_);
  }

  displayerActiveContext(param1: ActiveMainItem): void {
    if (!param1) {
      return;
    }
    if (this._currentItem) {
      this._currentItem.selectState = false;
    }
    this._currentItem = param1;
    this._currentItem.selectState = true;
    if (param1.info) {
      this._control.openSubFrame(param1.info);
    }
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_frameEventHandler"));
    this._closeBtn.addEventListener(MouseEvent.CLICK, $m(this, "_closeBtnClick"));
  }

  remvoeEvent(): void {
    var _loc1_: ActiveMainItem = null;
    for (_loc1_ of $each(this._items)) {
      _loc1_.removeEventListener(ActiveConductEvent.ONLINK, $m(this, "_onClickItemHandler"));
    }
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_frameEventHandler"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "_closeBtnClick"));
  }

  _closeBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._control.closeAllFrame();
  }

  _frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        this._control.closeAllFrame();
    }
  }

}
$class(ActiveMainFrame, "activeEvents.view.ActiveMainFrame", {
  fields(this: ActiveMainFrame) {
    this._panel ??= null;
    this._list ??= null;
    this._activeLeftLine ??= null;
    this._bg ??= null;
    this._closeBtn ??= null;
    this._control ??= null;
    this._isSelect = false;
    this._selectBg ??= null;
    this._currentItem ??= null;
    this._activitiesLine ??= null;
    this._items ??= null;
  },
  describe: "a:control:activeEvents::ActiveController:writeonly",
});
