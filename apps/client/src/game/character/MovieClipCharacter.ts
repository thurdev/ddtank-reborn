// Gerado de `character/MovieClipCharacter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, Class, XML, XMLList, trace, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ICharacter } from "./ICharacter";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ActionSet } from "./action/ActionSet";
import { MovieClipAction } from "./action/MovieClipAction";
import { Point } from "@ddt/flash/geom/Point";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { CharacterType } from "./CharacterType";
import { Event } from "@ddt/flash/events/Event";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { getDefinitionByName } from "@ddt/flash/utils/functions";
import { CharacterSoundManager } from "../CharacterSoundManager";
import { CharacterEvent } from "./CharacterEvent";
import { PropertyChangeEvent } from "../mx/events/PropertyChangeEvent";
import type { BaseAction } from "./action/BaseAction";

export class MovieClipCharacter extends Sprite {
  declare _assets: Dictionary;
  declare _actionSet: ActionSet;
  declare _currentAction: MovieClipAction;
  declare _label: string;
  declare _autoStop: boolean;
  declare _isPlaying: boolean;
  declare _type: number;
  declare _registerPoint: Point;
  declare _rect: Rectangle;
  declare _realRender: boolean;
  declare _soundEnabled: boolean;

  constructor(assets: Dictionary, $description: XML = null, label: string = "", autoStop: boolean = false) {
    super();
    $init(this);
    this._type = CharacterType.MOVIECLIP_TYPE;
    this._actionSet = new ActionSet();
    this._assets = assets;
    this._autoStop = autoStop;
    if ($description) {
      this.description = $description;
    }
    this._label = label;
    this.addEventListener(Event.ENTER_FRAME, $m(this, "onEnterFrame"));
  }

  get soundEnabled(): boolean {
    return this._soundEnabled;
  }

  set _164832462soundEnabled(value: boolean) {
    if (this._soundEnabled == value) {
      return;
    }
    this._soundEnabled = value;
  }

  getActionFrames(action: string): number {
    var act: BaseAction = this._actionSet.getAction(action);
    if (act) {
      return act.len;
    }
    return 0;
  }

  onEnterFrame(event: Event): void {
    if (this._isPlaying) {
      if (this._currentAction) {
        if (this._currentAction.isEnd) {
          if (this._autoStop) {
            (this._currentAction.asset as MovieClip).stop();
          }
          else {
            this.doAction(this._currentAction.nextAction);
          }
        }
      }
    }
    else if (this._currentAction) {
      (this._currentAction.asset as MovieClip).stop();
    }
  }

  get actions(): any[] {
    return this._actionSet.actions;
  }

  set description(des: XML) {
    var action: XML = null;
    var r: string = null;
    var ar: any[] = null;
    var resource: MovieClip = null;
    var a: MovieClipAction = null;
    var cls: any = null;
    this._actionSet = new ActionSet();
    var actions: XMLList = des.descendants("action");
    this._label = String(des.attribute("label"));
    if (des.hasOwnProperty("@registerX")) {
      this._registerPoint.x = Number(des.attribute("registerX"));
    }
    if (des.hasOwnProperty("@registerY")) {
      this._registerPoint.y = Number(des.attribute("registerY"));
    }
    if (des.hasOwnProperty("@rect")) {
      r = String(des.attribute("rect"));
      this._rect = new Rectangle();
      ar = r.split("|");
      this._rect.x = Number(ar[0]);
      this._rect.y = Number(ar[1]);
      this._rect.width = Number(ar[2]);
      this._rect.height = Number(ar[3]);
    }
    for (action of $each(actions)) {
      if (this._assets && this._assets.get(String(action.attribute("asset")))) {
        resource = this._assets.get(String(action.attribute("asset")));
      }
      else {
        try {
          cls = $as(getDefinitionByName(String(action.attribute("asset"))), "Class");
          resource = $as(new cls(), MovieClip);
          if (this._assets == null) {
            this._assets = new Dictionary();
          }
          this._assets.set(String(action.attribute("resource")), resource);
        } catch (e: any) {
          trace("not found resource when creat movieClipCharacter");
        }
      }
      a = new MovieClipAction(resource, String(action.attribute("name")), String(action.attribute("next")), uint(action.attribute("priority")));
      a.endStop = String(action.attribute("endStop")) == "true";
      a.sound = String(action.attribute("sound"));
      this._actionSet.addAction(a);
    }
    this.currentAction = $as(this._actionSet.currentAction, MovieClipAction);
  }

  set currentAction(action: MovieClipAction) {
    if (action == null) {
      return;
    }
    this._currentAction = action;
    this._autoStop = this._currentAction.endStop;
    var movie: MovieClip = $as(this._currentAction.asset, MovieClip);
    movie.gotoAndPlay(1);
    this.addChild(movie);
    if (this._currentAction.sound != "" && this._soundEnabled) {
      CharacterSoundManager.instance.play(this._currentAction.sound);
    }
  }

  get itemWidth(): number {
    return this.width;
  }

  get itemHeight(): number {
    return this.height;
  }

  get label(): string {
    return this._label;
  }

