// Gerado de `farm/viewx/newPet/PetSkillItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { SkillItem } from "../../../petsBag/view/item/SkillItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Shape } from "@ddt/flash/display/Shape";
import { PathManager } from "../../../ddt/manager/PathManager";
import { BitmapLoaderProxy } from "../../../ddt/display/BitmapLoaderProxy";
import type { PetSkillTemplateInfo } from "../../../pet/date/PetSkillTemplateInfo";

export class PetSkillItem extends SkillItem {
  constructor(param1: PetSkillTemplateInfo, param2: number) {
    param2 |= 0;
    super(param1, param2, false, false);
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatCustomObject("farm.skillItemBG");
    this.addChild(this._bg);
    this.tipDirctions = "5,2,7,1,6,4";
    this.tipGapH = 20;
    this.tipGapV = 20;
    this.graphics.beginFill(16711680, 0);
    this.graphics.drawCircle(17.5, 17.5, 17);
    this.graphics.endFill();
    this._mask = new Shape();
    this._mask.graphics.beginFill(16711680, 0);
    this._mask.graphics.drawCircle(17.5, 17.5, 17);
    this._mask.graphics.endFill();
    this._mask.visible = !this._canDrag;
    this.buttonMode = true;
    if (this._info) {
      this._skillIcon = new BitmapLoaderProxy(PathManager.solveSkillPicUrl(this._info.Pic));
      this.addChild(this._skillIcon);
      this.updateSize();
    }
  }

  updateSize(): void {
    if (this._skillIcon) {
      this._skillIcon.x = this._iconPos.x;
      this._skillIcon.y = this._iconPos.y;
      this._skillIcon.scaleX = this._skillIcon.scaleY = SkillItem.ZOOMVALUE;
    }
  }

  initEvent(): void {
  }

  removeEvent(): void {
  }

}
$class(PetSkillItem, "farm.viewx.newPet.PetSkillItem");
