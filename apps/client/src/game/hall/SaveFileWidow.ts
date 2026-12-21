// Gerado de `hall/SaveFileWidow.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { LoaderSavingManager } from "../com/pickgliss/loader/LoaderSavingManager";
import { PathManager } from "../ddt/manager/PathManager";
import { StatisticManager } from "../ddt/manager/StatisticManager";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import type { BaseButton } from "../com/pickgliss/ui/controls/BaseButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Image } from "../com/pickgliss/ui/image/Image";

export class SaveFileWidow extends Frame {
  declare _okBtn: BaseButton;

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.hallSaveFile.noviceBG");
    var _loc2_: Image = ComponentFactory.Instance.creatComponentByStylename("hall.womenNPC");
    this._okBtn = ComponentFactory.Instance.creatComponentByStylename("saveFile.okBtn");
    this.addToContent(_loc1_);
    this.addToContent(_loc2_);
    this.addToContent(this._okBtn);
  }

  initEvents(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "_okClick"));
  }

  removeEvents(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this._okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_okClick"));
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      this.dispose();
      this.sendStatInfo("no");
    }
  }

  _okClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
    LoaderSavingManager.cacheAble = true;
    LoaderSavingManager.saveFilesToLocal();
    this.sendStatInfo("yes");
  }

  sendStatInfo(param1: string): void {
    if (PathManager.solveParterId() == null) {
      return;
    }
    StatisticManager.Instance().startAction(StatisticManager.SAVEFILE, param1);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    this.removeEvents();
    super.dispose();
    this._okBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(SaveFileWidow, "hall.SaveFileWidow", {
  fields(this: SaveFileWidow) {
    this._okBtn ??= null;
  },
});
