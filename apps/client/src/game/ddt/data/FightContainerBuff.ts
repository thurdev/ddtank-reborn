// Gerado de `ddt/data/FightContainerBuff.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each } from "@ddt/flash/as3";
import { FightBuffInfo } from "./FightBuffInfo";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { BuffType } from "./BuffType";
import { BuffInfo } from "./BuffInfo";
import { BuffTipInfo } from "../view/tips/BuffTipInfo";
import { LanguageMgr } from "../manager/LanguageMgr";
import { PlayerManager } from "../manager/PlayerManager";

export class FightContainerBuff extends FightBuffInfo {
  declare _buffs: FightBuffInfo[];

  constructor(param1: number) {
    param1 |= 0;
    super(param1);
    this.type = BuffType.Container;
  }

  addPayBuff(param1: FightBuffInfo): void {
    this._buffs.push(param1);
  }

  get tipData(): any {
    var _loc3_: BuffInfo = null;
    var _loc4_: FightBuffInfo = null;
    var _loc1_: BuffTipInfo = new BuffTipInfo();
    _loc1_.isActive = true;
    _loc1_.describe = LanguageMgr.GetTranslation("tank.view.buff.PayBuff.Note");
    _loc1_.name = LanguageMgr.GetTranslation("tank.view.buff.PayBuff.Name");
    _loc1_.isFree = false;
    var _loc2_: BuffInfo[] = [];
    for (_loc4_ of $each(this._buffs)) {
      if (_loc4_.isSelf) {
        _loc3_ = PlayerManager.Instance.Self.getBuff(_loc4_.id);
        _loc3_.calculatePayBuffValidDay();
      }
      else {
        _loc3_ = new BuffInfo(_loc4_.id);
        _loc3_.day = _loc4_.data;
        _loc3_.isSelf = false;
      }
      _loc2_.push(_loc3_);
    }
    _loc1_.linkBuffs = _loc2_;
    return _loc1_;
  }

  dispose(): void {
    this._buffs.length = 0;
  }

}
$class(FightContainerBuff, "ddt.data.FightContainerBuff", {
  implements: [Disposeable],
  fields(this: FightContainerBuff) {
    this._buffs ??= null;
    this._buffs = [];
  },
  describe: "a:tipData:Object:readonly",
});
