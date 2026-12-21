// Gerado de `game/view/prop/WeaponPropCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PropCell } from "./PropCell";
import { EquipType } from "../../../ddt/data/EquipType";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { PropInfo } from "../../../ddt/data/PropInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class WeaponPropCell extends PropCell {
  declare _countField: FilterFrameText;

  constructor(param1: string, param2: number) {
    param2 |= 0;
    super(param1, param2);
  }

  static creatDeputyWeaponIcon(param1: number): Bitmap {
    param1 |= 0;
    switch (param1) {
      case EquipType.Angle:
        return ComponentFactory.Instance.creatBitmap("game.crazyTank.view.Prop29Asset");
      case EquipType.TrueAngle:
        return ComponentFactory.Instance.creatBitmap("game.crazyTank.view.Prop30Asset");
      case EquipType.ExllenceAngle:
        return ComponentFactory.Instance.creatBitmap("game.crazyTank.view.Prop35Asset");
      case EquipType.FlyAngle:
        return ComponentFactory.Instance.creatBitmap("game.crazyTank.view.Prop36Asset");
      case EquipType.TrueShield:
        return ComponentFactory.Instance.creatBitmap("game.crazyTank.view.Prop31Asset");
      case EquipType.ExcellentShield:
        return ComponentFactory.Instance.creatBitmap("game.crazyTank.view.Prop32Asset");
      case 17006:
        return ComponentFactory.Instance.creatBitmap("game.crazyTank.view.Prop42Asset");
      case 17012:
        return ComponentFactory.Instance.creatBitmap("game.crazyTank.view.Prop17012Asset");
      case 17013:
        return ComponentFactory.Instance.creatBitmap("game.crazyTank.view.Prop17013Asset");
      default:
        return null;
    }
  }

  setPossiton(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    super.setPossiton(param1, param2);
    this.x = this._x;
    this.y = this._y;
  }

  drawLayer(): void {
  }

  configUI(): void {
    super.configUI();
    this._countField = ComponentFactory.Instance.creatComponentByStylename("game.PropCell.CountField");
    this.addChild(this._countField);
  }

  setCount(param1: number): void {
    param1 |= 0;
    this._countField.text = param1.toString();
    this._countField.x = this._back.width - this._countField.width;
    this._countField.y = this._back.height - this._countField.height;
  }

  set info(param1: PropInfo) {
    var _loc2_: DisplayObject = null;
    _loc2_ = null;
    var _loc3_: Bitmap = null;
    ShowTipManager.Instance.removeTip(this);
    this._info = param1;
    _loc2_ = this._asset;
    if (this._info != null) {
      if (this._info.Template.CategoryID != EquipType.OFFHAND && this._info.Template.CategoryID != EquipType.TEMP_OFFHAND) {
        _loc3_ = ComponentFactory.Instance.creatBitmap("game.crazyTank.view.Prop" + this._info.Template.Pic + "Asset");
      }
      else {
        _loc3_ = WeaponPropCell.creatDeputyWeaponIcon(this._info.TemplateID);
      }
      if (_loc3_) {
        _loc3_.smoothing = true;
        _loc3_.x = _loc3_.y = 3;
        _loc3_.width = _loc3_.height = 32;
        this.addChildAt(_loc3_, this.getChildIndex(this._fore));
      }
      this._asset = _loc3_;
      this._tipInfo.info = this._info.Template;
      this._tipInfo.shortcutKey = this._shortcutKey;
      ShowTipManager.Instance.addTip(this);
      this.buttonMode = true;
    }
    else {
      this.buttonMode = false;
    }
    if (_loc2_ != null) {
      ObjectUtils.disposeObject(_loc2_);
    }
    this._countField.visible = this._info != null || this._asset != null;
  }

  useProp(): void {
    if (this._info || this._asset) {
      this.dispatchEvent(new MouseEvent(MouseEvent.CLICK));
    }
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._countField);
    this._countField = null;
    super.dispose();
  }

  get info(): any { return super.info; }
}
$class(WeaponPropCell, "game.view.prop.WeaponPropCell", {
  fields(this: WeaponPropCell) {
    this._countField ??= null;
  },
  describe: "a:info:ddt.data::PropInfo:writeonly",
});
