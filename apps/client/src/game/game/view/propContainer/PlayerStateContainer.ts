// Gerado de `game/view/propContainer/PlayerStateContainer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { PetSkillManager } from "../../../ddt/manager/PetSkillManager";
import { PathManager } from "../../../ddt/manager/PathManager";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { BitmapLoaderProxy } from "../../../ddt/display/BitmapLoaderProxy";
import { ItemCellView } from "../../../bagAndInfo/bag/ItemCellView";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { EquipType } from "../../../ddt/data/EquipType";
import { PropItemView } from "../../../ddt/view/PropItemView";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { TurnedLiving } from "../../model/TurnedLiving";
import type { PetSkillTemplateInfo } from "../../../pet/date/PetSkillTemplateInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class PlayerStateContainer extends SimpleTileList {
  declare _info: TurnedLiving;

  constructor(param1: number = 10) {
    param1 = +param1;
    super(param1);
    this.hSpace = 6;
    this.vSpace = 4;
    this.mouseEnabled = false;
    this.mouseChildren = false;
  }

  get info(): TurnedLiving {
    return this._info;
  }

  set info(param1: TurnedLiving) {
    if (this._info) {
      this._info.removeEventListener(LivingEvent.ADD_STATE, $m(this, "__addingState"));
      this._info.removeEventListener(LivingEvent.USE_PET_SKILL, $m(this, "__usePetSkill"));
    }
    this._info = param1;
    if (this._info) {
      this._info.addEventListener(LivingEvent.ADD_STATE, $m(this, "__addingState"));
      this._info.addEventListener(LivingEvent.USE_PET_SKILL, $m(this, "__usePetSkill"));
    }
  }

  __usePetSkill(param1: LivingEvent): void {
    this.visible = true;
    if (!this._info.isLiving) {
      this.visible = false;
      return;
    }
    var _loc2_: PetSkillTemplateInfo = PetSkillManager.getSkillByID(param1.value);
    if (_loc2_ && _loc2_.isActiveSkill) {
      this.addChild(new ItemCellView(0, new BitmapLoaderProxy(PathManager.solveSkillPicUrl(_loc2_.Pic), new Rectangle(0, 0, 40, 40))));
    }
  }

  __addingState(param1: LivingEvent): void {
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: DisplayObject = null;
    var _loc4_: Bitmap = null;
    if (this.visible == false) {
      this.visible = true;
    }
    if (!this._info.isLiving) {
      this.visible = false;
      return;
    }
    if (param1.value > 0) {
      _loc2_ = new InventoryItemInfo();
      _loc2_.TemplateID = int(param1.value);
      ItemManager.fill(_loc2_);
      if (_loc2_.CategoryID != EquipType.OFFHAND && _loc2_.CategoryID != EquipType.TEMP_OFFHAND) {
        this.addChild(new ItemCellView(0, PropItemView.createView(_loc2_.Pic, 40, 40)));
      }
      else {
        _loc3_ = PlayerManager.Instance.getDeputyWeaponIcon(_loc2_, 1);
        this.addChild(new ItemCellView(0, _loc3_));
      }
    }
    else if (param1.value == -1) {
      _loc4_ = ComponentFactory.Instance.creatBitmap("game.crazyTank.view.specialKillAsset");
      _loc4_.width = 40;
      _loc4_.height = 40;
      this.addChild(new ItemCellView(0, _loc4_));
    }
    else if (param1.value == -2) {
      this.addChild(new ItemCellView(0, PropItemView.createView(param1.paras[0], 40, 40)));
    }
  }

  dispose(): void {
    super.dispose();
    this.info = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PlayerStateContainer, "game.view.propContainer.PlayerStateContainer", {
  fields(this: PlayerStateContainer) {
    this._info ??= null;
  },
  describe: "a:info:game.model::TurnedLiving:readwrite",
});
