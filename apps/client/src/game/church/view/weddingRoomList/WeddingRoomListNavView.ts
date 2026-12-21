// Gerado de `church/view/weddingRoomList/WeddingRoomListNavView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { DivorcePromptFrame } from "./DivorcePromptFrame";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ChurchMainView } from "../ChurchMainView";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../../ddt/events/CrazyTankSocketEvent";
import { CalculateDate } from "./CalculateDate";
import { ChurchManager } from "../../../ddt/manager/ChurchManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import type { ChurchRoomListController } from "../../controller/ChurchRoomListController";
import type { ChurchRoomListModel } from "../../model/ChurchRoomListModel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { WeddingRoomCreateView } from "./frame/WeddingRoomCreateView";
import type { WeddingUnmarryView } from "./frame/WeddingUnmarryView";

export class WeddingRoomListNavView extends Sprite {
  declare _controller: ChurchRoomListController;
  declare _model: ChurchRoomListModel;
  declare _bgNavAsset: Bitmap;
  declare _btnCreateAsset: BaseButton;
  declare _btnJoinAsset: BaseButton;
  declare _btnDivorceAsset: BaseButton;
  declare _createRoomFrame: WeddingRoomCreateView;
  declare _weddingUnmarryView: WeddingUnmarryView;

  static readonly DIVORCE_NUM: number = 5214;

  constructor(param1: ChurchRoomListController, param2: ChurchRoomListModel) {
    super();
    $init(this);
    this._controller = param1;
    this._model = param2;
    this.initialize();
  }

  initialize(): void {
    this.setView();
    this.addEvent();
  }

  setView(): void {
    this._bgNavAsset = ComponentFactory.Instance.creatBitmap("asset.church.main.bgNavAsset");
    this.addChild(this._bgNavAsset);
    this._btnCreateAsset = ComponentFactory.Instance.creat("church.main.btnCreateAsset");
    this.addChild(this._btnCreateAsset);
    this._btnJoinAsset = ComponentFactory.Instance.creat("church.main.btnJoinAsset");
    this.addChild(this._btnJoinAsset);
    this._btnDivorceAsset = ComponentFactory.Instance.creat("church.main.btnDivorceAsset");
    this.addChild(this._btnDivorceAsset);
    if (DivorcePromptFrame.Instance.isOpenDivorce == true) {
      this._openDivorce();
      DivorcePromptFrame.Instance.isOpenDivorce = false;
    }
  }

  removeView(): void {
    if (this._bgNavAsset) {
      if (this._bgNavAsset.parent) {
        this._bgNavAsset.parent.removeChild(this._bgNavAsset);
      }
      this._bgNavAsset.bitmapData.dispose();
      this._bgNavAsset.bitmapData = null;
    }
    this._bgNavAsset = null;
    if (this._btnCreateAsset) {
      if (this._btnCreateAsset.parent) {
        this._btnCreateAsset.parent.removeChild(this._btnCreateAsset);
      }
      this._btnCreateAsset.dispose();
    }
    this._btnCreateAsset = null;
    if (this._btnJoinAsset) {
      if (this._btnJoinAsset.parent) {
        this._btnJoinAsset.parent.removeChild(this._btnJoinAsset);
      }
      this._btnJoinAsset.dispose();
    }
    this._btnJoinAsset = null;
    if (this._btnDivorceAsset) {
      if (this._btnDivorceAsset.parent) {
        this._btnDivorceAsset.parent.removeChild(this._btnDivorceAsset);
      }
      this._btnDivorceAsset.dispose();
    }
    this._btnDivorceAsset = null;
    if (this._createRoomFrame) {
      if (this._createRoomFrame.parent) {
        this._createRoomFrame.parent.removeChild(this._createRoomFrame);
      }
      this._createRoomFrame.dispose();
    }
    this._createRoomFrame = null;
  }

  addEvent(): void {
    this._btnCreateAsset.addEventListener(MouseEvent.CLICK, $m(this, "onClickListener"));
    this._btnJoinAsset.addEventListener(MouseEvent.CLICK, $m(this, "onClickListener"));
    this._btnDivorceAsset.addEventListener(MouseEvent.CLICK, $m(this, "onClickListener"));
  }

  removeEvent(): void {
    this._btnCreateAsset.removeEventListener(MouseEvent.CLICK, $m(this, "onClickListener"));
    this._btnJoinAsset.removeEventListener(MouseEvent.CLICK, $m(this, "onClickListener"));
    this._btnDivorceAsset.removeEventListener(MouseEvent.CLICK, $m(this, "onClickListener"));
  }

  onClickListener(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._btnCreateAsset:
        this.showWeddingRoomCreateView();
        break;
      case this._btnJoinAsset:
        this._controller.changeViewState(ChurchMainView.ROOM_LIST);
        break;
      case this._btnDivorceAsset:
        if (!PlayerManager.Instance.Self.IsMarried) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("church.weddingRoom.RoomListBtnPanel.clickListener"));
          return;
        }
        this._openDivorce();
        break;
    }
  }

  _openDivorce(): void {
    SocketManager.Instance.out.sendMateTime(PlayerManager.Instance.Self.SpouseID);
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MATE_ONLINE_TIME, $m(this, "__mateTime"));
  }

  __mateTime(param1: CrazyTankSocketEvent): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MATE_ONLINE_TIME, $m(this, "__mateTime"));
    var _loc2_: Date = param1.pkg.readDate();
    var _loc3_: number = CalculateDate.needMoney(_loc2_);
    this.showUnmarryFrame(_loc2_, _loc3_);
  }

  showWeddingRoomCreateView(): void {
    if (!PlayerManager.Instance.Self.IsMarried) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("church.weddingRoom.WeddingRoomControler.showCreateFrame"));
      return;
    }
    if (ChurchManager.instance.selfRoom) {
      SocketManager.Instance.out.sendEnterRoom(0, "");
      return;
    }
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    this._createRoomFrame = ComponentFactory.Instance.creat("church.main.weddingRoomList.weddingRoomCreateView");
    this._createRoomFrame.setController(this._controller, this._model);
    this._createRoomFrame.show();
  }

  showUnmarryFrame(param1: Date, param2: number): void {
    param2 |= 0;
    this._weddingUnmarryView = ComponentFactory.Instance.creat("church.weddingRoomList.frame.WeddingUnmarryView");
    this._weddingUnmarryView.controller = this._controller;
    var _loc3_: any[] = CalculateDate.start(param1);
    this._weddingUnmarryView.setText(_loc3_[0], _loc3_[1]);
    this._weddingUnmarryView.show(param2);
  }

  dispose(): void {
    this.removeEvent();
    this.removeView();
  }

}
$class(WeddingRoomListNavView, "church.view.weddingRoomList.WeddingRoomListNavView", {
  implements: [Disposeable],
  fields(this: WeddingRoomListNavView) {
    this._controller ??= null;
    this._model ??= null;
    this._bgNavAsset ??= null;
    this._btnCreateAsset ??= null;
    this._btnJoinAsset ??= null;
    this._btnDivorceAsset ??= null;
    this._createRoomFrame ??= null;
    this._weddingUnmarryView ??= null;
  },
});
