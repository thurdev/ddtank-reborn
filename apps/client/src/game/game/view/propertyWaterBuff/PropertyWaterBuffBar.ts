// Gerado de `game/view/propertyWaterBuff/PropertyWaterBuffBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { EquipType } from "../../../ddt/data/EquipType";
import { UICreatShortcut } from "../../../com/pickgliss/ui/UICreatShortcut";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { HBox } from "../../../com/pickgliss/ui/controls/container/HBox";
import type { PropertyWaterBuffIcon } from "./PropertyWaterBuffIcon";
import type { BuffInfo } from "../../../ddt/data/BuffInfo";

export class PropertyWaterBuffBar extends Sprite {
  declare _container: HBox;
  declare _buffList: DictionaryData;
  declare _iconList: PropertyWaterBuffIcon[];

  constructor() {
    super();
    $init(this);
    this.init();
  }

  static getPropertyWaterBuffList(param1: DictionaryData): DictionaryData {
    var _loc3_: BuffInfo = null;
    var _loc2_: DictionaryData = new DictionaryData();
    for (_loc3_ of $each(param1)) {
      if (EquipType.isPropertyWater(_loc3_.buffItemInfo)) {
        _loc2_.add(_loc3_.Type, _loc3_);
      }
    }
    return _loc2_;
  }

  init(): void {
    this._container = UICreatShortcut.creatAndAdd("game.view.propertyWaterBuffBer", this);
    this._buffList = PropertyWaterBuffBar.getPropertyWaterBuffList(PlayerManager.Instance.Self.buffInfo);
    this.createIconList();
  }

  createIconList(): void {
    var _loc1_: BuffInfo = null;
    var _loc2_: PropertyWaterBuffIcon = null;
    this._iconList = [];
    for (_loc1_ of $each(this._buffList)) {
      _loc2_ = ComponentFactory.Instance.creat("game.view.propertyWaterBuff.propertyWaterBuffIcon", [_loc1_]);
      this._iconList.push(_loc2_);
      this._container.addChild(_loc2_);
    }
  }

  disposeIconList(): void {
    var _loc1_: PropertyWaterBuffIcon = null;
    for (_loc1_ of $each(this._iconList)) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = null;
    }
  }

  dispose(): void {
    this.disposeIconList();
    ObjectUtils.disposeObject(this._container);
    this._container = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PropertyWaterBuffBar, "game.view.propertyWaterBuff.PropertyWaterBuffBar", {
  implements: [Disposeable],
  fields(this: PropertyWaterBuffBar) {
    this._container ??= null;
    this._buffList ??= null;
    this._iconList ??= null;
  },
});
