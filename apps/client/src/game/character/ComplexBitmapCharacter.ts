// Gerado de `character/ComplexBitmapCharacter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, $pre, XML, XMLList, int } from "@ddt/flash/as3";
import { ComplexItem } from "../ComplexItem";
import { ICharacter } from "./ICharacter";
import { ActionSet } from "./action/ActionSet";
import { ComplexBitmapAction } from "./action/ComplexBitmapAction";
import { FrameByFrameItem } from "../FrameByFrameItem";
import { Point } from "@ddt/flash/geom/Point";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { CharacterType } from "./CharacterType";
import { CharacterUtils } from "./CharacterUtils";
import { CrossFrameItem } from "../CrossFrameItem";
import { CharacterEvent } from "./CharacterEvent";
import { CharacterSoundManager } from "../CharacterSoundManager";
import { PropertyChangeEvent } from "../mx/events/PropertyChangeEvent";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { BitmapRendItem } from "../BitmapRendItem";
import type { BaseAction } from "./action/BaseAction";

export class ComplexBitmapCharacter extends ComplexItem {
  declare _assets: Dictionary;
  declare _actionSet: ActionSet;
  declare _currentAction: ComplexBitmapAction;
  declare _label: string;
  declare _autoStop: boolean;
  declare _bitmapRendItems: FrameByFrameItem[];
  declare _registerPoint: Point;
  declare _rect: Rectangle;
  declare _soundEnabled: boolean;

  constructor(assets: Dictionary, $description: XML = null, label: string = "", $width: number = 0, $height: number = 0, $rendmode: string = "original", autoStop: boolean = false) {
    $width = +$width; $height = +$height;
    var $pre__assets: Dictionary = null;
    $pre__assets = assets;
    if ($description) {
      $width = int($description.attribute("width"));
      $height = int($description.attribute("height"));
    }
    var $pre__autoStop: boolean = false;
    $pre__autoStop = autoStop;
    super(...$pre(new.target, { "_assets": $pre__assets, "_autoStop": $pre__autoStop }, [$width, $height, $rendmode, "auto", true]) as [any, any, any, any, any]);
    this._type = CharacterType.COMPLEX_BITMAP_TYPE;
    if ($description) {
      this.description = $description;
    }
    this._label = label;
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

  set description(des: XML) {
    var action: XML = null;
    var r: string = null;
    var ar: any[] = null;
    var s: XMLList = null;
    var st: FrameByFrameItem[] = null;
    var i: number = 0;
    var a: ComplexBitmapAction = null;
    var t: XML = null;
    var asset: FrameByFrameItem = null;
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
      s = action.child("asset");
      st = [];
      for (i = 0; i < s.length(); i++) {
        t = s[i];
        asset = t.attribute("frames").toString() == "" ? new FrameByFrameItem(Number(t.attribute("width")), Number(t.attribute("height")), this._assets.get(String(t.attribute("resource")))) : new CrossFrameItem(Number(t.attribute("width")), Number(t.attribute("height")), this._assets.get(String(t.attribute("resource"))), CharacterUtils.creatFrames(String(t.attribute("frames"))));
        (asset as FrameByFrameItem).sourceName = String(t.attribute("resource"));
        asset.name = String(t.attribute("name"));
        if (t.hasOwnProperty("@x")) {
          asset.x = Number(t.attribute("x"));
        }
        if (t.hasOwnProperty("@y")) {
          asset.y = Number(t.attribute("y"));
        }
        if (t.hasOwnProperty("@points")) {
          (asset as FrameByFrameItem).moveInfo = CharacterUtils.creatPoints(String(t.attribute("points")));
        }
        st.push(asset);
        this._bitmapRendItems.push(asset);
      }
      a = new ComplexBitmapAction(st, String(action.attribute("name")), String(action.attribute("next")), int(action.attribute("priority")));
      a.sound = String(action.attribute("sound"));
      a.endStop = String(action.attribute("endStop")) == "true";
      a.sound = String(action.attribute("sound"));
      this._actionSet.addAction(a);
    }
    if (this._actionSet.actions.length > 0) {
      this.currentAction = $as(this._actionSet.currentAction, ComplexBitmapAction);
    }
  }

