// Gerado de `worldboss/view/WorldBossBuffIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { WorldBossManager } from "../WorldBossManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { WorldBossBuyBuffFrame } from "./WorldBossBuyBuffFrame";

export class WorldBossBuffIcon extends Sprite {
  declare _buffBtn: BaseButton;
  declare _bufTip: ScaleBitmapImage;
  declare _bufTipTxt: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    if (WorldBossManager.Instance.bossInfo.buffArray.length > 0) {
      this._buffBtn = ComponentFactory.Instance.creat("worldbossRoom.buffBtn");
      this.addChild(this._buffBtn);
      this._bufTip = ComponentFactory.Instance.creat("worldBossRoom.buff.tipTxtBG");
      this._bufTipTxt = ComponentFactory.Instance.creat("worldBossRoom.buff.tipTxt");
      this._bufTipTxt.text = LanguageMgr.GetTranslation("wordlboss.room.tipText");
      this._bufTipTxt.visible = false;
      this._bufTip.visible = false;
      this.addChild(this._bufTip);
      this.addChild(this._bufTipTxt);
      this.addEvent();
    }
  }

  addEvent(): void {
    this._buffBtn.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__buffBtnOver"));
    this._buffBtn.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__buffBtnOut"));
    this._buffBtn.addEventListener(MouseEvent.CLICK, $m(this, "bugBuff"));
  }

  removeEvent(): void {
    this._buffBtn.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__buffBtnOver"));
    this._buffBtn.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__buffBtnOut"));
    this._buffBtn.removeEventListener(MouseEvent.CLICK, $m(this, "bugBuff"));
  }

  __buffBtnOver(param1: MouseEvent): void {
    this._bufTipTxt.visible = true;
    this._bufTip.visible = true;
  }

  __buffBtnOut(param1: MouseEvent): void {
    this._bufTipTxt.visible = false;
    this._bufTip.visible = false;
  }

  bugBuff(param1: MouseEvent = null): void {
    SoundManager.instance.play("008");
    var _loc2_: WorldBossBuyBuffFrame = ComponentFactory.Instance.creat("worldboss.buyBuff.Frame");
    LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    _loc2_.addEventListener(Event.CHANGE, $m(this, "__updateBuff"));
  }

  __updateBuff(param1: Event): void {
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  dispose(): void {
    if (this._buffBtn) {
      this.removeEvent();
    }
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._buffBtn = null;
    this._bufTip = null;
    this._bufTipTxt = null;
  }

}
$class(WorldBossBuffIcon, "worldboss.view.WorldBossBuffIcon", {
  implements: [Disposeable],
  fields(this: WorldBossBuffIcon) {
    this._buffBtn ??= null;
    this._bufTip ??= null;
    this._bufTipTxt ??= null;
  },
});
