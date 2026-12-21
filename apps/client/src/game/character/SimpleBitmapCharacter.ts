// Gerado de `character/SimpleBitmapCharacter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, XML, XMLList, uint } from "@ddt/flash/as3";
import { CrossFrameItem } from "../CrossFrameItem";
import { ICharacter } from "./ICharacter";
import { ActionSet } from "./action/ActionSet";
import { SimpleFrameAction } from "./action/SimpleFrameAction";
import { Point } from "@ddt/flash/geom/Point";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { CharacterType } from "./CharacterType";
import { CharacterUtils } from "./CharacterUtils";
import { CharacterEvent } from "./CharacterEvent";
import { CharacterSoundManager } from "../CharacterSoundManager";
import { PropertyChangeEvent } from "../mx/events/PropertyChangeEvent";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { BaseAction } from "./action/BaseAction";

export class SimpleBitmapCharacter extends CrossFrameItem {
  declare _actionSet: ActionSet;
  declare _currentAction: SimpleFrameAction;
  declare _label: string;
  declare _registerPoint: Point;
  declare _rect: Rectangle;
  declare _soundEnabled: boolean;

  constructor(source: BitmapData, $description: XML = null, label: string = "", $width: number = 0, $height: number = 0, $rendmode: string = "original", autoStop: boolean = false) {
    $width = +$width; $height = +$height;
    super($width, $height, source, null, $rendmode, autoStop);
    if ($description) {
      this.description = $description;
    }
    this._label = label;
    this._type = CharacterType.SIMPLE_BITMAP_TYPE;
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

  set description(des: XML) {
    var action: XML = null;
    var r: string = null;
    var ar: any[] = null;
    var a: SimpleFrameAction = null;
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
    var actions: XMLList = des.descendants("action");
    for (action of $each(actions)) {
      a = new SimpleFrameAction(CharacterUtils.creatFrames(String(action.attribute("frames"))), String(action.attribute("name")), String(action.attribute("next")), uint(action.attribute("priority")));
      this._actionSet.addAction(a);
      a.endStop = String(action.attribute("endStop")) == "true";
      a.sound = String(action.attribute("sound"));
    }
    this._currentAction = $as(this._actionSet.currentAction, SimpleFrameAction);
  }

  set _102727412label(value: string) {
    this._label = value;
  }

  get label(): string {
    return this._label;
  }

  hasAction(action: string): boolean {
    return this._actionSet.getAction(action) != null;
  }

  addAction(action: BaseAction): void {
    if ($is(action, SimpleFrameAction)) {
      this._actionSet.addAction(action);
      if (this._currentAction == null) {
        this._currentAction = $as(action, SimpleFrameAction);
        this.doAction(this._currentAction.name);
      }
      return;
    }
    throw new Error("SimpleBitmapCharacter\'s action must be SimpleFrameAction");
  }

  get actions(): any[] {
    return this._actionSet.actions;
  }

  removeAction(action: string): void {
    this._actionSet.removeAction(action);
    this.dispatchEvent(new CharacterEvent(CharacterEvent.REMOVE_ACTION));
  }

  doAction(action: string): void {
    this.play();
    var a: SimpleFrameAction = $as(this._actionSet.getAction(action), SimpleFrameAction);
    if (a == null) {
      return;
    }
    if (this._currentAction) {
      if (a.priority >= this._currentAction.priority) {
        this._currentAction = a;
        this._frames = a.frames;
        this._len = this._frames.length;
        this._index = 0;
        this._autoStop = this._currentAction.endStop;
        if (this._currentAction.sound != "" && this._soundEnabled) {
          CharacterSoundManager.instance.play(this._currentAction.sound);
        }
      }
    }
    else {
      this._currentAction = a;
      this._frames = a.frames;
      this._len = this._frames.length;
      this._index = 0;
      this._autoStop = this._currentAction.endStop;
      if (this._currentAction.sound != "" && this._soundEnabled) {
        CharacterSoundManager.instance.play(this._currentAction.sound);
      }
    }
  }

  update(): void {
    if (this._index >= this._len - 1 && !this._autoStop) {
      if (this._currentAction) {
        this.doAction(this._currentAction.nextAction);
      }
    }
    super.update();
  }

  get registerPoint(): Point {
    return this._registerPoint;
  }

  get rect(): Rectangle {
    if (this._rect == null) {
      this._rect = new Rectangle(0, 0, this._itemWidth, this._itemHeight);
    }
    return this._rect;
  }

  toXml(): XML {
    var result: XML = new XML("<character></character>");
    result.setAttribute("type", this._type);
    result.setAttribute("resource", this._sourceName);
    result.setAttribute("width", this._itemWidth);
    result.setAttribute("height", this._itemHeight);
    result.setAttribute("label", this._label);
    result.setAttribute("registerX", this._registerPoint.x);
    result.setAttribute("registerY", this._registerPoint.y);
    result.setAttribute("rect", [this.rect.x, this.rect.y, this.rect.width, this.rect.height].join("|"));
    result.appendChild(this._actionSet.toXml());
    return result;
  }

  dispose(): void {
    this._actionSet.dispose();
    this._actionSet = null;
    this._currentAction = null;
    super.dispose();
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

}
$class(SimpleBitmapCharacter, "character.SimpleBitmapCharacter", {
  implements: [ICharacter],
  fields(this: SimpleBitmapCharacter) {
    this._actionSet ??= null;
    this._currentAction ??= null;
    this._label = "";
    this._registerPoint ??= null;
    this._rect ??= null;
    this._soundEnabled = false;
    this._registerPoint = new Point(0, 0);
    this._actionSet = new ActionSet();
  },
  describe: "a:soundEnabled:Boolean:readwrite;a:description:XML:writeonly;a:label:String:readwrite;a:actions:Array:readonly;a:registerPoint:flash.geom::Point:readonly;a:rect:flash.geom::Rectangle:readonly",
});
