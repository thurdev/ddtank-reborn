// Gerado de `ddt/data/FightBuffInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { LanguageMgr } from "../manager/LanguageMgr";
import { GameManager } from "../../game/GameManager";
import { BuffType } from "./BuffType";
import { ModuleLoader } from "../../com/pickgliss/loader/ModuleLoader";
import type { GameInfo } from "../../game/model/GameInfo";
import type { Living } from "../../game/model/Living";

export class FightBuffInfo {
  declare id: number;
  declare displayid: number;
  declare type: number;
  declare _sigh: number;
  declare buffPic: string;
  declare buffEffect: string;
  declare buffName: string;
  declare name: string;
  declare description: string;
  declare priority: number;
  declare _data: number;
  declare _level: number;
  declare Count: number;
  declare isSelf: boolean;

  static readonly DEFUALT_EFFECT: string = "asset.game.AttackEffect2";

  constructor(param1: number) {
    param1 |= 0;
    $init(this);
    this.id = param1;
    this.name = LanguageMgr.GetTranslation("tank.game.BuffName" + this.id);
  }

  get data(): number {
    return this._data;
  }

  set data(param1: number) {
    param1 |= 0;
    var _loc2_: GameInfo = null;
    this._data = param1;
    this.description = LanguageMgr.GetTranslation("tank.game.BuffTip" + this.id, this._data);
    if (this.id == 243 || this.id == 244 || this.id == 245 || this.id == 246) {
      _loc2_ = GameManager.Instance.Current;
      if (_loc2_.mapIndex == 1214 || _loc2_.mapIndex == 1215 || _loc2_.mapIndex == 1216 || _loc2_.mapIndex == 1217) {
        this.description = LanguageMgr.GetTranslation("tank.game.BuffTip" + this.id + "1", this._data);
      }
    }
  }

  execute(param1: Living): void {
    if (this.type == BuffType.PET_BUFF) {
      if (this.buffEffect) {
        if (ModuleLoader.hasDefinition("asset.game.skill.effect." + this.buffEffect)) {
          param1.showBuffEffect("asset.game.skill.effect." + this.buffEffect, this.id);
        }
        else {
          param1.showBuffEffect(FightBuffInfo.DEFUALT_EFFECT, this.id);
        }
      }
    }
    else {
      switch (this.id) {
        case BuffType.LockAngel:
          param1.isLockAngle = true;
      }
    }
  }

  unExecute(param1: Living): void {
    if (this.type == BuffType.PET_BUFF) {
      if (this.buffEffect) {
        param1.removeBuffEffect(this.id);
      }
    }
    else {
      switch (this.id) {
        case BuffType.LockAngel:
          param1.isLockAngle = false;
      }
    }
  }

}
$class(FightBuffInfo, "ddt.data.FightBuffInfo", {
  fields(this: FightBuffInfo) {
    this.id ??= 0;
    this.displayid = 0;
    this.type ??= 0;
    this._sigh = -1;
    this.buffPic = "";
    this.buffEffect = "";
    this.buffName = "FightBuffInfo";
    this.name = "FightBuffInfo";
    this.description = "unkown buff";
    this.priority = 0.0;
    this._data ??= 0;
    this._level ??= 0;
    this.Count = 1;
    this.isSelf ??= false;
  },
  describe: "v:id:int;v:displayid:int;v:type:int;v:buffPic:String;v:buffEffect:String;v:buffName:String;v:name:String;v:description:String;v:priority:Number;v:Count:int;v:isSelf:Boolean;a:data:int:readwrite",
});
