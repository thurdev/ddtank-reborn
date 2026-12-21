// Gerado de `ddt/command/ShineObject.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class ShineObject extends Sprite {
  declare _shiner: MovieClip;
  declare _addToBottom: boolean;

  constructor(param1: MovieClip, param2: boolean = true) {
    var $pre__shiner: MovieClip = null;
    $pre__shiner = param1;
    var $pre__addToBottom: boolean = false;
    $pre__addToBottom = param2;
    super(...$pre(new.target, { "_shiner": $pre__shiner, "_addToBottom": $pre__addToBottom }, []) as []);
    $init(this);
    this.init();
    this.initEvents();
  }

  init(): void {
    this.addChild(this._shiner);
    this._shiner.stop();
  }

  initEvents(): void {
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
  }

  removeEvents(): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
  }

  __addToStage(param1: Event): void {
    if (this.parent) {
      this.scaleX = 1 / this.parent.scaleX;
      this.scaleY = 1 / this.parent.scaleY;
      this._shiner.x = (this.parent.width * this.parent.scaleX - this._shiner.width) * 0.5;
      this._shiner.y = (this.parent.height * this.parent.scaleY - this._shiner.height) * 0.5;
      if (this._addToBottom) {
        this.parent.addChildAt(this, 0);
      }
    }
  }

  shine(param1: boolean = false): void {
    if (this._shiner) {
      if (!SoundManager.instance.isPlaying("044") && param1) {
        SoundManager.instance.play("044", false, true, 100);
      }
      this._shiner.play();
    }
  }

  stopShine(): void {
    if (this._shiner) {
      SoundManager.instance.stop("044");
      this._shiner.gotoAndStop(1);
    }
  }

  dispose(): void {
    this.removeEvents();
    if (this._shiner) {
      this._shiner.stop();
      ObjectUtils.disposeObject(this._shiner);
    }
    this._shiner = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ShineObject, "ddt.command.ShineObject", {
  fields(this: ShineObject) {
    this._shiner ??= null;
    this._addToBottom ??= false;
  },
});
