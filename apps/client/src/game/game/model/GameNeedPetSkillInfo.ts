// Gerado de `game/model/GameNeedPetSkillInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";

export class GameNeedPetSkillInfo {
  declare _pic: string;
  declare _effect: string;

  constructor() {
    $init(this);
  }

  get pic(): string {
    return this._pic;
  }

  set pic(param1: string) {
    this._pic = param1;
  }

  get effect(): string {
    return this._effect;
  }

  set effect(param1: string) {
    this._effect = param1;
  }

  get effectClassLink(): string {
    return "asset.game.skill.effect." + this.effect;
  }

  startLoad(): void {
    if (!this.effect) {
      return;
    }
    LoaderManager.Instance.creatAndStartLoad(PathManager.solvePetSkillEffect(this.effect), BaseLoader.MODULE_LOADER);
  }

}
$class(GameNeedPetSkillInfo, "game.model.GameNeedPetSkillInfo", {
  fields(this: GameNeedPetSkillInfo) {
    this._pic ??= null;
    this._effect ??= null;
  },
  describe: "a:pic:String:readwrite;a:effect:String:readwrite;a:effectClassLink:String:readonly",
});
