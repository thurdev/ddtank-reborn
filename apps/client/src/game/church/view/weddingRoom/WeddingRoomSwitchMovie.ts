// Gerado de `church/view/weddingRoom/WeddingRoomSwitchMovie.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Event } from "@ddt/flash/events/Event";

export class WeddingRoomSwitchMovie extends Sprite {
  declare SHOW: string;
  declare HIDE: string;
  declare _currentStatus: string;
  declare _sprite: Sprite;
  declare _autoClear: boolean;
  declare _speed: number;

  static readonly SWITCH_COMPLETE: string = "switch complete";

  constructor(param1: boolean, param2: number = 0.02) {
    param2 = +param2;
    super();
    $init(this);
    this._autoClear = param1;
    this._speed = param2;
    this.init();
  }

  init(): void {
    this._sprite = new Sprite();
    this._sprite.graphics.beginFill(0);
    this._sprite.graphics.drawRect(-1000, -1000, 3000, 2600);
    this._sprite.graphics.endFill();
    this._sprite.alpha = 0;
    this.addChild(this._sprite);
    this._currentStatus = this.SHOW;
  }

  playMovie(): void {
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
  }

  __enterFrame(param1: Event): void {
    if (this._currentStatus == this.SHOW) {
      this._sprite.alpha += this._speed;
      if (this._sprite.alpha >= 1) {
        this._currentStatus = this.HIDE;
        this.dispatchEvent(new Event(WeddingRoomSwitchMovie.SWITCH_COMPLETE));
      }
    }
    else if (this._currentStatus == this.HIDE) {
      this._sprite.alpha -= this._speed;
      if (this._sprite.alpha <= 0) {
        this._currentStatus = this.SHOW;
        this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
        if (this._autoClear) {
          this.dispose();
        }
      }
    }
  }

  dispose(): void {
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    if (this._sprite && this._sprite.parent) {
      this._sprite.parent.removeChild(this._sprite);
    }
    this._sprite = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WeddingRoomSwitchMovie, "church.view.weddingRoom.WeddingRoomSwitchMovie", {
  fields(this: WeddingRoomSwitchMovie) {
    this.SHOW = "mask show";
    this.HIDE = "mask hide";
    this._currentStatus ??= null;
    this._sprite ??= null;
    this._autoClear ??= false;
    this._speed ??= NaN;
  },
});
