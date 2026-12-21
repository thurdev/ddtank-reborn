// Gerado de `exitPrompt/ExitButtonItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Component } from "../com/pickgliss/ui/core/Component";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../com/pickgliss/ui/controls/BaseButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ExitButtonItem extends Component {
  declare _bt: BaseButton;
  declare _bullet: Bitmap;
  declare _fontBg: Bitmap;
  declare fontBgBgUrl: string;
  declare coord: string;

  constructor() {
    super();
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    var _loc1_: any[] = this.coord.split(/,/g);
    if (!this._bt) {
      this._bt = ComponentFactory.Instance.creat("ExitPromptFrame.MissionBt");
    }
    if (!this._bullet) {
      this._bullet = ComponentFactory.Instance.creat("asset.core.quest.QuestConditionBGHighlight");
    }
    if (!this._fontBg) {
      this._fontBg = ComponentFactory.Instance.creat(this.fontBgBgUrl);
    }
    this.addChild(this._bt);
    this.addChild(this._bullet);
    this.addChild(this._fontBg);
    this._bullet.x = Number(_loc1_[0]);
    this._bullet.y = Number(_loc1_[1]);
    this._fontBg.x = Number(_loc1_[2]);
    this._fontBg.y = Number(_loc1_[3]);
    this.height = this._bt.height;
  }

  dispose(): void {
    super.dispose();
    ObjectUtils.disposeObject(this._bt);
    ObjectUtils.disposeObject(this._bullet);
    ObjectUtils.disposeObject(this._fontBg);
    this._bt = null;
    this._bullet = null;
    this._fontBg = null;
  }

}
$class(ExitButtonItem, "exitPrompt.ExitButtonItem", {
  fields(this: ExitButtonItem) {
    this._bt ??= null;
    this._bullet ??= null;
    this._fontBg ??= null;
    this.fontBgBgUrl ??= null;
    this.coord ??= null;
  },
  describe: "v:fontBgBgUrl:String;v:coord:String",
});
