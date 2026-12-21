// Gerado de `fightLib/script/FightLibGuideScripit.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m } from "@ddt/flash/as3";
import { BaseScript } from "./BaseScript";
import { FightLibManager } from "../../ddt/manager/FightLibManager";
import { PopupHFrameCommand } from "../command/PopupHFrameCommand";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { WaittingCommand } from "../command/WaittingCommand";
import { ImmediateCommand } from "../command/ImmediateCommand";

export class FightLibGuideScripit extends BaseScript {
  constructor(param1: any) {
    super(param1);
  }

  firstEnterFrameClose(): void {
    if (FightLibManager.Instance.script && $is(FightLibManager.Instance.script, FightLibGuideScripit)) {
      FightLibManager.Instance.script.next();
    }
  }

  initializeScript(): void {
    var _loc1_: PopupHFrameCommand = new PopupHFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.FightLibGuideScripit.welcome"), LanguageMgr.GetTranslation("ok"), $m(this, "firstEnterFrameClose"));
    this._commonds.push(_loc1_);
    var _loc2_: WaittingCommand = new WaittingCommand(null);
    _loc2_.excuteFunArr.push($as(this._host.showGuide1, "Function"));
    var _loc3_: WaittingCommand = new WaittingCommand(null);
    _loc3_.excuteFunArr.push($as(this._host.showGuide2, "Function"));
    var _loc4_: ImmediateCommand = new ImmediateCommand();
    _loc4_.excuteFunArr.push($as(this._host.hideGuide, "Function"));
    this._commonds.push(_loc2_);
    this._commonds.push(_loc3_);
    this._commonds.push(_loc4_);
    super.initializeScript();
  }

}
$class(FightLibGuideScripit, "fightLib.script.FightLibGuideScripit");
