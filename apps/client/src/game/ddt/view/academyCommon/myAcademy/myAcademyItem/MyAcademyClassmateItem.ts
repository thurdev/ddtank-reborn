// Gerado de `ddt/view/academyCommon/myAcademy/myAcademyItem/MyAcademyClassmateItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { MyAcademyMasterItem } from "./MyAcademyMasterItem";
import { Disposeable } from "../../../../../com/pickgliss/ui/core/Disposeable";
import { PositionUtils } from "../../../../utils/PositionUtils";

export class MyAcademyClassmateItem extends MyAcademyMasterItem {
  constructor() {
    super();
  }

  initComponent(): void {
    this._removeBtn.visible = false;
    this._addFriend.visible = true;
    this._stateTxt.visible = true;
    PositionUtils.setPos(this._stateTxt, "academyCommon.myAcademy.MyAcademyClassmateItem.stateTxt");
    PositionUtils.setPos(this._levelIcon, "academyCommon.myAcademy.MyAcademyClassmateItem.levelIcon");
    PositionUtils.setPos(this._sexIcon, "academyCommon.myAcademy.MyAcademyClassmateItem.SexIcon");
    PositionUtils.setPos(this._addFriend, "academyCommon.myAcademy.MyAcademyClassmateItem.addFriend");
  }

}
$class(MyAcademyClassmateItem, "ddt.view.academyCommon.myAcademy.myAcademyItem.MyAcademyClassmateItem", {
  implements: [Disposeable],
});
