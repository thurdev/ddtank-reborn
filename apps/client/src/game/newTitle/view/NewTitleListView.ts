// Gerado de `newTitle/view/NewTitleListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { NewTitleControl } from "../NewTitleControl";
import { NewTitleEvent } from "../event/NewTitleEvent";
import { EffortManager } from "../../ddt/manager/EffortManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { NewTitleManager } from "../NewTitleManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ListPanel } from "../../com/pickgliss/ui/controls/ListPanel";
import type { ListItemEvent } from "../../com/pickgliss/events/ListItemEvent";

export class NewTitleListView extends Sprite {
  declare _list: ListPanel;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._list = ComponentFactory.Instance.creatComponentByStylename("newTitle.list");
    this.addChild(this._list);
  }

  initEvent(): void {
    this._list.list.addEventListener("listItemClick", $m(this, "__onListItemClick"));
  }

  __onListItemClick(event: ListItemEvent): void {
    NewTitleControl.instance.dispatchEvent(new NewTitleEvent("titleItemClick", [event.index]));
  }

  updateOwnTitleList(): void {
    var _loc3_: number = 0;
    var _loc1_: number = 0;
    var _loc2_: any[] = EffortManager.Instance.getHonorArray();
    this._list.vectorListModel.clear();
    _loc3_ = 0;
    while (_loc3_ < _loc2_.length) {
      this._list.vectorListModel.append(_loc2_[_loc3_].Name, _loc3_);
      _loc3_++;
    }
    this._list.list.updateListView();
    _loc1_ = 0;
    while (_loc1_ < _loc2_.length) {
      if (PlayerManager.Instance.Self.honor == _loc2_[_loc1_].Name) {
        this._list.setViewPosition(_loc1_);
        //this._list.list.currentSelectedIndex = _loc1_;
        break;
      }
      _loc1_++;
    }
  }

  updateAllTitleList(): void {
    var _loc2_: number = 0;
    this._list.vectorListModel.clear();
    var _loc1_: any[] = NewTitleManager.instance.titleArray;
    _loc2_ = 0;
    while (_loc2_ < _loc1_.length) {
      this._list.vectorListModel.append(_loc1_[_loc2_].Name, _loc2_);
      _loc2_++;
    }
    this._list.list.updateListView();
    this._list.list.currentSelectedIndex = 0;
  }

  dispose(): void {
    if (this._list) {
      this._list.removeEventListener("listItemClick", $m(this, "__onListItemClick"));
      ObjectUtils.disposeObject(this._list);
      this._list = null;
    }
  }

}
$class(NewTitleListView, "newTitle.view.NewTitleListView", {
  implements: [Disposeable],
  fields(this: NewTitleListView) {
    this._list ??= null;
  },
});
