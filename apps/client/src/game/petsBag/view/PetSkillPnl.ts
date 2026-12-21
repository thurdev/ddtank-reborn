// Gerado de `petsBag/view/PetSkillPnl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SkillItem } from "./item/SkillItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PetItemEvent } from "../event/PetItemEvent";
import { PetSkill } from "../../pet/date/PetSkill";
import { PetBagController } from "../controller/PetBagController";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ArrowType } from "../../trainer/data/ArrowType";
import type { SimpleTileList } from "../../com/pickgliss/ui/controls/container/SimpleTileList";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { PetSkillTemplateInfo } from "../../pet/date/PetSkillTemplateInfo";

export class PetSkillPnl extends Sprite {
  declare _petSkill: SimpleTileList;
  declare _petSkillScroll: ScrollPanel;
  declare _isWatch: boolean;
  declare _itemInfoVec: any[];
  declare _itemViewVec: SkillItem[];

  constructor(param1: boolean) {
    super();
    $init(this);
    this._isWatch = param1;
    this._itemInfoVec = [];
    this._itemViewVec = [];
    this.creatView();
  }

  creatView(): void {
    if (!this._isWatch) {
      this._petSkillScroll = ComponentFactory.Instance.creatComponentByStylename("petsBag.scrollPanel.petSkillPnl");
      this.addChild(this._petSkillScroll);
      this._petSkill = ComponentFactory.Instance.creatCustomObject("petsBag.simpleTileList.petSkill", [4]);
      this._petSkillScroll.setView(this._petSkill);
    }
    else {
      this._petSkillScroll = ComponentFactory.Instance.creatComponentByStylename("petsBag.scrollPanel.petSkillPnlWatch");
      this.addChild(this._petSkillScroll);
      this._petSkill = ComponentFactory.Instance.creatCustomObject("petsBag.simpleTileList.petSkill", [7]);
      this._petSkillScroll.setView(this._petSkill);
    }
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
    var _loc2_: SkillItem = null;
    _loc2_ = null;
    var _loc4_: PetSkillTemplateInfo = null;
    var _loc1_: number = 0;
    var _loc3_: number = 8;
    for (_loc4_ of $each(this._itemInfoVec)) {
      if (_loc4_) {
        _loc2_ = new SkillItem(_loc4_, _loc1_++, true, this._isWatch);
        _loc2_.DoubleClickEnabled = true;
        _loc2_.iconPos = new Point(2.5, 2.5);
        this._petSkill.addChild(_loc2_);
        this._itemViewVec.push(_loc2_);
      }
    }
    _loc3_ = !!this._isWatch ? int(int(14)) : int(int(8));
    while (_loc1_ < _loc3_) {
      _loc2_ = new SkillItem(null, _loc1_++, true, this._isWatch);
      _loc2_.iconPos = new Point(3, 3);
      _loc2_.mouseChildren = false;
      _loc2_.mouseEnabled = false;
      this._petSkill.addChild(_loc2_);
      this._itemViewVec.push(_loc2_);
    }
    if (!this._isWatch) {
      this.initEvent();
    }
  }

  set scrollVisble(param1: boolean) {
    this._petSkillScroll.vScrollbar.visible = param1;
  }

  removeItems(): void {
    var _loc1_: SkillItem = null;
    this.removeEvent();
    for (_loc1_ of $each(this._itemViewVec)) {
      if (_loc1_) {
        ObjectUtils.disposeObject(_loc1_);
        _loc1_ = null;
      }
    }
    this._itemViewVec.splice(0, this._itemViewVec.length);
  }

  initEvent(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._itemViewVec.length) {
      this._itemViewVec[_loc1_].addEventListener(PetItemEvent.ITEM_CLICK, $m(this, "__skillItemClick"));
      _loc1_++;
    }
  }

  removeEvent(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._itemViewVec.length) {
      this._itemViewVec[_loc1_].removeEventListener(PetItemEvent.ITEM_CLICK, $m(this, "__skillItemClick"));
      _loc1_++;
    }
  }

  __skillItemClick(param1: PetItemEvent): void {
    if (this._isWatch) {
      return;
    }
    var _loc2_: PetSkill = $as(($as(param1.data, SkillItem)).info, PetSkill);
    if (_loc2_ && PetBagController.instance().petModel.currentPetInfo) {
      SocketManager.Instance.out.sendEquipPetSkill(PetBagController.instance().petModel.currentPetInfo.Place, _loc2_.ID, PetBagController.instance().getEquipdSkillIndex());
      if (PetBagController.instance().petModel.petGuildeOptionOnOff.get(ArrowType.CHOOSE_PET_SKILL) > 0) {
        PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.CHOOSE_PET_SKILL);
        PetBagController.instance().petModel.petGuildeOptionOnOff.set(ArrowType.CHOOSE_PET_SKILL, 0);
      }
    }
  }

  dispose(): void {
    this.removeEvent();
    this.removeItems();
    ObjectUtils.disposeObject(this._petSkill);
    this._petSkill = null;
    ObjectUtils.disposeObject(this._petSkillScroll);
    this._petSkillScroll = null;
    this._itemInfoVec = null;
    this._itemViewVec = null;
    ObjectUtils.disposeAllChildren(this);
  }

}
$class(PetSkillPnl, "petsBag.view.PetSkillPnl", {
  implements: [Disposeable],
  fields(this: PetSkillPnl) {
    this._petSkill ??= null;
    this._petSkillScroll ??= null;
    this._isWatch = false;
    this._itemInfoVec ??= null;
    this._itemViewVec ??= null;
  },
  describe: "a:itemInfo:Array:writeonly;a:scrollVisble:Boolean:writeonly",
});
