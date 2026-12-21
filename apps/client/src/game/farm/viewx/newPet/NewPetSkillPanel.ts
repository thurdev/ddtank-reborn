// Gerado de `farm/viewx/newPet/NewPetSkillPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { PetSkillItem } from "./PetSkillItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import type { PetSkillTemplateInfo } from "../../../pet/date/PetSkillTemplateInfo";
import type { SkillItem } from "../../../petsBag/view/item/SkillItem";

export class NewPetSkillPanel extends Sprite {
  declare _petSkill: SimpleTileList;
  declare _petSkillScroll: ScrollPanel;
  declare _itemInfoVec: any[];
  declare _itemViewVec: PetSkillItem[];

  constructor() {
    super();
    $init(this);
    this._itemInfoVec = [];
    this._itemViewVec = [];
    this.creatView();
  }

  creatView(): void {
    this._petSkillScroll = ComponentFactory.Instance.creatComponentByStylename("farm.scrollPanel.petSkillPnl");
    this.addChild(this._petSkillScroll);
    this._petSkill = ComponentFactory.Instance.creatCustomObject("farm.simpleTileList.petSkill", [4]);
    this._petSkillScroll.setView(this._petSkill);
  }

  set itemInfo(param1: any[]) {
    this._itemInfoVec = param1;
    this._itemInfoVec.sortOn("ID", Array.NUMERIC);
    this.update();
  }

  update(): void {
    this.removeItems();
    this.creatItems();
  }

  creatItems(): void {
    var _loc2_: PetSkillItem = null;
    _loc2_ = null;
    var _loc4_: PetSkillTemplateInfo = null;
    var _loc1_: number = 0;
    var _loc3_: number = 8;
    for (_loc4_ of $each(this._itemInfoVec)) {
      if (_loc4_) {
        _loc2_ = new PetSkillItem(_loc4_, _loc1_++);
        _loc2_.DoubleClickEnabled = true;
        _loc2_.iconPos = new Point(2.5, 2.5);
        this._petSkill.addChild(_loc2_);
        this._itemViewVec.push(_loc2_);
      }
    }
    _loc3_ = 8;
    while (_loc1_ < _loc3_) {
      _loc2_ = new PetSkillItem(null, _loc1_++);
      _loc2_.iconPos = new Point(3, 3);
      _loc2_.mouseChildren = false;
      _loc2_.mouseEnabled = false;
      this._petSkill.addChild(_loc2_);
      this._itemViewVec.push(_loc2_);
    }
  }

  set scrollVisble(param1: boolean) {
    this._petSkillScroll.vScrollbar.visible = param1;
  }

  removeItems(): void {
    var _loc1_: SkillItem = null;
    for (_loc1_ of $each(this._itemViewVec)) {
      if (_loc1_) {
        ObjectUtils.disposeObject(_loc1_);
        _loc1_ = null;
      }
    }
    this._itemViewVec.splice(0, this._itemViewVec.length);
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._petSkill);
    this._petSkill = null;
    ObjectUtils.disposeObject(this._petSkillScroll);
    this._petSkillScroll = null;
    this._itemInfoVec = null;
    this._itemViewVec = null;
    ObjectUtils.disposeAllChildren(this);
  }

}
$class(NewPetSkillPanel, "farm.viewx.newPet.NewPetSkillPanel", {
  implements: [Disposeable],
  fields(this: NewPetSkillPanel) {
    this._petSkill ??= null;
    this._petSkillScroll ??= null;
    this._itemInfoVec ??= null;
    this._itemViewVec ??= null;
  },
  describe: "a:itemInfo:Array:writeonly;a:scrollVisble:Boolean:writeonly",
});