  getActionFrames(action: string): number {
    var act: BaseAction = this._actionSet.getAction(action);
    if (act) {
      return act.len;
    }
    return 0;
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

  set _1408207997assets(value: Dictionary) {
    this._assets = value;
  }

  get assets(): Dictionary {
    return this._assets;
  }

  get actions(): any[] {
    return this._actionSet.actions;
  }

  addAction(action: BaseAction): void {
    if ($is(action, ComplexBitmapAction)) {
      this._actionSet.addAction(action);
      if (this._currentAction == null) {
        this.currentAction = $as(action, ComplexBitmapAction);
      }
      this.dispatchEvent(new CharacterEvent(CharacterEvent.ADD_ACTION, action));
      return;
    }
    throw new Error("ComplexBitmapCharacter\'s action must be ComplexBitmapAction");
  }

  doAction(action: string): void {
    var item: FrameByFrameItem = null;
    this.play();
    var a: ComplexBitmapAction = $as(this._actionSet.getAction(action), ComplexBitmapAction);
    if (a) {
      if (this._currentAction == null) {
        this.currentAction = a;
      }
      else if (a.priority >= this._currentAction.priority) {
        for (item of $each(this._currentAction.assets)) {
          item.stop();
          this.removeItem(item);
        }
        this._currentAction.reset();
        this.currentAction = a;
      }
    }
  }

  set currentAction(action: ComplexBitmapAction) {
    var item1: FrameByFrameItem = null;
    action.reset();
    this._currentAction = action;
    this._autoStop = this._currentAction.endStop;
    for (item1 of $each(this._currentAction.assets)) {
      item1.reset();
      item1.play();
      this.addItem(item1);
    }
    if (this._currentAction.sound != "" && this._soundEnabled) {
      CharacterSoundManager.instance.play(this._currentAction.sound);
    }
  }

  update(): void {
    super.update();
    if (this._currentAction == null) {
      return;
    }
    this._currentAction.update();
    if (this._currentAction.isEnd) {
      if (this._autoStop) {
        this.stop();
      }
      else {
        this.doAction(this._currentAction.nextAction);
      }
    }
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
    result.setAttribute("width", this._itemWidth);
    result.setAttribute("height", this._itemHeight);
    result.setAttribute("label", this._label);
    result.setAttribute("registerX", this._registerPoint.x);
    result.setAttribute("registerY", this._registerPoint.y);
    result.setAttribute("rect", [this.rect.x, this.rect.y, this.rect.width, this.rect.height].join("|"));
    result.appendChild(this._actionSet.toXml());
    return result;
  }

  removeAction(action: string): void {
    var item: FrameByFrameItem = null;
    var act: BaseAction = this._actionSet.getAction(action);
    if (act && this._currentAction == act) {
      for (item of $each(this._currentAction.assets)) {
        item.stop();
        this.removeItem(item);
      }
      this._currentAction = null;
    }
    this._actionSet.removeAction(action);
    this.dispatchEvent(new CharacterEvent(CharacterEvent.REMOVE_ACTION));
  }

  dispose(): void {
    var item: FrameByFrameItem = null;
    super.dispose();
    for (item of $each(this._bitmapRendItems)) {
      item.dispose();
    }
    this._bitmapRendItems = null;
    this._assets = null;
    this._actionSet.dispose();
    this._actionSet = null;
    this._currentAction = null;
  }

  set assets(param1: Dictionary) {
    var _loc2_: any = this.assets;
    if (_loc2_ !== param1) {
      this._1408207997assets = param1;
      if (this.hasEventListener("propertyChange")) {
        this.dispatchEvent(PropertyChangeEvent.createUpdateEvent(this, "assets", _loc2_, param1));
      }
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

}
$class(ComplexBitmapCharacter, "character.ComplexBitmapCharacter", {
  implements: [ICharacter],
  fields(this: ComplexBitmapCharacter) {
    this._assets ??= null;
    this._actionSet ??= null;
    this._currentAction ??= null;
    this._label = "";
    this._autoStop ??= false;
    this._bitmapRendItems ??= null;
    this._registerPoint ??= null;
    this._rect ??= null;
    this._soundEnabled = false;
    this._registerPoint = new Point(0, 0);
    this._bitmapRendItems = [];
    this._actionSet = new ActionSet();
  },
  describe: "a:soundEnabled:Boolean:readwrite;a:description:XML:writeonly;a:label:String:readwrite;a:assets:flash.utils::Dictionary:readwrite;a:actions:Array:readonly;a:registerPoint:flash.geom::Point:readonly;a:rect:flash.geom::Rectangle:readonly",
});
