// Gerado de `login/view/RoleItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { IListCell } from "../../com/pickgliss/ui/controls/cell/IListCell";
import { Role } from "../../ddt/data/Role";
import { LevelIcon } from "../../ddt/view/common/LevelIcon";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { List } from "../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class RoleItem extends Sprite {
  declare _selected: boolean;
  declare _roleInfo: Role;
  declare _backImage: ScaleFrameImage;
  declare _levelIcon: LevelIcon;
  declare _nicknameField: FilterFrameText;
  declare _data: any;

  constructor() {
    super();
    $init(this);
    this.mouseChildren = false;
    this.buttonMode = true;
    this.configUi();
  }

  configUi(): void {
    this._backImage = ComponentFactory.Instance.creatComponentByStylename("login.ChooseRole.RoleBackground");
    this.addChild(this._backImage);
    DisplayUtils.setFrame(this._backImage, 1);
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("login.ChooseRole.cell.LevelIcon");
    this._levelIcon.setSize(LevelIcon.SIZE_SMALL);
    this.addChild(this._levelIcon);
    this._nicknameField = ComponentFactory.Instance.creatComponentByStylename("login.ChooseRole.Nickname");
    this.addChild(this._nicknameField);
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    if (this._selected != param1) {
      this._selected = param1;
      if (this._selected) {
        DisplayUtils.setFrame(this._backImage, 2);
      }
      else {
        DisplayUtils.setFrame(this._backImage, 1);
      }
    }
  }

  get roleInfo(): Role {
    return this._roleInfo;
  }

  set roleInfo(param1: Role) {
    this._roleInfo = param1;
    this._levelIcon.setInfo(this._roleInfo.Grade, 0, this._roleInfo.WinCount, this._roleInfo.TotalCount, 1, 0);
    this._nicknameField.text = this._roleInfo.NickName;
  }

  dispose(): void {
    if (this._backImage) {
      ObjectUtils.disposeObject(this._backImage);
      this._backImage = null;
    }
    if (this._levelIcon) {
      ObjectUtils.disposeObject(this._levelIcon);
      this._levelIcon = null;
    }
    if (this._nicknameField) {
      ObjectUtils.disposeObject(this._nicknameField);
      this._nicknameField = null;
    }
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  getCellValue(): any {
    return this._data;
  }

  setCellValue(param1: any): void {
    this._data = param1;
    this.roleInfo = $as(this._data, Role);
  }

}
$class(RoleItem, "login.view.RoleItem", {
  implements: [Disposeable, IListCell],
  fields(this: RoleItem) {
    this._selected = false;
    this._roleInfo ??= null;
    this._backImage ??= null;
    this._levelIcon ??= null;
    this._nicknameField ??= null;
    this._data ??= null;
  },
  describe: "a:selected:Boolean:readwrite;a:roleInfo:ddt.data::Role:readwrite",
});
