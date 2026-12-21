// Gerado de `room/model/DeputyWeaponInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class DeputyWeaponInfo {
  declare _info: ItemTemplateInfo;
  declare energy: number;
  declare ballId: number;
  declare coolDown: number;
  declare weaponType: number;
  declare name: string;

  constructor(param1: ItemTemplateInfo) {
    $init(this);
    this._info = param1;
    if (this._info) {
      this.energy = Number(this._info.Property4);
      this.ballId = int(this._info.Property1);
      this.coolDown = int(this._info.Property6);
      this.weaponType = int(this._info.Property3);
      this.name = this._info.Name;
    }
  }

  dispose(): void {
    this._info = null;
  }

  getDeputyWeaponIcon(param1: number = 0): DisplayObject {
    param1 |= 0;
    var _loc2_: BagCell = new BagCell(0, this._info);
    if (param1 == 0) {
      return _loc2_.getContent();
    }
    if (param1 == 1) {
      return _loc2_.getSmallContent();
    }
    return null;
  }

  get isShield(): boolean {
    return this._info != null && (this._info.TemplateID == 17003 || this._info.TemplateID == 17004);
  }

  get Pic(): string {
    return this._info.Pic;
  }

  get TemplateID(): number {
    return this._info.TemplateID;
  }

  get Template(): ItemTemplateInfo {
    return this._info;
  }

}
$class(DeputyWeaponInfo, "room.model.DeputyWeaponInfo", {
  fields(this: DeputyWeaponInfo) {
    this._info ??= null;
    this.energy = 110;
    this.ballId ??= 0;
    this.coolDown = 2;
    this.weaponType = 0;
    this.name ??= null;
    this.name = LanguageMgr.GetTranslation("tank.auctionHouse.view.offhand");
  },
  describe: "v:energy:Number;v:ballId:int;v:coolDown:int;v:weaponType:int;v:name:String;a:isShield:Boolean:readonly;a:Pic:String:readonly;a:TemplateID:int:readonly;a:Template:ddt.data.goods::ItemTemplateInfo:readonly",
});
