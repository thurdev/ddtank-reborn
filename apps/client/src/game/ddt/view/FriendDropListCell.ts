// Gerado de `ddt/view/FriendDropListCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { Component } from "../../com/pickgliss/ui/core/Component";
import { IDropListCell } from "../../com/pickgliss/ui/controls/cell/IDropListCell";
import { SexIcon } from "./common/SexIcon";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../utils/PositionUtils";
import { PlayerInfo } from "../data/player/PlayerInfo";
import { LanguageMgr } from "../manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";

export class FriendDropListCell extends Component {
  declare _sex_icon: SexIcon;
  declare _data: string;
  declare _textField: FilterFrameText;
  declare _selected: boolean;
  declare _bg: ScaleFrameImage;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    this._bg = ComponentFactory.Instance.creatComponentByStylename("droplist.CellBg");
    this._textField = ComponentFactory.Instance.creatComponentByStylename("droplist.CellText");
    this._sex_icon = new SexIcon();
    PositionUtils.setPos(this._sex_icon, "IM.IMLookup.SexPos");
    this._bg.setFrame(1);
    this.width = this._bg.width;
    this.height = this._bg.height;
  }

  addChildren(): void {
    super.addChildren();
    if (this._bg) {
      this.addChild(this._bg);
    }
    if (this._textField) {
      this.addChild(this._textField);
    }
    if (this._sex_icon) {
      this.addChild(this._sex_icon);
    }
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    this._selected = param1;
    if (this._selected) {
      this._bg.setFrame(2);
    }
    else {
      this._bg.setFrame(1);
    }
  }

  getCellValue(): any {
    if (this._data) {
      return ($as(this._data, PlayerInfo)).NickName;
    }
    return "";
  }

  setCellValue(param1: any): void {
    this._data = param1;
    if (param1) {
      this._textField.text = param1.NickName;
      this._sex_icon.visible = true;
      this._sex_icon.setSex(param1.Sex);
    }
    else {
      this._textField.text = LanguageMgr.GetTranslation("ddt.FriendDropListCell.noFriend");
      this._sex_icon.visible = false;
    }
  }

  dispose(): void {
    super.dispose();
    if (this._sex_icon) {
      ObjectUtils.disposeObject(this._sex_icon);
    }
    this._sex_icon = null;
    if (this._textField) {
      ObjectUtils.disposeObject(this._textField);
    }
    this._textField = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FriendDropListCell, "ddt.view.FriendDropListCell", {
  implements: [IDropListCell],
  fields(this: FriendDropListCell) {
    this._sex_icon ??= null;
    this._data ??= null;
    this._textField ??= null;
    this._selected ??= false;
    this._bg ??= null;
  },
  describe: "a:selected:Boolean:readwrite",
});