  set _102727412label(value: string) {
    this._label = value;
  }

  hasAction(action: string): boolean {
    return this._actionSet.getAction(action) != null;
  }

  doAction(action: string): void {
    var movie: MovieClip = null;
    var a: MovieClipAction = $as(this._actionSet.getAction(action), MovieClipAction);
    if (a) {
      if (this._currentAction != null) {
        if (a.priority >= this._currentAction.priority) {
          movie = $as(this._currentAction.asset, MovieClip);
          movie.gotoAndStop(1);
          if (this.contains(movie)) {
            this.removeChild(movie);
          }
          this._currentAction.reset();
          this.currentAction = a;
        }
      }
      else {
        this.currentAction = a;
      }
    }
  }

  addAction(action: BaseAction): void {
    this._actionSet.addAction(action);
    this.dispatchEvent(new CharacterEvent(CharacterEvent.ADD_ACTION, action));
  }

  toXml(): XML {
    var result: XML = new XML("<character></character>");
    result.setAttribute("type", this._type);
    result.setAttribute("label", this._label);
    result.setAttribute("registerX", this._registerPoint.x);
    result.setAttribute("registerY", this._registerPoint.y);
    result.setAttribute("rect", [this.rect.x, this.rect.y, this.rect.width, this.rect.height].join("|"));
    result.appendChild(this._actionSet.toXml());
    return result;
  }

  get type(): number {
    return this._type;
  }

  removeAction(action: string): void {
    var movie: MovieClip = null;
    var act: BaseAction = this._actionSet.getAction(action);
    if (this._currentAction == act) {
      movie = $as(this._currentAction.asset, MovieClip);
      movie.gotoAndStop(1);
      if (this.contains(movie)) {
        this.removeChild(movie);
      }
      this._currentAction = null;
    }
    this._actionSet.removeAction(action);
    this.dispatchEvent(new CharacterEvent(CharacterEvent.REMOVE_ACTION));
  }

  get registerPoint(): Point {
    return this._registerPoint;
  }

  get rect(): Rectangle {
    if (this._rect == null) {
      this._rect = new Rectangle(0, 0, this.itemWidth, this.itemHeight);
    }
    return this._rect;
  }

  dispose(): void {
    var mc: MovieClip = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "onEnterFrame"));
    for (mc of $each(this._assets)) {
      if (mc.parent) {
        mc.parent.removeChild(mc);
      }
      mc.stop();
    }
    this._actionSet.dispose();
    this._actionSet = null;
    this._currentAction = null;
  }

  get assets(): Dictionary {
    return this._assets;
  }

  get realRender(): boolean {
    return this._realRender;
  }

  set _2032707372realRender(value: boolean) {
    if (this._realRender == value) {
      return;
    }
    this._realRender = value;
    if (this._realRender) {
      if (this._currentAction && this._currentAction.asset) {
        this.addChild(this._currentAction.asset);
      }
    }
    else if (this._currentAction && this._currentAction.asset && this.contains(this._currentAction.asset)) {
      this.removeChild(this._currentAction.asset);
    }
  }

  set soundEnabled(param1: boolean) {
    var _loc2_: any = this.soundEnabled;
    if (_loc2_ !== param1) {
      this._164832462soundEnabled = param1;
      if (this.hasEventListener("propertyChange")) {
        this.dispatchEvent(PropertyChangeEvent.createUpdateEvent(this, "soundEnabled", _loc2_, param1));
      }
    }
  }

  set label(param1: string) {
    var _loc2_: any = this.label;
    if (_loc2_ !== param1) {
      this._102727412label = param1;
      if (this.hasEventListener("propertyChange")) {
        this.dispatchEvent(PropertyChangeEvent.createUpdateEvent(this, "label", _loc2_, param1));
      }
    }
  }

  set realRender(param1: boolean) {
    var _loc2_: any = this.realRender;
    if (_loc2_ !== param1) {
      this._2032707372realRender = param1;
      if (this.hasEventListener("propertyChange")) {
        this.dispatchEvent(PropertyChangeEvent.createUpdateEvent(this, "realRender", _loc2_, param1));
      }
    }
  }

}
$class(MovieClipCharacter, "character.MovieClipCharacter", {
  implements: [ICharacter],
  fields(this: MovieClipCharacter) {
    this._assets ??= null;
    this._actionSet ??= null;
    this._currentAction ??= null;
    this._label = "";
    this._autoStop ??= false;
    this._isPlaying = true;
    this._type ??= 0;
    this._registerPoint ??= null;
    this._rect ??= null;
    this._realRender ??= false;
    this._soundEnabled = false;
    this._registerPoint = new Point(0, 0);
  },
  describe: "a:soundEnabled:Boolean:readwrite;a:actions:Array:readonly;a:description:XML:writeonly;a:itemWidth:Number:readonly;a:itemHeight:Number:readonly;a:label:String:readwrite;a:type:int:readonly;a:registerPoint:flash.geom::Point:readonly;a:rect:flash.geom::Rectangle:readonly;a:assets:flash.utils::Dictionary:readonly;a:realRender:Boolean:readwrite",
});
