// Gerado de `labyrinth/view/CleanOutContentItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IListCell } from "../../com/pickgliss/ui/controls/cell/IListCell";
import { CleanOutInfo } from "../data/CleanOutInfo";
import { UICreatShortcut } from "../../com/pickgliss/ui/UICreatShortcut";
import { LabyrinthManager } from "../LabyrinthManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Event } from "@ddt/flash/events/Event";
import type { List } from "../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class CleanOutContentItem extends Sprite {
  declare _expNum: FilterFrameText;
  declare _floorNumContent: FilterFrameText;
  declare _info: CleanOutInfo;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._expNum = UICreatShortcut.creatTextAndAdd("ddt.labyrinth.CleanOutContentItem.expNum", "", this);
    this._floorNumContent = UICreatShortcut.creatTextAndAdd("ddt.labyrinth.CleanOutContentItem.floorNumContent", "", this);
    var _loc1_: number = LabyrinthManager.Instance.model.currentFloor == 0 ? int(int(LabyrinthManager.Instance.model.currentFloor + 1)) : int(int(LabyrinthManager.Instance.model.currentFloor));
    this._floorNumContent.text = LanguageMgr.GetTranslation("ddt.labyrinth.CleanOutItem.ValueTextII", _loc1_);
    LabyrinthManager.Instance.addEventListener(LabyrinthManager.UPDATE_INFO, $m(this, "__updateInfo"));
  }

  __updateInfo(param1: Event): void {
    this.updateItem();
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
  }

  getCellValue(): any {
    return this._info;
  }

  setCellValue(param1: any): void {
    this._info = $as(param1, CleanOutInfo);
    this.updateItem();
  }

  updateItem(): void {
    var _loc3_: number = 0;
    if (!this._info) {
      _loc3_ = LabyrinthManager.Instance.model.currentFloor == 0 ? int(int(LabyrinthManager.Instance.model.currentFloor + 1)) : int(int(LabyrinthManager.Instance.model.currentFloor));
      this._floorNumContent.text = LanguageMgr.GetTranslation("ddt.labyrinth.CleanOutItem.ValueTextII", _loc3_);
      this._expNum.text = "";
      return;
    }
    this._expNum.text = LanguageMgr.GetTranslation("tank.fightLib.FightLibAwardView.exp") + this._info.exp.toString();
    this._floorNumContent.text = LanguageMgr.GetTranslation("ddt.labyrinth.CleanOutItem.ValueText", this._info.FamRaidLevel);
    var _loc1_: string = "";
    var _loc2_: number = 0;
    while (_loc2_ < this._info.TemplateIDs.length) {
      _loc1_ += "," + ItemManager.Instance.getTemplateById(this._info.TemplateIDs[_loc2_]["TemplateID"]).Name;
      if (this._info.TemplateIDs[_loc2_]["num"] != 0) {
        _loc1_ += "x" + this._info.TemplateIDs[_loc2_]["num"].toString();
      }
      _loc2_++;
    }
    if (this._info.HardCurrency > 0) {
      _loc1_ += LanguageMgr.GetTranslation("dt.labyrinth.CleanOutContentItem.HardCurrency", this._info.HardCurrency);
    }
    this._expNum.text += _loc1_;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    LabyrinthManager.Instance.removeEventListener(LabyrinthManager.UPDATE_INFO, $m(this, "__updateInfo"));
    ObjectUtils.disposeObject(this._expNum);
    this._expNum = null;
    ObjectUtils.disposeObject(this._floorNumContent);
    this._floorNumContent = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CleanOutContentItem, "labyrinth.view.CleanOutContentItem", {
  implements: [IListCell],
  fields(this: CleanOutContentItem) {
    this._expNum ??= null;
    this._floorNumContent ??= null;
    this._info ??= null;
  },
});
