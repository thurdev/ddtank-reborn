// Gerado de `ddt/view/FaceContainer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { TextField } from "@ddt/flash/text/TextField";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { Event } from "@ddt/flash/events/Event";
import { FaceSource } from "./FaceSource";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { TimerEvent } from "@ddt/flash/events/TimerEvent";

export class FaceContainer extends Sprite {
  declare _face: MovieClip;
  declare _oldScale: number;
  declare _isActingExpression: boolean;
  declare _nickName: TextField;
  declare _expressionID: number;

  constructor(param1: boolean = false) {
    super();
    $init(this);
    this.init();
  }

  get nickName(): TextField {
    return this._nickName;
  }

  get expressionID(): number {
    return this._expressionID;
  }

  set isShowNickName(param1: boolean) {
    if (param1) {
      this._nickName.y = this._face.y - 20 - this._face.height / 2;
      this._nickName.x = -this._face.width / 2;
      this._nickName.visible = true;
    }
    else {
      this._nickName.y = 0;
      this._nickName.x = 0;
      this._nickName.visible = false;
    }
  }

  get isActingExpression(): boolean {
    return this._isActingExpression;
  }

  setNickName(param1: string): void {
    if (param1 == null) {
      return;
    }
    this._nickName.text = param1 + ":";
    this.addChild(this._nickName);
    this._nickName.visible = false;
  }

  init(): void {
    var _loc1_: TextFormat = new TextFormat();
    _loc1_.color = 0xff0000;
    this._nickName = new TextField();
    this._nickName.defaultTextFormat = _loc1_;
  }

  __timerComplete(param1: TimerEvent): void {
    this.clearFace();
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  clearFace(): void {
    if (this._face != null) {
      if (this._face.parent) {
        this._face.stop();
        this._face.parent.removeChild(this._face);
      }
      this._face.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
      this._face = null;
      this._nickName.visible = false;
    }
  }

  setFace(param1: number): void {
    param1 |= 0;
    if (this._oldScale == 0) {
      this._oldScale = int(this.scaleX);
    }
    this.clearFace();
    this._face = FaceSource.getFaceById(param1);
    this._expressionID = param1;
    if (this._face != null) {
      this._isActingExpression = true;
      if (param1 == 42) {
        this.scaleX = 1;
        this._face.scaleX = 1;
      }
      else {
        this.scaleX = this._oldScale;
      }
      this._face.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
      this.addChild(this._face);
    }
  }

  doClearFace(): void {
    this._isActingExpression = false;
    this.clearFace();
  }

  __enterFrame(param1: Event): void {
    if (this._face.currentFrame >= this._face.totalFrames) {
      this._isActingExpression = false;
      this.clearFace();
    }
  }

  dispose(): void {
    this.clearFace();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FaceContainer, "ddt.view.FaceContainer", {
  fields(this: FaceContainer) {
    this._face ??= null;
    this._oldScale ??= 0;
    this._isActingExpression ??= false;
    this._nickName ??= null;
    this._expressionID ??= 0;
  },
  describe: "a:nickName:flash.text::TextField:readonly;a:expressionID:int:readonly;a:isShowNickName:Boolean:writeonly;a:isActingExpression:Boolean:readonly",
});
