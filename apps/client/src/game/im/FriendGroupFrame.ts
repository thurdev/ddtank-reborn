// Gerado de `im/FriendGroupFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ListItemEvent } from "../com/pickgliss/events/ListItemEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { IMController } from "./IMController";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { ComboBox } from "../com/pickgliss/ui/controls/ComboBox";
import type { CustomInfo } from "./info/CustomInfo";
import type { VectorListModel } from "../com/pickgliss/ui/controls/list/VectorListModel";

export class FriendGroupFrame extends Frame {
  declare _bg: Bitmap;
  declare _confirm: SimpleBitmapButton;
  declare _combox: ComboBox;
  declare nickName: string;
  declare _customList: CustomInfo[];

  constructor() {
    super();
    this._bg = ComponentFactory.Instance.creatBitmap("asset.friendGroup.bg");
    this.titleText = LanguageMgr.GetTranslation("AlertDialog.Info");
    this._confirm = ComponentFactory.Instance.creatComponentByStylename("friendGroupFrame.confirm");
    this._combox = ComponentFactory.Instance.creatComponentByStylename("friendGroupFrame.choose");
    this.addToContent(this._bg);
    this.addToContent(this._confirm);
    this.addToContent(this._combox);
    this._combox.beginChanges();
    this._combox.selctedPropName = "text";
    var _loc1_: VectorListModel = this._combox.listPanel.vectorListModel;
    _loc1_.clear();
    this._customList = PlayerManager.Instance.customList;
    var _loc2_: any[] = new Array();
    var _loc3_: number = 0;
    while (_loc3_ < this._customList.length - 1) {
      _loc2_.push(this._customList[_loc3_].Name);
      _loc3_++;
    }
    _loc1_.appendAll(_loc2_);
    this._combox.listPanel.list.updateListView();
    this._combox.commitChanges();
    this._combox.textField.text = this._customList[0].Name;
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._confirm.addEventListener(MouseEvent.CLICK, $m(this, "__confirmHandler"));
    this._combox.button.addEventListener(MouseEvent.CLICK, $m(this, "__buttonClick"));
    this._combox.listPanel.list.addEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
  }

  __itemClick(param1: ListItemEvent): void {
    SoundManager.instance.play("008");
  }

  __confirmHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: number = 0;
    while (_loc2_ < this._customList.length) {
      if (this._customList[_loc2_].Name == this._combox.textField.text) {
        SocketManager.Instance.out.sendAddFriend(this.nickName, this._customList[_loc2_].ID);
        break;
      }
      _loc2_++;
    }
    this.dispose();
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        this.dispose();
    }
  }

  __buttonClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._confirm.removeEventListener(MouseEvent.CLICK, $m(this, "__confirmHandler"));
    this._combox.button.removeEventListener(MouseEvent.CLICK, $m(this, "__buttonClick"));
    this._combox.listPanel.list.removeEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
    this._customList = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._confirm) {
      ObjectUtils.disposeObject(this._confirm);
    }
    this._confirm = null;
    if (this._combox) {
      ObjectUtils.disposeObject(this._combox);
    }
    this._combox = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    IMController.Instance.clearGroupFrame();
  }

}
$class(FriendGroupFrame, "im.FriendGroupFrame", {
  fields(this: FriendGroupFrame) {
    this._bg ??= null;
    this._confirm ??= null;
    this._combox ??= null;
    this.nickName ??= null;
    this._customList ??= null;
  },
  describe: "v:nickName:String",
});
