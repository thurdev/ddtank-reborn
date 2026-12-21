// Gerado de `equipretrieve/RetrieveFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { RetrieveBagView } from "./view/RetrieveBagView";
import { SoundManager } from "../ddt/manager/SoundManager";
import { RetrieveController } from "./RetrieveController";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { RetrieveBgView } from "./view/RetrieveBgView";
import type { RetrieveBagFrame } from "./view/RetrieveBagFrame";
import type { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import type { Scale9CornerImage } from "../com/pickgliss/ui/image/Scale9CornerImage";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { RetrieveBagcell } from "./view/RetrieveBagcell";

export class RetrieveFrame extends Frame {
  declare _retrieveBgView: RetrieveBgView;
  declare _retrieveBagView: RetrieveBagFrame;
  declare _alertInfo: AlertInfo;
  declare _BG: Scale9CornerImage;

  constructor() {
    super();
    this.start();
  }

  start(): void {
    this.escEnable = true;
    this._BG = ComponentFactory.Instance.creatComponentByStylename("trieveFrame.bg");
    this.addToContent(this._BG);
    this._retrieveBgView = ComponentFactory.Instance.creatCustomObject("retrieve.retrieveBgView");
    this._retrieveBagView = ComponentFactory.Instance.creatCustomObject("retrieve.retrieveBagView");
    this.addToContent(this._retrieveBagView);
    this.addToContent(this._retrieveBgView);
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  updateBag(param1: Dictionary): void {
    this._retrieveBgView.refreshData(param1);
  }

  cellDoubleClick(param1: RetrieveBagcell): void {
    this._retrieveBgView.cellDoubleClick(param1);
  }

  set bagType(param1: number) {
    param1 |= 0;
    (this._retrieveBagView.bagView as RetrieveBagView).resultPoint(param1, this._retrieveBagView.x - this._retrieveBgView.x, this._retrieveBagView.y - this._retrieveBgView.y);
  }

  set shine(param1: boolean) {
    if (param1 == true) {
      this._retrieveBgView.startShine();
    }
    else {
      this._retrieveBgView.stopShine();
    }
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (!RetrieveController.Instance.viewMouseEvtBoolean) {
      return;
    }
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK || RetrieveController.Instance.viewMouseEvtBoolean) {
      RetrieveController.Instance.close();
    }
  }

  dispose(): void {
    if (this._retrieveBagView) {
      this._retrieveBagView.bagView.setBagType(0);
    }
    this.disposeChildren = true;
    if (this._retrieveBgView) {
      ObjectUtils.disposeObject(this._retrieveBgView);
    }
    this._retrieveBgView = null;
    if (this._retrieveBagView) {
      ObjectUtils.disposeObject(this._retrieveBagView);
    }
    this._retrieveBagView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

}
$class(RetrieveFrame, "equipretrieve.RetrieveFrame", {
  fields(this: RetrieveFrame) {
    this._retrieveBgView ??= null;
    this._retrieveBagView ??= null;
    this._alertInfo ??= null;
    this._BG ??= null;
  },
  describe: "a:bagType:int:writeonly;a:shine:Boolean:writeonly",
});
