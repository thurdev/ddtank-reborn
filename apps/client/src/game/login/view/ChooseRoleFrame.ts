// Gerado de `login/view/ChooseRoleFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { RoleItem } from "./RoleItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SelectListManager } from "../../ddt/manager/SelectListManager";
import { Role } from "../../ddt/data/Role";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ListItemEvent } from "../../com/pickgliss/events/ListItemEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import type { RoleRenameFrame } from "./RoleRenameFrame";
import type { ConsortiaRenameFrame } from "./ConsortiaRenameFrame";
import type { ListPanel } from "../../com/pickgliss/ui/controls/ListPanel";

export class ChooseRoleFrame extends Frame {
  declare _visible: boolean;
  declare _listBack: Bitmap;
  declare _enterButton: BaseButton;
  declare _list: VBox;
  declare _selectedItem: RoleItem;
  declare _disenabelFilter: ColorMatrixFilter;
  declare _rename: boolean;
  declare _renameFrame: RoleRenameFrame;
  declare _consortiaRenameFrame: ConsortiaRenameFrame;
  declare _roleList: ListPanel;

  constructor() {
    super();
    this.configUi();
  }

  configUi(): void {
    this._disenabelFilter = ComponentFactory.Instance.model.getSet("login.ChooseRole.DisenableGF");
    this.titleStyle = "login.Title";
    this.titleText = LanguageMgr.GetTranslation("tank.loginstate.chooseCharacter");
    this._listBack = ComponentFactory.Instance.creatBitmap("login.chooserole.listbackground");
    this.addToContent(this._listBack);
    this._roleList = ComponentFactory.Instance.creatComponentByStylename("login.ChooseRole.RoleList");
    this.addToContent(this._roleList);
    this._enterButton = ComponentFactory.Instance.creatComponentByStylename("login.ChooseRole.EnterButton");
    this.addToContent(this._enterButton);
    this.addEvent();
    var _loc1_: number = 0;
    while (_loc1_ < SelectListManager.Instance.list.length) {
      this.addRole($as(SelectListManager.Instance.list[_loc1_], Role));
      _loc1_++;
    }
    this.enterAble = false;
  }

  addEvent(): void {
    this._enterButton.addEventListener(MouseEvent.CLICK, $m(this, "__onEnterClick"));
    this._roleList.list.addEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__onRoleClick"));
  }

  removeEvent(): void {
    if (this._enterButton) {
      this._enterButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onEnterClick"));
    }
    this._roleList.list.removeEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__onRoleClick"));
  }

  __onEnterClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._selectedItem.roleInfo.Rename || this._selectedItem.roleInfo.ConsortiaRename) {
      if (this._selectedItem.roleInfo.Rename && !this._selectedItem.roleInfo.NameChanged) {
        this.startRename(this._selectedItem.roleInfo);
        return;
      }
      if (this._selectedItem.roleInfo.ConsortiaRename && !this._selectedItem.roleInfo.ConsortiaNameChanged) {
        this.startRenameConsortia(this._selectedItem.roleInfo);
        return;
      }
      this.dispatchEvent(new Event(Event.COMPLETE));
    }
    else {
      this.dispatchEvent(new Event(Event.COMPLETE));
    }
  }

  __onRoleClick(param1: ListItemEvent): void {
    var _loc2_: RoleItem = $as(param1.cell, RoleItem);
    this.selectedItem = _loc2_;
    this.enterAble = true;
  }

  startRenameConsortia(param1: Role): void {
    this._consortiaRenameFrame = ComponentFactory.Instance.creatComponentByStylename("ConsortiaRenameFrame");
    this._consortiaRenameFrame.roleInfo = param1;
    this._consortiaRenameFrame.addEventListener(Event.COMPLETE, $m(this, "__consortiaRenameComplete"));
    LayerManager.Instance.addToLayer(this._consortiaRenameFrame, LayerManager.STAGE_TOP_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  startRename(param1: Role): void {
    this._renameFrame = ComponentFactory.Instance.creatComponentByStylename("RoleRenameFrame");
    this._renameFrame.roleInfo = param1;
    this._renameFrame.addEventListener(Event.COMPLETE, $m(this, "__onRenameComplete"));
    LayerManager.Instance.addToLayer(this._renameFrame, LayerManager.STAGE_TOP_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  __onRenameComplete(param1: Event): void {
    this._renameFrame.removeEventListener(Event.COMPLETE, $m(this, "__onRenameComplete"));
    ObjectUtils.disposeObject(this._renameFrame);
    this._renameFrame = null;
    this.__onEnterClick(null);
  }

  __consortiaRenameComplete(param1: Event): void {
    this._consortiaRenameFrame.removeEventListener(Event.COMPLETE, $m(this, "__onRenameComplete"));
    ObjectUtils.disposeObject(this._consortiaRenameFrame);
    this._consortiaRenameFrame = null;
    this.__onEnterClick(null);
  }

  addRole(param1: Role): void {
    this._roleList.vectorListModel.insertElementAt(param1, this._roleList.vectorListModel.elements.length);
  }

  dispose(): void {
    this._visible = false;
    this.removeEvent();
    if (this._listBack) {
      ObjectUtils.disposeObject(this._listBack);
      this._listBack = null;
    }
    if (this._roleList) {
      ObjectUtils.disposeObject(this._roleList);
      this._roleList = null;
    }
    if (this._enterButton) {
      ObjectUtils.disposeObject(this._enterButton);
      this._enterButton = null;
    }
    super.dispose();
  }

  get selectedRole(): Role {
    return this._selectedItem.roleInfo;
  }

  get selectedItem(): RoleItem {
    return this._selectedItem;
  }

  set selectedItem(param1: RoleItem) {
    var _loc2_: RoleItem = null;
    if (this._selectedItem != param1) {
      _loc2_ = this._selectedItem;
      this._selectedItem = param1;
      if (this._selectedItem != null) {
        this._selectedItem.selected = true;
        SelectListManager.Instance.currentLoginRole = this._selectedItem.roleInfo;
        this.enterAble = true;
      }
      else {
        this.enterAble = false;
      }
      if (_loc2_) {
        _loc2_.selected = false;
        _loc2_ = null;
      }
    }
  }

  get enterAble(): boolean {
    return this._enterButton.enable;
  }

  set enterAble(param1: boolean) {
    if (this._enterButton.enable != param1) {
      this._enterButton.enable = param1;
      if (this._enterButton.enable) {
        this._enterButton.filters = null;
      }
      else {
        this._enterButton.filters = [this._disenabelFilter];
      }
    }
  }

}
$class(ChooseRoleFrame, "login.view.ChooseRoleFrame", {
  fields(this: ChooseRoleFrame) {
    this._visible = true;
    this._listBack ??= null;
    this._enterButton ??= null;
    this._list ??= null;
    this._selectedItem ??= null;
    this._disenabelFilter ??= null;
    this._rename = false;
    this._renameFrame ??= null;
    this._consortiaRenameFrame ??= null;
    this._roleList ??= null;
  },
  describe: "a:selectedRole:ddt.data::Role:readonly;a:selectedItem:login.view::RoleItem:readwrite;a:enterAble:Boolean:readwrite",
});
