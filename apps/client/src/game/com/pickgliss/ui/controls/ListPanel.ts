// Gerado de `com/pickgliss/ui/controls/ListPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { ScrollPanel } from "./ScrollPanel";
import { ComponentFactory } from "../ComponentFactory";
import { ClassUtils } from "../../utils/ClassUtils";
import { List } from "./list/List";
import { VectorListModel } from "./list/VectorListModel";
import type { IListCellFactory } from "./cell/IListCellFactory";
import type { IListModel } from "./list/IListModel";

export class ListPanel extends ScrollPanel {
  declare _factory: IListCellFactory;
  declare _factoryStrle: string;
  declare _listStyle: string;

  static readonly P_backgound: string = "backgound";
  static readonly P_backgoundInnerRect: string = "backgoundInnerRect";
  static readonly P_factory: string = "factory";

  constructor() {
    super(false);
  }

  dispose(): void {
    this._factory = null;
    super.dispose();
  }

  set factoryStyle(param1: string) {
    if (this._factoryStrle == param1) {
      return;
    }
    this._factoryStrle = param1;
    var _loc2_: any[] = param1.split("|");
    var _loc3_: string = _loc2_[0];
    var _loc4_: any[] = ComponentFactory.parasArgs(_loc2_[1]);
    this._factory = ClassUtils.CreatInstance(_loc3_, _loc4_);
    this.onPropertiesChanged(ListPanel.P_factory);
  }

  get list(): List {
    return $as(this._viewSource, List);
  }

  get listModel(): IListModel {
    return this.list.model;
  }

  set listStyle(param1: string) {
    if (this._listStyle == param1) {
      return;
    }
    this._listStyle = param1;
    this.viewPort = ComponentFactory.Instance.creat(this._listStyle);
  }

  get vectorListModel(): VectorListModel {
    return $as(this.list.model, VectorListModel);
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(ListPanel.P_factory) || this._changedPropeties.get(ScrollPanel.P_viewSource)) {
      if (this.list) {
        this.list.cellFactory = this._factory;
      }
    }
  }

}
$class(ListPanel, "com.pickgliss.ui.controls.ListPanel", {
  fields(this: ListPanel) {
    this._factory ??= null;
    this._factoryStrle ??= null;
    this._listStyle ??= null;
  },
  describe: "a:factoryStyle:String:writeonly;a:list:com.pickgliss.ui.controls.list::List:readonly;a:listModel:com.pickgliss.ui.controls.list::IListModel:readonly;a:listStyle:String:writeonly;a:vectorListModel:com.pickgliss.ui.controls.list::VectorListModel:readonly",
});
