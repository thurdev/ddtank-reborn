// Gerado de `game/actions/pet/PetBeatAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $is, $m, $pre, int } from "@ddt/flash/as3";
import { BaseAction } from "../BaseAction";
import { Point } from "@ddt/flash/geom/Point";
import { Player } from "../../model/Player";
import type { GamePet } from "../../objects/GamePet";
import type { GamePlayer } from "../../objects/GamePlayer";
import type { Living } from "../../model/Living";

export class PetBeatAction extends BaseAction {
  declare _pet: GamePet;
  declare _act: string;
  declare _pt: Point;
  declare _targets: any[];
  declare _master: GamePlayer;
  declare _updated: boolean;

  constructor(param1: GamePet, param2: GamePlayer, param3: string, param4: Point, param5: any[]) {
    var $pre__pet: GamePet = null;
    $pre__pet = param1;
    var $pre__act: string = null;
    $pre__act = param3;
    var $pre__pt: Point = null;
    $pre__pt = param4;
    var $pre__targets: any[] = null;
    $pre__targets = param5;
    var $pre__master: GamePlayer = null;
    $pre__master = param2;
    super(...$pre(new.target, { "_pet": $pre__pet, "_act": $pre__act, "_pt": $pre__pt, "_targets": $pre__targets, "_master": $pre__master }, []) as []);
  }

  prepare(): void {
    super.prepare();
    if (this._pet == null || this._pet.info == null) {
      this.finish();
      return;
    }
    this._pet.show();
    this._pet.info.pos = this._pt;
    this._pet.map.setCenter(this._pt.x, this._pt.y, true);
    this._pet.map.bringToFront(this._pet.info);
    this._pet.actionMovie.doAction(this._act, $m(this, "updateHp"));
  }

  updateHp(): void {
    var _loc1_: any = null;
    var _loc2_: Living = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    if (this._pet == null || this._pet.info == null || this._master == null || this._master.info == null) {
      this.finish();
      return;
    }
    if (!this._updated) {
      for (_loc1_ of $each(this._targets)) {
        _loc2_ = _loc1_.target;
        _loc3_ = int(_loc1_.hp);
        _loc4_ = int(_loc1_.dam);
        _loc5_ = int(_loc1_.dander);
        _loc2_.updateBlood(_loc3_, 3, _loc4_);
        if ($is(_loc2_, Player)) {
          (_loc2_ as Player).dander = _loc5_;
        }
      }
      this._updated = true;
      this._isFinished = true;
      if (this._pet) {
        this._pet.hide();
      }
    }
  }

  cancel(): void {
    var _loc1_: any = null;
    var _loc2_: Living = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    if (this._pet == null || this._pet.info == null || this._master == null || this._master.info == null) {
      this.finish();
      return;
    }
    if (!this._updated) {
      for (_loc1_ of $each(this._targets)) {
        _loc2_ = _loc1_.target;
        _loc3_ = int(_loc1_.hp);
        _loc4_ = int(_loc1_.dam);
        _loc5_ = int(_loc1_.dander);
        _loc2_.updateBlood(_loc3_, 3, _loc4_);
        if ($is(_loc2_, Player)) {
          (_loc2_ as Player).dander = _loc5_;
        }
      }
      this._pet.info.pos = this._master.info.pos;
      this._updated = true;
    }
  }

  finish(): void {
    this._pet = null;
    this._targets = null;
    this._master = null;
    this._isFinished = true;
  }

  executeAtOnce(): void {
    this.cancel();
  }

  execute(): void {
    if (this._pet == null || this._pet.info == null || this._master == null || this._master.info == null) {
      this.finish();
      return;
    }
    if (this._updated && Point.distance(this._pet.info.pos, this._master.info.pos) < 1) {
      this.finish();
    }
  }

}
$class(PetBeatAction, "game.actions.pet.PetBeatAction", {
  fields(this: PetBeatAction) {
    this._pet ??= null;
    this._act ??= null;
    this._pt ??= null;
    this._targets ??= null;
    this._master ??= null;
    this._updated = false;
  },
});
