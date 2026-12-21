// Gerado de `hamster/objects/BooGoo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $cls, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class BooGoo extends Sprite {
  declare _assetBugo: MovieClip;
  declare _stateLabel: string;

  static readonly SHOW_COMPTELE: string = "showComptele";
  static readonly SHOWUP_LABEL: string = "showUp";
  static readonly WHACKDOWN_LABEL: string = "whackDown";

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._assetBugo = new ($cls("asset.hamster.BoguAsset"))();
    this._assetBugo.stop();
    this.addChild(this._assetBugo);
    this._assetBugo.addEventListener(BooGoo.SHOW_COMPTELE, $m(this, "__showComptele"));
  }

  get isShowup(): boolean {
    return BooGoo.SHOWUP_LABEL == this._assetBugo.currentLabel;
  }

  whackDown(): void {
    this._assetBugo.gotoAndPlay(BooGoo.WHACKDOWN_LABEL);
  }

  showUp(): void {
    this._assetBugo.gotoAndPlay(BooGoo.SHOWUP_LABEL);
  }

  __showComptele(evt: Event): void {
    this.dispatchEvent(new Event(BooGoo.SHOW_COMPTELE));
  }

  dispose(): void {
    this._assetBugo.removeEventListener(BooGoo.SHOW_COMPTELE, $m(this, "__showComptele"));
    if (Boolean(this._assetBugo)) {
      ObjectUtils.disposeObject(this._assetBugo);
    }
    this._assetBugo = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

}
$class(BooGoo, "hamster.objects.BooGoo", {
  implements: [Disposeable],
  fields(this: BooGoo) {
    this._assetBugo ??= null;
    this._stateLabel ??= null;
  },
  describe: "a:isShowup:Boolean:readonly",
});
