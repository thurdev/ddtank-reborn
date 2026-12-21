// Gerado de `littleGame/character/LittleGameCharacter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, $m, $pre, $toXML, XML } from "@ddt/flash/as3";
import { ComplexBitmapCharacter } from "../../character/ComplexBitmapCharacter";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LittleGameCharaterLoader } from "./LittleGameCharaterLoader";
import { URLLoader } from "@ddt/flash/net/URLLoader";
import { Event } from "@ddt/flash/events/Event";
import { PathManager } from "../../ddt/manager/PathManager";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { ComplexBitmapAction } from "../../character/action/ComplexBitmapAction";
import { StringUtils } from "../../com/pickgliss/utils/StringUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { CrossFrameItem } from "../../CrossFrameItem";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { FrameByFrameItem } from "../../FrameByFrameItem";

export class LittleGameCharacter extends ComplexBitmapCharacter {
  declare _playerInfo: PlayerInfo;
  declare _headBmd: BitmapData;
  declare _bodyBmd: BitmapData;
  declare headBmds: BitmapData[];
  declare _loader: LittleGameCharaterLoader;
  declare hasFaceColor: boolean;
  declare hasClothColor: boolean;
  declare _isComplete: boolean;
  declare _currentAct: string;
  declare _currentSoundPlayed: boolean;

  static readonly WIDTH: number = 230;
  static readonly HEIGHT: number = 175;
  static DEFINE: XML = null;

  constructor(playerInfo: PlayerInfo, littleGameId: number = 1) {
    littleGameId |= 0;
    var $pre__playerInfo: PlayerInfo = null;
    $pre__playerInfo = playerInfo;
    var recordColor: any[] = $pre__playerInfo.Colors.split(",");
    var $pre__loader: LittleGameCharaterLoader = null;
    $pre__loader = new LittleGameCharaterLoader($pre__playerInfo, littleGameId);
    super(...$pre(new.target, { "_playerInfo": $pre__playerInfo, "_loader": $pre__loader }, [null, null, "", LittleGameCharacter.WIDTH, LittleGameCharacter.HEIGHT]) as [any, any, any, any, any]);
    this.hasFaceColor = Boolean(recordColor[5]);
    this.hasClothColor = Boolean(recordColor[4]);
    this._loader.load($m(this, "onComplete"));
  }

  static setup(): void {
    var loader: URLLoader = null;
    var onXmlComplete: Function = null;
    loader = null;
    onXmlComplete = null;
    onXmlComplete = (event: Event): void => {
      event.currentTarget.removeEventListener(Event.COMPLETE, onXmlComplete);
      LittleGameCharacter.DEFINE = $toXML(loader.data);
    };
    loader = new URLLoader();
    loader.addEventListener(Event.COMPLETE, onXmlComplete);
    loader.load(new URLRequest(PathManager.SITE_MAIN + "flash/characterDefine.xml?rnd=" + Math.random()));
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
        if (action.indexOf("back") != -1) {
          this._items.reverse();
        }
      }
    }
    this._currentAct = action;
  }

  set currentAction(action: ComplexBitmapAction) {
    var item1: FrameByFrameItem = null;
    this._currentAction = action;
    this._autoStop = this._currentAction.endStop;
    for (item1 of $each(this._currentAction.assets)) {
      item1.play();
      this.addItem(item1);
    }
    if (!StringUtils.isEmpty(this._currentAction.sound) && this._soundEnabled && (this._currentAct != action.name || !this._currentSoundPlayed)) {
      SoundManager.instance.play(this._currentAction.sound);
      this._currentSoundPlayed = true;
    }
  }

  update(): void {
    super.update();
  }

  onComplete(): void {
    this._headBmd = this._loader.getContent()[0];
    this._bodyBmd = this._loader.getContent()[1];
    var bmds: Dictionary = new Dictionary();
    bmds.set("head", this._headBmd);
    bmds.set("body", this._bodyBmd);
    bmds.set("effect", this._loader.getContent()[2]);
    bmds.set("specialHead", this._loader.getContent()[4]);
    this.assets = bmds;
    this.headBmds = [];
    this.headBmds.push(this._loader.getContent()[3], this._loader.getContent()[4], this._loader.getContent()[5]);
    super.description = LittleGameCharacter.DEFINE;
    this.dispatchEvent(new Event(Event.COMPLETE));
    if (this._currentAct != null) {
      this.doAction(this._currentAct);
    }
  }

  get actions(): any[] {
    return this._actionSet.actions;
  }

  updateRenderSource(resource: string, renderData: BitmapData): void {
    var item: FrameByFrameItem = null;
    for (item of $each(this._bitmapRendItems)) {
      if (item.sourceName == resource) {
        item.source = renderData;
        if ($is(item, CrossFrameItem)) {
          (item as CrossFrameItem).frames = (item as CrossFrameItem).frames;
        }
      }
    }
  }

  setFunnyHead(type: number = 0): void {
    type >>>= 0;
    if (this.headBmds == null || type > this.headBmds.length - 1) {
      return;
    }
    this.updateRenderSource("specialHead", this.headBmds[type]);
  }

  dispose(): void {
    var i: number = 0;
    if (this.assets) {
      this.assets.set("head", null);
      this.assets.set("body", null);
      this.assets.set("effect", null);
      this.assets.set("specialHead", null);
      this.assets = null;
    }
    super.dispose();
    if (this._headBmd) {
      this._headBmd.dispose();
      this._headBmd = null;
    }
    if (this._bodyBmd && this.hasClothColor) {
      this._bodyBmd.dispose();
    }
    this._bodyBmd = null;
    if (this._loader) {
      this._loader.dispose();
    }
    if (this.hasFaceColor && this.headBmds) {
      for (i = 0; i < this.headBmds.length; i++) {
        if (this.headBmds[i]) {
          this.headBmds[i].dispose();
        }
      }
    }
    this.headBmds = null;
  }

}
$class(LittleGameCharacter, "littleGame.character.LittleGameCharacter", {
  implements: [Disposeable],
  fields(this: LittleGameCharacter) {
    this._playerInfo ??= null;
    this._headBmd ??= null;
    this._bodyBmd ??= null;
    this.headBmds ??= null;
    this._loader ??= null;
    this.hasFaceColor = false;
    this.hasClothColor = false;
    this._isComplete ??= false;
    this._currentAct ??= null;
    this._currentSoundPlayed ??= false;
  },
  describe: "a:actions:Array:readonly",
});
