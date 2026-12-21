// Gerado de `SmallLoading.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $cls, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { SimpleButton } from "@ddt/flash/display/SimpleButton";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { TextFieldAutoSize } from "@ddt/flash/text/TextFieldAutoSize";

export class SmallLoading extends Sprite {
  declare _asset: MovieClip;
  declare _closeBtn: SimpleButton;
  declare _showLayer: Sprite;
  declare _autoRemoveChild: boolean;
  declare _progress: number;

  static _instance: SmallLoading = null;

  constructor() {
    super();
    $init(this);
    this.addChild(this._asset);
    this._closeBtn.x = 255;
    this._closeBtn.y = -145;
    this._asset.addChild(this._closeBtn);
    this._closeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onCloseClick"));
  }

  static get Instance(): SmallLoading {
    if (SmallLoading._instance == null) {
      SmallLoading._instance = new SmallLoading();
    }
    return SmallLoading._instance;
  }

  __onCloseClick(event: MouseEvent): void {
    this.dispatchEvent(new Event(Event.CLOSE));
  }

  show(blackGound: boolean = true, autoRemoveChild: boolean = true): void {
    this._autoRemoveChild = autoRemoveChild;
    this.x = 440;
    this.y = 260;
    this._showLayer.addChild(this);
    if (blackGound) {
      this.graphics.beginFill(0, 0.4);
      this.graphics.drawRect(-2000, -2000, 4000, 4000);
      this.graphics.endFill();
    }
    this._asset["txtPercent"].visible = true;
    this._asset["percentIcon"].visible = true;
    this._asset.addFrameScript(23, $m(this, "stopMovie"));
    this._asset.gotoAndStop("center");
  }

  stopMovie(): void {
    this._asset.stop();
  }

  hide(): void {
    this.graphics.clear();
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

  set progress(p: number) {
    p |= 0;
    this._progress = p;
    this._asset["txtPercent"].autoSize = TextFieldAutoSize.RIGHT;
    this._asset["txtPercent"].text = this._progress.toString();
    if (this._progress >= 100) {
      this.dispatchEvent(new Event(Event.COMPLETE));
      this._asset.gotoAndPlay("center");
      this._asset["txtPercent"].visible = false;
      this._asset["percentIcon"].visible = false;
      if (this._autoRemoveChild) {
        this.hide();
      }
    }
  }

  get progress(): number {
    return this._progress;
  }

  setup(layer: Sprite): void {
    this._showLayer = layer;
  }

}
$class(SmallLoading, "SmallLoading", {
  fields(this: SmallLoading) {
    this._asset = $as(new ($cls("asset.loading.SmallLoadingAsset2"))(), MovieClip);
    this._closeBtn ??= null;
    this._showLayer ??= null;
    this._autoRemoveChild ??= false;
    this._progress ??= 0;
    this._closeBtn = $as(new ($cls("asset.loading.CloseButton"))(), SimpleButton);
  },
  describe: "a:progress:int:readwrite",
});
