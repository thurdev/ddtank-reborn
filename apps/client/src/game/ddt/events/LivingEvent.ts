// Gerado de `ddt/events/LivingEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class LivingEvent extends Event {
  declare _value: number;
  declare _old: number;
  declare _paras: any[];

  static readonly POS_CHANGED: string = "posChanged";
  static readonly DIR_CHANGED: string = "dirChanged";
  static readonly FORZEN_CHANGED: string = "forzenChanged";
  static readonly GEM_DEFENSE_CHANGED: string = "gemDefenseChanged";
  static readonly GEM_GLOW_CHANGED: string = "gemGlowChanged";
  static readonly HIDDEN_CHANGED: string = "hiddenChanged";
  static readonly NOHOLE_CHANGED: string = "noholeChanged";
  static readonly DIE: string = "die";
  static readonly ANGLE_CHANGED: string = "angleChanged";
  static readonly BLOOD_CHANGED: string = "bloodChanged";
  static readonly BEGIN_NEW_TURN: string = "beginNewTurn";
  static readonly SHOOT: string = "shoot";
  static readonly BEAT: string = "beat";
  static readonly TRANSMIT: string = "transmit";
  static readonly SHOW_ATTACK_EFFECT: string = "showAttackEffect";
  static readonly MOVE_TO: string = "moveTo";
  static readonly FALL: string = "fall";
  static readonly JUMP: string = "jump";
  static readonly SAY: string = "say";
  static readonly START_MOVING: string = "startMoving";
  static readonly LOCK_STATE: string = "lockState";
  static readonly CHANGE_POS: string = "changePosition";
  static readonly ATTACKING_CHANGED: string = "attackingChanged";
  static readonly LOADING_PROGRESS: string = "loadingProgress";
  static readonly BEGIN_SHOOT: string = "beginShoot";
  static readonly ADD_STATE: string = "addState";
  static readonly USING_ITEM: string = "usingItem";
  static readonly USING_SPECIAL_SKILL: string = "usingSpecialSkill";
  static readonly DANDER_CHANGED: string = "danderChanged";
  static readonly BOMB_CHANGED: string = "bombChanged";
  static readonly THREEKILL_CHANGED: string = "threekillChanged";
  static readonly SPELLKILL_CHANGED: string = "spellkillChanged";
  static readonly PROPENABLED_CHANGED: string = "propenabledChanged";
  static readonly ENERGY_CHANGED: string = "energyChanged";
  static readonly CUSTOMENABLED_CHANGED: string = "customenabledChanged";
  static readonly RIGHTENABLED_CHANGED: string = "rightenabledChanged";
  static readonly SETCENTER: string = "setCenter";
  static readonly PSYCHIC_CHANGED: string = "psychicChanged";
  static readonly GUNANGLE_CHANGED: string = "gunangleChanged";
  static readonly FORCE_CHANGED: string = "forceChanged";
  static readonly SKIP: string = "skip";
  static readonly SEND_SHOOT_ACTION: string = "sendShootAction";
  static readonly PLAY_MOVIE: string = "playmovie";
  static readonly TURN_ROTATION: string = "turnrotation";
  static readonly MODEL_CHANGED: string = "modelChanged";
  static readonly DEFAULT_ACTION_CHANGED: string = "defaultActionChanged";
  static readonly PLAYER_MOVETO: string = "playerMoveto";
  static readonly CHANGE_STATE: string = "changeState";
  static readonly ACT_ACTION: string = "actAction";
  static readonly LOCKFLY_CHANGED: string = "lockFlyChanged";
  static readonly FLY_CHANGED: string = "flyChanged";
  static readonly DEPUTYWEAPON_CHANGED: string = "deputyweapin_Changed";
  static readonly REVERSE_CHANGED: string = "reverseChanged";
  static readonly PLAYSKILLANIMATE: string = "playSkillAnimate";
  static readonly PLAYSKILLMOVIE: string = "playskillMovie";
  static readonly REMOVESKILLMOVIE: string = "removeSkillMovie";
  static readonly SHOW_MARK: string = "showMark";
  static readonly APPLY_SKILL: string = "applySkill";
  static readonly BUFF_CHANGED: string = "buffChanged";
  static readonly BOX_PICK: string = "boxPick";
  static readonly LOCKANGLE_CHANGE: string = "lockAngleChange";
  static readonly BOMBED: string = "bombed";
  static readonly MAXFORCE_CHANGED: string = "maxforceChanged";
  static readonly PET_MP_CHANGE: string = "petEnergyChange";
  static readonly USE_PET_SKILL: string = "usePetSkill";
  static readonly PET_BEAT: string = "petBeat";
  static readonly IS_CALCFORCE_CHANGE: string = "isCalcForceChange";
  static readonly PETSKILL_ENABLED_CHANGED: string = "petSkillenabledChanged";
  static readonly PETSKILL_USED_FAIL: string = "petSkillUsedFail";
  static readonly PLAY_CONTINUOUS_EFFECT: string = "playContinuousEffect";
  static readonly REMOVE_CONTINUOUS_EFFECT: string = "removeContinuousEffect";
  static readonly MAX_HP_CHANGED: string = "maxHpChanged";

  constructor(param1: string, param2: number = 0, param3: number = 0, ...rest: any[]) {
    param2 = +param2; param3 = +param3;
    super(param1);
    $init(this);
    this._value = param2;
    this._old = param3;
    this._paras = rest;
  }

  get value(): number {
    return this._value;
  }

  get old(): number {
    return this._old;
  }

  get paras(): any[] {
    return this._paras;
  }

}
$class(LivingEvent, "ddt.events.LivingEvent", {
  fields(this: LivingEvent) {
    this._value ??= NaN;
    this._old ??= NaN;
    this._paras ??= null;
  },
  describe: "a:value:Number:readonly;a:old:Number:readonly;a:paras:Array:readonly",
});
