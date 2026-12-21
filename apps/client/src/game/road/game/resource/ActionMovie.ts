// Gerado de `road/game/resource/ActionMovie.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $m, int } from "@ddt/flash/as3";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { SoundTransform } from "@ddt/flash/media/SoundTransform";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { getDefinitionByName } from "@ddt/flash/utils/functions";
import { ActionMovieEvent } from "./ActionMovieEvent";
import { Event } from "@ddt/flash/events/Event";
import { Point } from "@ddt/flash/geom/Point";
import type { FrameLabel } from "@ddt/flash/display/FrameLabel";

export class ActionMovie extends MovieClip {
  declare _labelLastFrames: any[];
  declare _soundControl: SoundTransform;
  declare _labelLastFrame: Dictionary;
  declare _currentAction: string;
  declare lastAction: string;
  declare _callBacks: Dictionary;
  declare _argsDic: Dictionary;
  declare _actionEnded: boolean;
  declare _actionRelative: any;
  declare labelMapping: Dictionary;
  declare _soundEffectInstance: any;
  declare _isMute: boolean;

  static LEFT: string = "left";
  static RIGHT: string = "right";
  static DEFAULT_ACTION: string = "stand";
  static STAND_ACTION: string = "stand";

  constructor() {
    var _local_1: any = undefined;
    super();
    $init(this);
    try {
      _local_1 = getDefinitionByName("ddt.manager.SoundEffectManager");
      if (_local_1) {
        this._soundEffectInstance = _local_1.Instance;
      }
    } catch (e: any) {
    }
    this._callBacks = new Dictionary();
    this.mouseEnabled = false;
    this.mouseChildren = false;
    this.scrollRect = null;
    this._soundControl = new SoundTransform();
    this.soundTransform = this._soundControl;
    this.initMovie();
    this.addEvent();
  }

  initMovie(): void {
    var _local_2: number = 0;
    var _local_1: any[] = this.currentLabels;
    while (_local_2 < _local_1.length) {
      if (_local_2 != 0) {
        this._labelLastFrame.set(_local_1[_local_2 - 1].name, int(_local_1[_local_2].frame - 1));
      }
      _local_2++;
    }
    this._labelLastFrame.set(_local_1[_local_1.length - 1].name, int(this.totalFrames));
  }

  addEvent(): void {
    this.addEventListener(ActionMovieEvent.ACTION_END, $m(this, "__onActionEnd"));
  }

  doAction(_arg_1: string, _arg_2: Function = null, _arg_3: any[] = null): void {
    var _local_4: string = null;
    if (this.labelMapping.get(_arg_1)) {
      _local_4 = this.labelMapping.get(_arg_1);
    }
    else {
      _local_4 = _arg_1;
    }
    if (!this.hasThisAction(_local_4)) {
      if (_arg_2 != null) {
        this.callFun(_arg_2, _arg_3);
      }
      return;
    }
    if (!this._actionEnded) {
      if (this._callBacks && this._callBacks.get(this.currentAction) != null) {
        this.callCallBack(this.currentAction);
      }
      this._actionEnded = true;
      this.dispatchEvent(new ActionMovieEvent(ActionMovieEvent.ACTION_END));
    }
    this._actionEnded = false;
    if (_arg_2 != null && this._callBacks != null && this._callBacks.get(_local_4) != _arg_2) {
      this._callBacks.set(_local_4, _arg_2);
      this._argsDic.set(_local_4, _arg_3);
    }
    this.lastAction = this.currentAction;
    this._currentAction = _local_4;
    if (this._soundControl) {
      this._soundControl.volume = !!this._isMute ? Number(0) : Number(1);
    }
    if (this.soundTransform && this._soundControl) {
      this.soundTransform = this._soundControl;
    }
    this.addEventListener(Event.ENTER_FRAME, $m(this, "loop"));
    this.MCGotoAndPlay(this.currentAction);
    this.dispatchEvent(new ActionMovieEvent(ActionMovieEvent.ACTION_START));
  }

  hasThisAction(_arg_1: string): boolean {
    var _local_3: FrameLabel = null;
    var _local_2: boolean = false;
    for (_local_3 of $each(this.currentLabels)) {
      if (_local_3.name == _arg_1) {
        _local_2 = true;
        break;
      }
    }
    return _local_2;
  }

