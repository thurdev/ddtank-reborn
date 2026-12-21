// Gerado de `worldboss/view/WorldBossIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { WorldBossManager } from "../WorldBossManager";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Event } from "@ddt/flash/events/Event";

export class WorldBossIcon extends Sprite {
  declare _dragon: MovieClip;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(WorldBossManager.Instance.iconEnterPath, BaseLoader.MODULE_LOADER);
    _loc1_.addEventListener(LoaderEvent.COMPLETE, $m(this, "onIconLoadedComplete"));
    LoaderManager.Instance.startLoad(_loc1_);
  }

  onIconLoadedComplete(param1: Event): void {
    this._dragon = ComponentFactory.Instance.creat("asset.hall.worldBossEntrance-1");
    // -" + WorldBossManager.Instance.BossResourceId);
    this._dragon.buttonMode = true;
    this.addChild(this._dragon);
    //this._dragon.gotoAndStop(!!WorldBossManager.Instance.bossInfo.fightOver ? 2 : 1);
    //this.addEvent();
    //PositionUtils.setPos(this,"worldBoss.entranceIcon.pos");
    if (WorldBossManager.Instance.bossInfo) {
      this._dragon.gotoAndStop(!!WorldBossManager.Instance.bossInfo.fightOver ? 2 : 1);
    }
    else {
      this._dragon.gotoAndStop(1);
    }
    this.addEvent();
    //_dragon.y = -_dragon.height / 2;
    //if(!_isOpen)
    //{
    // stopAllMc(_dragon);
    //}
  }

  addEvent(): void {
    this._dragon.addEventListener(MouseEvent.CLICK, $m(this, "__enterBossRoom"));
  }

  removeEvent(): void {
    if (this._dragon) {
      this._dragon.removeEventListener(MouseEvent.CLICK, $m(this, "__enterBossRoom"));
    }
  }

  __enterBossRoom(param1: MouseEvent): void {
    SoundManager.instance.play("003");
    StateManager.setState(StateType.WORLDBOSS_AWARD);
  }

  setFrame(param1: number): void {
    param1 |= 0;
    if (this._dragon) {
      this._dragon.gotoAndStop(param1);
    }
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._dragon = null;
  }

}
$class(WorldBossIcon, "worldboss.view.WorldBossIcon", {
  fields(this: WorldBossIcon) {
    this._dragon ??= null;
  },
});
