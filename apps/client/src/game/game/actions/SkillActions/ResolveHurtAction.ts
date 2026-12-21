// Gerado de `game/actions/SkillActions/ResolveHurtAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $pre } from "@ddt/flash/as3";
import { SkillAction } from "./SkillAction";
import { Player } from "../../model/Player";
import { GameManager } from "../../GameManager";
import { MirariEffectIconManager } from "../../view/effects/MirariEffectIconManager";
import { MirariType } from "../../objects/MirariType";
import type { PackageIn } from "../../../road7th/comm/PackageIn";
import type { Living } from "../../model/Living";
import type { IAnimate } from "../../animations/IAnimate";

export class ResolveHurtAction extends SkillAction {
  declare _pkg: PackageIn;
  declare _scr: Living;

  constructor(param1: IAnimate, param2: Living, param3: PackageIn) {
    var $pre__pkg: PackageIn = null;
    $pre__pkg = param3;
    var $pre__scr: Living = null;
    $pre__scr = param2;
    super(...$pre(new.target, { "_pkg": $pre__pkg, "_scr": $pre__scr }, [param1]) as [any]);
  }

  finish(): void {
    var _loc2_: Player = null;
    var _loc5_: Living = null;
    var _loc1_: number = this._pkg.readInt();
    var _loc4_: number = 0;
    while (_loc4_ < _loc1_) {
      _loc5_ = GameManager.Instance.Current.findLiving(this._pkg.readInt());
      if (_loc5_.isPlayer() && _loc5_.isLiving) {
        _loc2_ = (_loc5_ as Player);
        _loc2_.handleMirariEffect(MirariEffectIconManager.getInstance().createEffectIcon(MirariType.ResolveHurt));
      }
      _loc4_++;
    }
    _loc2_ = (this._scr as Player);
    _loc2_.handleMirariEffect(MirariEffectIconManager.getInstance().createEffectIcon(MirariType.ResolveHurt));
    super.finish();
  }

}
$class(ResolveHurtAction, "game.actions.SkillActions.ResolveHurtAction", {
  fields(this: ResolveHurtAction) {
    this._pkg ??= null;
    this._scr ??= null;
  },
});
