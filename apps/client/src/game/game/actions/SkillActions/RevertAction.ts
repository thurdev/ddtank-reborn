// Gerado de `game/actions/SkillActions/RevertAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $pre } from "@ddt/flash/as3";
import { SkillAction } from "./SkillAction";
import { GameManager } from "../../GameManager";
import type { PackageIn } from "../../../road7th/comm/PackageIn";
import type { Living } from "../../model/Living";
import type { IAnimate } from "../../animations/IAnimate";

export class RevertAction extends SkillAction {
  declare _pkg: PackageIn;
  declare _src: Living;

  constructor(param1: IAnimate, param2: Living, param3: PackageIn) {
    var $pre__pkg: PackageIn = null;
    $pre__pkg = param3;
    var $pre__src: Living = null;
    $pre__src = param2;
    super(...$pre(new.target, { "_pkg": $pre__pkg, "_src": $pre__src }, [param1]) as [any]);
  }

  finish(): void {
    var _loc5_: Living = null;
    var _loc1_: number = this._pkg.readInt();
    var _loc2_: Living[] = [];
    var _loc3_: number = 0;
    while (_loc3_ < _loc1_) {
      _loc2_.push(GameManager.Instance.Current.findLiving(this._pkg.readInt()));
      _loc3_++;
    }
    var _loc4_: number = this._pkg.readInt();
    for (_loc5_ of $each(_loc2_)) {
      _loc5_.updateBlood(_loc5_.blood + _loc4_, 0, _loc4_);
    }
    super.finish();
  }

}
$class(RevertAction, "game.actions.SkillActions.RevertAction", {
  fields(this: RevertAction) {
    this._pkg ??= null;
    this._src ??= null;
  },
});
