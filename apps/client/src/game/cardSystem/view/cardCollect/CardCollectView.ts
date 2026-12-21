// Gerado de `cardSystem/view/cardCollect/CardCollectView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { CollectBagView } from "./CollectBagView";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { CollectPreview } from "./CollectPreview";
import type { Event } from "@ddt/flash/events/Event";

export class CardCollectView extends Frame {
  declare _bigBG: Scale9CornerImage;
  declare _BG: Bitmap;
  declare _collectBag: CollectBagView;
  declare _preview: CollectPreview;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.titleText = LanguageMgr.GetTranslation("ddt.cardSystem.cardCollectView.title");
    this._bigBG = ComponentFactory.Instance.creatComponentByStylename("cardCollectView.BG");
    this._BG = ComponentFactory.Instance.creatBitmap("asset.cardCollect.BG");
    this._preview = ComponentFactory.Instance.creatCustomObject("CollectPreview");
    this._collectBag = ComponentFactory.Instance.creatCustomObject("collectBagView");
    this.addToContent(this._bigBG);
    this.addToContent(this._BG);
    this.addToContent(this._collectBag);
    this.addToContent(this._preview);
    this.__selectedHandler(null);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._collectBag.addEventListener(CollectBagView.SELECT, $m(this, "__selectedHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._collectBag.removeEventListener(CollectBagView.SELECT, $m(this, "__selectedHandler"));
  }

  __selectedHandler(param1: Event): void {
    this._preview.info = this._collectBag.currentItemSetsInfo;
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    this._BG = null;
    this._bigBG = null;
    this._collectBag = null;
    this._preview = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CardCollectView, "cardSystem.view.cardCollect.CardCollectView", {
  implements: [Disposeable],
  fields(this: CardCollectView) {
    this._bigBG ??= null;
    this._BG ??= null;
    this._collectBag ??= null;
    this._preview ??= null;
  },
});
