// Gerado de `ddt/view/caddyII/card/CardFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../../com/pickgliss/ui/controls/Frame";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { MessageTipManager } from "../../../manager/MessageTipManager";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { CaddyFrame } from "../CaddyFrame";
import type { CardViewII } from "./CardViewII";
import type { CaddyBagView } from "../CaddyBagView";
import type { MoveSprite } from "../MoveSprite";

export class CardFrame extends Frame {
  declare _view: CardViewII;
  declare _bag: CaddyBagView;
  declare _moveSprite: MoveSprite;

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this.escEnable = true;
    this._view = ComponentFactory.Instance.creatCustomObject("caddy.CardViewII");
    this.addToContent(this._view);
  }

  initEvents(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
  }

  removeEvents(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (!this._view.closeEnble) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.card.dontClose"));
      return;
    }
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      ObjectUtils.disposeObject(this);
    }
  }

  setCardType(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._view.setCard(param1, param2);
  }

  setCardBox(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._view.setCardBox(param1, param2);
  }

  show(): void {
    this.titleText = LanguageMgr.GetTranslation("tank.view.card.title");
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND, true);
    this.y += CaddyFrame.VerticalOffset;
  }

  dispose(): void {
    this.removeEvents();
    if (this._view) {
      ObjectUtils.disposeObject(this._view);
    }
    this._view = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CardFrame, "ddt.view.caddyII.card.CardFrame", {
  fields(this: CardFrame) {
    this._view ??= null;
    this._bag ??= null;
    this._moveSprite ??= null;
  },
});
