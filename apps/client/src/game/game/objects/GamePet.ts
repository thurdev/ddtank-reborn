// Gerado de `game/objects/GamePet.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { GameLiving } from "./GameLiving";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { PetSkillManager } from "../../ddt/manager/PetSkillManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { BitmapLoaderProxy } from "../../ddt/display/BitmapLoaderProxy";
import { PhysicsLayer } from "../../phy/object/PhysicsLayer";
import { ModuleLoader } from "../../com/pickgliss/loader/ModuleLoader";
import { FightBuffInfo } from "../../ddt/data/FightBuffInfo";
import type { GamePlayer } from "./GamePlayer";
import type { Living } from "../model/Living";
import type { PetSkillTemplateInfo } from "../../pet/date/PetSkillTemplateInfo";
import type { SmallObject } from "../../phy/object/SmallObject";
import type { Map } from "../../phy/maps/Map";
import type { ActionMovieEvent } from "../../road/game/resource/ActionMovieEvent";

export class GamePet extends GameLiving {
  declare _master: GamePlayer;
  declare _effectClassLink: string;

  constructor(param1: Living, param2: GamePlayer) {
    super(param1);
    this._master = param2;
    this._testRect = new Rectangle(-3, 3, 6, 3);
    this._mass = 5;
    this._gravityFactor = 50;
  }

  get master(): GamePlayer {
    return this._master;
  }

  set effectClassLink(param1: string) {
    this._effectClassLink = param1;
  }

  get effectClassLink(): string {
    return this._effectClassLink;
  }

  initListener(): void {
    super.initListener();
    this._info.addEventListener(LivingEvent.USE_PET_SKILL, $m(this, "__usePetSkill"));
  }

  __usePetSkill(param1: LivingEvent): void {
    var _loc2_: PetSkillTemplateInfo = null;
    if (param1.paras[0]) {
      _loc2_ = PetSkillManager.getSkillByID(param1.value);
      if (_loc2_ == null) {
        throw new Error("找不到技能，技能ID为：" + param1.value);
      }
      if (_loc2_.isActiveSkill) {
        this._propArray.push(new BitmapLoaderProxy(PathManager.solveSkillPicUrl(_loc2_.Pic), new Rectangle(0, 0, 40, 40)));
        this.doUseItemAnimation();
      }
    }
  }

  removeListener(): void {
    super.removeListener();
    this._info.removeEventListener(LivingEvent.USE_PET_SKILL, $m(this, "__usePetSkill"));
  }

  initView(): void {
    super.initView();
    this.initMovie();
    if (this._bloodStripBg && this._bloodStripBg.parent) {
      this._bloodStripBg.parent.removeChild(this._bloodStripBg);
    }
    if (this._HPStrip && this._HPStrip.parent) {
      this._HPStrip.parent.removeChild(this._HPStrip);
    }
    this._nickName.x += 20;
    this._nickName.y -= 20;
  }

  get layer(): number {
    return PhysicsLayer.GameLiving;
  }

  get smallView(): SmallObject {
    return null;
  }

  initSmallMapObject(): void {
  }

  setMap(param1: Map): void {
    super.setMap(param1);
    if (param1) {
      this.__posChanged(null);
    }
  }

  __playEffect(param1: ActionMovieEvent): void {
    if (param1.data) {
      if (ModuleLoader.hasDefinition("asset.game.skill.effect." + param1.data.effect)) {
        this._master.showEffect("asset.game.skill.effect." + param1.data.effect);
      }
      else {
        this._master.showEffect(FightBuffInfo.DEFUALT_EFFECT);
      }
    }
  }

  showMasterEffect(): void {
    if (this._effectClassLink) {
      if (ModuleLoader.hasDefinition(this._effectClassLink)) {
        this._master.showEffect(this._effectClassLink);
      }
      else {
        this._master.showEffect(FightBuffInfo.DEFUALT_EFFECT);
      }
    }
    this._effectClassLink = null;
  }

  __playerEffect(param1: ActionMovieEvent): void {
    this.showMasterEffect();
  }

  update(param1: number): void {
    param1 = +param1;
    super.update(param1);
  }

  prepareForShow(): void {
  }

  show(): void {
    this.master.map.addPhysical(this);
  }

  hide(): void {
    this.master.map.removePhysical(this);
  }

  dispose(): void {
    super.dispose();
  }

}
$class(GamePet, "game.objects.GamePet", {
  fields(this: GamePet) {
    this._master ??= null;
    this._effectClassLink ??= null;
  },
  describe: "a:master:game.objects::GamePlayer:readonly;a:effectClassLink:String:readwrite;a:layer:int:readonly;a:smallView:phy.object::SmallObject:readonly",
});
