// Gerado de `littleGame/view/ClickGame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, Class } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TextField } from "@ddt/flash/text/TextField";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { getDefinitionByName, getTimer } from "@ddt/flash/utils/functions";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { LittleSelf } from "../model/LittleSelf";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class ClickGame extends Sprite {
  declare _clickTextField: TextField;
  declare _startTime: number;
  declare _clickCount: number;
  declare _self: LittleSelf;
  declare _asset: MovieClip;

  constructor() {
    super();
    $init(this);
    this.configUI();
    this.addEvent();
  }

  configUI(): void {
    var text: TextField = null;
    text = null;
    var pen: Graphics = this.graphics;
    pen.beginFill(0, 0);
    pen.drawRect(0, 0, StageReferance.stageWidth, StageReferance.stageHeight);
    pen.endFill();
    text = new TextField();
    text.defaultTextFormat = new TextFormat("Arial", 20, 65280, true);
    text.autoSize = "left";
    text.text = "Click Screen!!!";
    text.mouseEnabled = false;
    text.x = StageReferance.stageWidth - text.width >> 1;
    this.addChild(text);
    this._clickTextField = new TextField();
    this._clickTextField.defaultTextFormat = new TextFormat("Arial", 20, 16711680, true);
    this._clickTextField.autoSize = "left";
    this._clickTextField.mouseEnabled = false;
    this.addChild(this._clickTextField);
    var cls: any = $as(getDefinitionByName("littlegame.object.normalBoguInhaled"), "Class");
    this._asset = $as(new cls(), MovieClip);
    this.addChild(this._asset);
  }

  addEvent(): void {
  }

  __shutdown(event: Event): void {
    this.dispatchEvent(new Event(Event.COMPLETE));
    this.dispose();
  }

  __startup(event: Event): void {
    this._startTime = getTimer();
    this.addEventListener(MouseEvent.CLICK, $m(this, "__clicked"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__clicked"));
  }

  __clicked(event: MouseEvent): void {
    var now: number = getTimer();
    ++this._clickCount;
    this._clickTextField.text = "click:" + this._clickCount;
    this._clickTextField.x = StageReferance.stageWidth - this._clickTextField.width >> 1;
    this._clickTextField.y = StageReferance.stageHeight - this._clickTextField.height >> 1;
    if (this._asset["water"].totalFrames >= this._asset["water"].currentFrame + 2) {
      this._asset["water"].gotoAndStop(this._asset["water"].currentFrame + 4);
    }
    else {
      this._asset["water"].gotoAndStop(this._asset["water"].totalFrames);
    }
    this._asset.play();
    this.__shutdown(null);
  }

  dispose(): void {
    this.removeEvent();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ClickGame, "littleGame.view.ClickGame", {
  implements: [Disposeable],
  fields(this: ClickGame) {
    this._clickTextField ??= null;
    this._startTime ??= 0;
    this._clickCount = 0;
    this._self ??= null;
    this._asset ??= null;
  },
});
