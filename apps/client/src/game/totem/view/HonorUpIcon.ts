// Gerado de `totem/view/HonorUpIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { HonorUpManager } from "../HonorUpManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Event } from "@ddt/flash/events/Event";
import type { HonorUpFrame } from "./HonorUpFrame";

export class HonorUpIcon extends Sprite {
  declare _iconBtn: SimpleBitmapButton;
  declare _countTxt: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.mouseEnabled = false;
    this._iconBtn = ComponentFactory.Instance.creatComponentByStylename("totem.honorUpIcon.btn");
    this._iconBtn.addEventListener(MouseEvent.CLICK, $m(this, "openHonorUpFrame"), false, 0, true);
    this._iconBtn.enable = false;
    this._countTxt = ComponentFactory.Instance.creatComponentByStylename("totem.honorUpIcon.countTxt");
    this.addChild(this._iconBtn);
    this.addChild(this._countTxt);
    HonorUpManager.instance.addEventListener(HonorUpManager.UP_COUNT_UPDATE, $m(this, "refreshShow"), false, 0, true);
    if (HonorUpManager.instance.upCount >= 0) {
      this.refreshShow(null);
    }
    else {
      SocketManager.Instance.out.sendHonorUp(1, false);
    }
  }

  refreshShow(param1: Event): void {
    this._iconBtn.enable = true;
    SocketManager.Instance.out.sendErrorMsg("dataList: " + HonorUpManager.instance.dataList.length);
    SocketManager.Instance.out.sendErrorMsg("upCount: " + HonorUpManager.instance.upCount);
    SocketManager.Instance.out.sendErrorMsg("_countTxt 1: " + this._countTxt.text);
    this._countTxt.text = (HonorUpManager.instance.dataList.length - HonorUpManager.instance.upCount).toString();
    SocketManager.Instance.out.sendErrorMsg("_countTxt 2: " + this._countTxt.text);
  }

  openHonorUpFrame(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (HonorUpManager.instance.upCount >= HonorUpManager.instance.dataList.length) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.totem.honorUp.cannot"));
      return;
    }
    var _loc2_: HonorUpFrame = ComponentFactory.Instance.creatComponentByStylename("totem.honorUpFrame");
    LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    this._iconBtn.removeEventListener(MouseEvent.CLICK, $m(this, "openHonorUpFrame"));
    HonorUpManager.instance.removeEventListener(HonorUpManager.UP_COUNT_UPDATE, $m(this, "refreshShow"));
    ObjectUtils.disposeAllChildren(this);
    this._iconBtn = null;
    this._countTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(HonorUpIcon, "totem.view.HonorUpIcon", {
  implements: [Disposeable],
  fields(this: HonorUpIcon) {
    this._iconBtn ??= null;
    this._countTxt ??= null;
  },
});
