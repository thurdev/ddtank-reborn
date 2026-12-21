// Gerado de `game/view/prop/PetSkillCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PropCell } from "./PropCell";
import { BitmapLoaderProxy } from "../../../ddt/display/BitmapLoaderProxy";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { PathManager } from "../../../ddt/manager/PathManager";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ToolPropInfo } from "../../../ddt/view/tips/ToolPropInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { PetSkill } from "../../../pet/date/PetSkill";

export class PetSkillCell extends PropCell {
  declare _skill: PetSkill;
  declare _turnNum: number;
  declare _skillPic: BitmapLoaderProxy;
  declare _lockBg: Bitmap;
  declare _normHeight: number;
  declare _normWidth: number;
  declare _skillPicWidth: number;
  declare _skillPicHeight: number;

  constructor(param1: string = null, param2: number = -1, param3: boolean = false, param4: number = 0, param5: number = 0) {
    param2 |= 0; param4 = +param4; param5 = +param5;
    super(param1, param2, param3);
    this.setGrayFilter();
    this._normWidth = param4;
    this._normHeight = param5;
  }

  get tipStyle(): string {
    return "ddt.view.tips.PetSkillCellTip";
  }

  get tipData(): any {
    return this._skill;
  }

  creteSkillCell(param1: PetSkill, param2: boolean = false): void {
    ShowTipManager.Instance.removeTip(this);
    this._skill = param1;
    if (this._skill != null) {
      this._skillPic = new BitmapLoaderProxy(PathManager.solveSkillPicUrl(this._skill.Pic), new Rectangle(0, 0, this._skillPicWidth, this._skillPicHeight));
      this.addChild(this._skillPic);
      ShowTipManager.Instance.addTip(this);
      this._turnNum = this._skill.ColdDown;
      this.buttonMode = true;
    }
    else {
      this._fore = this._bitmapMgr.creatBitmapShape("asset.game.petSkillBarCellBg", null, false, true);
      this.addChild(this._fore);
      this.buttonMode = false;
      this._tipInfo = null;
    }
    if (param2) {
      this.drawLockBg();
    }
    this.shortcutKeyConfigUI();
    this.positionAdjust();
  }

  positionAdjust(): void {
    if (this._skillPic) {
      if (this._normWidth > 0) {
        this._skillPic.x = (this._normWidth - this._skillPicWidth) / 2;
      }
      if (this._normHeight > 0) {
        this._skillPic.y = (this._normHeight - this._skillPicHeight) / 2;
      }
    }
    if (this._shortcutKeyShape && this._skillPic) {
      this._shortcutKeyShape.x = this._skillPic.x;
      this._shortcutKeyShape.y = this._skillPic.y;
    }
    if (this._fore) {
      if (this._normWidth > 0) {
        this._fore.x = (this._normWidth - this._skillPicWidth) / 2;
      }
      if (this._normHeight > 0) {
        this._fore.y = (this._normHeight - this._skillPicHeight) / 2;
      }
    }
  }

  drawLockBg(): void {
    if (!this._skill && !this._lockBg) {
      this._lockBg = ComponentFactory.Instance.creatBitmap("asset.game.petSkillLockBg");
      this.addChild(this._lockBg);
    }
  }

  configUI(): void {
    this._tipInfo = new ToolPropInfo();
    this._tipInfo.showThew = true;
  }

  shortcutKeyConfigUI(): void {
    if (this._shortcutKey != null && this._shortcutKeyShape == null) {
      if (this._skill && this._skill.isActiveSkill || !this._skill) {
        this._shortcutKeyShape = ComponentFactory.Instance.creatBitmap("asset.game.prop.ShortcutKey" + this._shortcutKey);
        (this._shortcutKeyShape as Bitmap).smoothing = true;
        this._shortcutKeyShape.y = -2;
        this.addChild(this._shortcutKeyShape);
        this.drawLayer();
      }
      else {
        this._shortcutKey = null;
      }
    }
  }

  get skillInfo(): PetSkill {
    return this._skill;
  }

  get isEnabled(): boolean {
    if (this._skill && this._skill.isActiveSkill) {
      return true;
    }
    return false;
  }

  dispose(): void {
    super.dispose();
    if (this._lockBg) {
      ObjectUtils.disposeObject(this._lockBg);
    }
    this._lockBg = null;
    ObjectUtils.disposeObject(this._skillPic);
    this._skillPic = null;
    this._skill = null;
  }

  get turnNum(): number {
    return this._turnNum;
  }

  set turnNum(param1: number) {
    param1 |= 0;
    this._turnNum = param1;
  }

  set tipStyle(value: any) { super.tipStyle = value; }
  set tipData(value: any) { super.tipData = value; }
}
$class(PetSkillCell, "game.view.prop.PetSkillCell", {
  fields(this: PetSkillCell) {
    this._skill ??= null;
    this._turnNum = 0;
    this._skillPic ??= null;
    this._lockBg ??= null;
    this._normHeight ??= NaN;
    this._normWidth ??= NaN;
    this._skillPicWidth = 33;
    this._skillPicHeight = 33;
  },
  describe: "a:tipStyle:String:readonly;a:tipData:Object:readonly;a:skillInfo:pet.date::PetSkill:readonly;a:isEnabled:Boolean:readonly;a:turnNum:int:readwrite",
});
