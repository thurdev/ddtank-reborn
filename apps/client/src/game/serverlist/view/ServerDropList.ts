// Gerado de `serverlist/view/ServerDropList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { ServerManager } from "../../ddt/manager/ServerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ListItemEvent } from "../../com/pickgliss/events/ListItemEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ServerInfo } from "../../ddt/data/ServerInfo";
import { StartupResourceLoader } from "../../ddt/loader/StartupResourceLoader";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import type { ComboBox } from "../../com/pickgliss/ui/controls/ComboBox";
import type { VectorListModel } from "../../com/pickgliss/ui/controls/list/VectorListModel";

export class ServerDropList extends Frame {
  declare _expanded: boolean;
  declare _bg: Bitmap;
  declare _loader: BaseLoader;
  declare _cb: ComboBox;

  constructor() {
    super();
    this._expanded = false;
    this.initView();
    this.initEvent();
    this.updateList();
    this._cb.textField.text = ServerManager.Instance.current.Name;
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creat("asset.serverlist.hallBG");
    this.addChild(this._bg);
    this._cb = ComponentFactory.Instance.creat("serverlist.hall.DropListCombo");
    this.addChild(this._cb);
  }

  initEvent(): void {
    this._cb.listPanel.list.addEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__onListClicked"));
    this._cb.addEventListener(MouseEvent.CLICK, $m(this, "__onClicked"));
  }

  __onClicked(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    this.updateServerList();
  }

  __onStageClicked(param1: MouseEvent): void {
    this.hideList();
    this._expanded = false;
  }

  __onListClicked(param1: ListItemEvent): void {
    SoundManager.instance.playButtonSound();
    var _loc2_: ServerInfo = this.getServerByName(param1.cellValue);
    if (ServerManager.Instance.connentServer(_loc2_) == false) {
      this.refresh();
    }
    else {
      this._cb.mouseChildren = false;
    }
  }

  updateServerList(): void {
    var _loc2_: ServerInfo = null;
    var _loc1_: VectorListModel = this._cb.listPanel.vectorListModel;
    _loc1_.clear();
    for (_loc2_ of $each(this.getServerList())) {
      _loc1_.append(_loc2_.Name);
    }
  }

  getServerList(): ServerInfo[] {
    var _loc3_: ServerInfo = null;
    var _loc1_: ServerInfo[] = ServerManager.Instance.list;
    var _loc2_: ServerInfo[] = [];
    for (_loc3_ of $each(_loc1_)) {
      if (_loc3_.Name != ServerManager.Instance.current.Name) {
        if (_loc3_.State != ServerInfo.MAINTAIN) {
          _loc2_.push(_loc3_);
        }
      }
    }
    return _loc2_;
  }

  hideList(): void {
  }

  getServerByName(param1: string): ServerInfo {
    var _loc3_: ServerInfo = null;
    var _loc2_: ServerInfo[] = ServerManager.Instance.list;
    for (_loc3_ of $each(_loc2_)) {
      if (_loc3_.Name == param1) {
        return _loc3_;
      }
    }
    return null;
  }

  refresh(): void {
    this._cb.mouseChildren = true;
    this.updateList();
    this._cb.textField.text = ServerManager.Instance.current.Name;
  }

  updateList(): void {
    this._loader = StartupResourceLoader.Instance.creatServerListLoader();
    this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onListLoadComplete"));
    LoaderManager.Instance.startLoad(this._loader);
  }

  __onListLoadComplete(param1: LoaderEvent): void {
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onListLoadComplete"));
    this.updateServerList();
    this._cb.textField.text = ServerManager.Instance.current.Name;
  }

  dispose(): void {
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onListLoadComplete"));
    this._loader = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    if (this._cb) {
      this._cb.listPanel.list.removeEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__onListClicked"));
      this._cb.removeEventListener(MouseEvent.CLICK, $m(this, "__onClicked"));
      this._cb.dispose();
    }
    this._cb = null;
    super.dispose();
  }

}
$class(ServerDropList, "serverlist.view.ServerDropList", {
  fields(this: ServerDropList) {
    this._expanded ??= false;
    this._bg ??= null;
    this._loader ??= null;
    this._cb ??= null;
  },
});