  loop(_arg_1: Event): void {
    if (this.currentFrame == this._labelLastFrame.get(this.currentAction) || this.currentLabel != this.currentAction) {
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "loop"));
      this._actionEnded = true;
      if (this._callBacks && this._callBacks.get(this.currentAction) != null) {
        this.callCallBack(this.currentAction);
      }
      this.dispatchEvent(new ActionMovieEvent(ActionMovieEvent.ACTION_END));
    }
  }

  callCallBack(_arg_1: string): void {
    var _local_2: any[] = this._argsDic.get(_arg_1);
    if (this._callBacks.get(_arg_1) == null) {
      return;
    }
    this.callFun(this._callBacks.get(_arg_1), _local_2);
    this.deleteFun(_arg_1);
  }

  deleteFun(_arg_1: string): void {
    if (this._callBacks) {
      this._callBacks.set(_arg_1, null);
      this._callBacks.delete(_arg_1);
    }
    if (this._argsDic) {
      this._argsDic.set(_arg_1, null);
      this._argsDic.delete(_arg_1);
    }
  }

  callFun(_arg_1: Function, _arg_2: any[]): void {
    if (_arg_2 == null || _arg_2.length == 0) {
      _arg_1();
    }
    else if (_arg_2.length == 1) {
      _arg_1(_arg_2[0]);
    }
    else if (_arg_2.length == 2) {
      _arg_1(_arg_2[0], _arg_2[1]);
    }
    else if (_arg_2.length == 3) {
      _arg_1(_arg_2[0], _arg_2[1], _arg_2[2]);
    }
    else if (_arg_2.length == 4) {
      _arg_1(_arg_2[0], _arg_2[1], _arg_2[2], _arg_2[3]);
    }
  }

  get currentAction(): string {
    return this._currentAction;
  }

  setActionRelative(_arg_1: any): void {
    this._actionRelative = _arg_1;
  }

  get popupPos(): Point {
    if (this["_popPos"]) {
      return new Point(this["_popPos"].x * this.scaleX, this["_popPos"].y);
    }
    return null;
  }

  get popupDir(): Point {
    if (this["_popDir"]) {
      return new Point(this["_popDir"].x, this["_popDir"].y);
    }
    return null;
  }

  set direction(_arg_1: string) {
    if (ActionMovie.LEFT == _arg_1) {
      this.scaleX = 1;
    }
    else if (ActionMovie.RIGHT == _arg_1) {
      this.scaleX = -1;
    }
  }

  get direction(): string {
    if (this.scaleX > 0) {
      return ActionMovie.LEFT;
    }
    return ActionMovie.RIGHT;
  }

  setActionMapping(_arg_1: string, _arg_2: string): void {
    if (_arg_1.length <= 0) {
      return;
    }
    this.labelMapping.set(_arg_1, _arg_2);
  }

  stopMovieClip(_arg_1: MovieClip): void {
    var _local_2: number = 0;
    if (_arg_1) {
      _arg_1.gotoAndStop(1);
      if (_arg_1.numChildren > 0) {
        _local_2 = 0;
        while (_local_2 < _arg_1.numChildren) {
          this.stopMovieClip($as(_arg_1.getChildAt(_local_2), MovieClip));
          _local_2++;
        }
      }
    }
  }

  gotoAndStop(_arg_1: any, _arg_2: string = null): void {
    var _local_3: FrameLabel = null;
    if ($is(_arg_1, "String")) {
      for (_local_3 of $each(this.currentLabels)) {
        if (_local_3.name == _arg_1) {
          super.gotoAndStop(_arg_1);
          return;
        }
      }
    }
    else {
      super.gotoAndStop(_arg_1);
    }
  }

  endAction(): void {
    this.dispatchEvent(new ActionMovieEvent("end"));
  }

  startAction(): void {
    this.dispatchEvent(new ActionMovieEvent("start"));
  }

  send(_arg_1: string): void {
    this.dispatchEvent(new ActionMovieEvent(_arg_1));
  }

  sendCommand(_arg_1: string, _arg_2: any = null): void {
    this.dispatchEvent(new ActionMovieEvent(_arg_1, _arg_2));
  }

  gotoAndPlay(_arg_1: any, _arg_2: string = null): void {
    this.doAction(String(_arg_1));
  }

  MCGotoAndPlay(_arg_1: any): void {
    super.gotoAndPlay(_arg_1);
  }

  __onActionEnd(_arg_1: ActionMovieEvent): void {
    var _local_2: any = undefined;
    if (!this._actionRelative) {
      return;
    }
    if (!this._actionRelative[this._currentAction]) {
      this.doAction(ActionMovie.DEFAULT_ACTION);
      return;
    }
    if ($is(this._actionRelative[this._currentAction], "Function")) {
      _local_2 = this._actionRelative;
      _local_2[this._currentAction]();
    }
    else {
      this.doAction(this._actionRelative[this._currentAction]);
    }
  }

  get versionTag(): string {
    return "road.game.resource.ActionMovie version:1.02";
  }

  doSomethingSpecial(): void {
  }

  dispose(): void {
    this._soundControl.volume = 0;
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "loop"));
    this.stopMovieClip(this);
    this.stop();
    this._soundControl = null;
    this._labelLastFrames = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._callBacks = null;
  }

  mute(): void {
    this._soundControl.volume = 0;
    this._isMute = true;
  }

}
$class(ActionMovie, "road.game.resource.ActionMovie", {
  fields(this: ActionMovie) {
    this._labelLastFrames ??= null;
    this._soundControl ??= null;
    this._labelLastFrame ??= null;
    this._currentAction ??= null;
    this.lastAction = "";
    this._callBacks ??= null;
    this._argsDic ??= null;
    this._actionEnded = true;
    this._actionRelative ??= null;
    this.labelMapping ??= null;
    this._soundEffectInstance ??= undefined;
    this._isMute = false;
    this._labelLastFrames = [];
    this._labelLastFrame = new Dictionary();
    this._argsDic = new Dictionary();
    this.labelMapping = new Dictionary();
  },
  describe: "v:labelMapping:flash.utils::Dictionary;a:currentAction:String:readonly;a:popupPos:flash.geom::Point:readonly;a:popupDir:flash.geom::Point:readonly;a:direction:String:readwrite;a:versionTag:String:readonly",
});
