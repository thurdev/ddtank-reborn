// Gerado de `ddt/manager/SoundEffectManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Loader } from "@ddt/flash/display/Loader";
import { ApplicationDomain } from "@ddt/flash/system/ApplicationDomain";
import { LoaderContext } from "@ddt/flash/system/LoaderContext";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ProgressEvent } from "@ddt/flash/events/ProgressEvent";
import { Event } from "@ddt/flash/events/Event";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { SoundEffect } from "../command/SoundEffect";
import { getTimer } from "@ddt/flash/utils/functions";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { SoundEffectEvent } from "../events/SoundEffectEvent";

export class SoundEffectManager extends EventDispatcher {
  declare _loader: Loader;
  declare _soundDomain: ApplicationDomain;
  declare _context: LoaderContext;
  declare _lib: Dictionary;
  declare _delay: Dictionary;
  declare _maxCounts: Dictionary;
  declare _progress: Dictionary;
  declare _movieClips: Dictionary;
  declare _currentLib: string;

  static _instance: SoundEffectManager = null;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static get Instance(): SoundEffectManager {
    if (SoundEffectManager._instance == null) {
      SoundEffectManager._instance = new SoundEffectManager();
    }
    return SoundEffectManager._instance;
  }

  setup(): void {
    this._loader = new Loader();
    this._soundDomain = new ApplicationDomain();
    this._context = new LoaderContext(false, this._soundDomain);
    this._lib = new Dictionary();
    this._delay = new Dictionary();
    this._maxCounts = new Dictionary();
    this._progress = new Dictionary();
    this._movieClips = new Dictionary(true);
    this._loader.contentLoaderInfo.addEventListener(ProgressEvent.PROGRESS, $m(this, "__onProgress"));
    this._loader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__onLoadComplete"));
  }

  loadSound(param1: string): void {
    this._currentLib = param1;
    if (this._progress.get(this._currentLib) == 1) {
      return;
    }
    this._progress.set(this._currentLib, 0);
    this._loader.load(new URLRequest(this._currentLib), this._context);
  }

  definition(param1: string): any {
    return this._soundDomain.getDefinition(param1);
  }

  get progress(): number {
    return int(this._progress.get(this._currentLib));
  }

  controlMovie(param1: MovieClip): void {
    param1.addEventListener("play", $m(this, "__onPlay"));
    this._movieClips.set(param1, param1);
  }

  releaseMovie(param1: MovieClip): void {
    param1.removeEventListener("play", $m(this, "__onPlay"));
    this._movieClips.delete(param1);
    this._movieClips.set(param1, null);
  }

  play(param1: string): void {
    var _loc2_: number = 0;
    var _loc3_: SoundEffect = null;
    if (this._lib.get(this._currentLib) == null) {
      this.loadSound(this._currentLib);
    }
    else {
      _loc2_ = getTimer();
      if (this.checkPlay(param1)) {
        _loc3_ = new SoundEffect(param1);
        _loc3_.addEventListener(Event.SOUND_COMPLETE, $m(this, "__onSoundComplete"));
        _loc3_.play();
      }
    }
  }

  checkPlay(param1: string): boolean {
    var _loc2_: number = 0;
    if (this._delay.get(param1)) {
      if (this._delay.get(param1).length > 0) {
        _loc2_ = getTimer();
        if (_loc2_ - this._delay.get(param1)[0] > 200) {
          if (this._delay.get(param1).length >= this._maxCounts.get(param1)) {
            this._delay.get(param1).shift();
          }
          this._delay.get(param1).push(_loc2_);
          return true;
        }
        return false;
      }
      return true;
    }
    this._delay.set(param1, [getTimer()]);
    return true;
  }

  __onPlay(param1: SoundEffectEvent): void {
    this._maxCounts.set(param1.soundInfo.soundId, param1.soundInfo.maxCount);
    this.play(param1.soundInfo.soundId);
  }

  __onProgress(param1: ProgressEvent): void {
    this._progress.set(this._currentLib, Math.floor(param1.bytesLoaded / param1.bytesTotal));
  }

  __onLoadComplete(param1: Event): void {
    this._lib.set(this._currentLib, true);
    this._progress.set(this._currentLib, 1);
  }

  __onSoundComplete(param1: Event): void {
    var _loc2_: SoundEffect = $as(param1.currentTarget, SoundEffect);
    this._delay.get(_loc2_.id).shift();
    _loc2_.dispose();
    _loc2_ = null;
  }

}
$class(SoundEffectManager, "ddt.manager.SoundEffectManager", {
  fields(this: SoundEffectManager) {
    this._loader ??= null;
    this._soundDomain ??= null;
    this._context ??= null;
    this._lib ??= null;
    this._delay ??= null;
    this._maxCounts ??= null;
    this._progress ??= null;
    this._movieClips ??= null;
    this._currentLib ??= null;
  },
  describe: "a:progress:int:readonly",
});
