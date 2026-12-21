// Gerado de `store/view/fusion/PreviewFrameII.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { PreviewItem } from "./PreviewItem";
import { PreviewInfoII } from "../../data/PreviewInfoII";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { BagStore } from "../../../ddt/bagStore/BagStore";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class PreviewFrameII extends Frame {
  declare _list: VBox;
  declare _okBtn: TextButton;

  constructor() {
    super();
    this.initII();
    this.initEvents();
  }

  initII(): void {
    this.titleText = LanguageMgr.GetTranslation("store.view.fusion.PreviewFrame.preview");
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.store.PreviewFrameBG");
    this.addToContent(_loc1_);
    this._list = new VBox();
    this.addToContent(this._list);
    this._okBtn = ComponentFactory.Instance.creatComponentByStylename("store.PreviewFrameEnter");
    this._okBtn.text = LanguageMgr.GetTranslation("ok");
    this.addToContent(this._okBtn);
    this.escEnable = true;
    this.enterEnable = true;
  }

  initEvents(): void {
    this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "_okClick"));
    this.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "removeFromStageHandler"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
  }

  removeEvents(): void {
    this._okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_okClick"));
    this.removeEventListener(Event.REMOVED_FROM_STAGE, $m(this, "removeFromStageHandler"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
  }

  _okClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.hide();
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this.hide();
  }

  set items(param1: any[]) {
    var _loc3_: PreviewItem = null;
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      _loc3_ = new PreviewItem();
      _loc3_.info = $as(param1[_loc2_], PreviewInfoII);
      this._list.addChild(_loc3_);
      _loc2_++;
    }
  }

  clearList(): void {
    this._list.disposeAllChildren();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true);
  }

  hide(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  dispose(): void {
    this.removeEvents();
    this.clearList();
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this._okBtn) {
      ObjectUtils.disposeObject(this._okBtn);
    }
    this._okBtn = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  removeFromStageHandler(param1: Event): void {
    BagStore.instance.reduceTipPanelNumber();
  }

}
$class(PreviewFrameII, "store.view.fusion.PreviewFrameII", {
  fields(this: PreviewFrameII) {
    this._list ??= null;
    this._okBtn ??= null;
  },
  describe: "a:items:Array:writeonly",
});
