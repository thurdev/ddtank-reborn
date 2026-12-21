// Gerado de `ddt/command/SoundEffect.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SoundChannel } from "@ddt/flash/media/SoundChannel";
import { SoundEffectManager } from "../manager/SoundEffectManager";
import { SharedManager } from "../manager/SharedManager";
import { SoundTransform } from "@ddt/flash/media/SoundTransform";
import { Event } from "@ddt/flash/events/Event";
import { getTimer } from "@ddt/flash/utils/functions";
import type { Sound } from "@ddt/flash/media/Sound";

export class SoundEffect extends EventDispatcher {
  declare _id: string;
  declare _delay: number;
  declare _sound: Sound;
  declare _channel: SoundChannel;

  constructor(param1: string) {
    super();
    $init(this);
    this._id = param1;
    this.init();
  }

  init(): void {
    var _loc1_: any = SoundEffectManager.Instance.definition(this._id);
    this._sound = new _loc1_();
    this._channel = new SoundChannel();
    this._channel.soundTransform = new SoundTransform(SharedManager.Instance.soundVolumn);
    this._channel.addEventListener(Event.SOUND_COMPLETE, $m(this, "__onSoundComplete"));
  }

  play(): void {
    this._delay = getTimer();
    this._channel = this._sound.play();
  }

  get id(): string {
    return this._id;
  }

  get delay(): number {
    return this._delay;
  }

  __onSoundComplete(param1: Event): void {
    this.dispatchEvent(new Event(Event.SOUND_COMPLETE));
  }

  dispose(): void {
    this._id = null;
    if (this._sound) {
      this._sound.close();
    }
    this._sound = null;
    if (this._channel) {
      this._channel.stop();
    }
    this._channel = null;
  }

}
$class(SoundEffect, "ddt.command.SoundEffect", {
  implements: [Disposeable],
  fields(this: SoundEffect) {
    this._id ??= null;
    this._delay ??= 0;
    this._sound ??= null;
    this._channel ??= null;
  },
  describe: "a:id:String:readonly;a:delay:int:readonly",
});
