// Gerado de `church/view/weddingRoom/WeddingRoomMenuView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ChurchManager } from "../../../ddt/manager/ChurchManager";
import { ChurchRoomInfo } from "../../../ddt/data/ChurchRoomInfo";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentSetting } from "../../../com/pickgliss/ui/ComponentSetting";
import type { ChurchRoomModel } from "../../model/ChurchRoomModel";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class WeddingRoomMenuView extends Sprite {
  declare _model: ChurchRoomModel;
  declare _menuShowName: ScaleFrameImage;
  declare _menuShowPao: ScaleFrameImage;
  declare _menuShowFire: ScaleFrameImage;
  declare hideConfigs: any[];
  declare _moonBtn: MovieClip;
  declare _roomNameBox: Sprite;
  declare _roomNameBg: Scale9CornerImage;
  declare _txtRoomNameGroomName: FilterFrameText;
  declare _txtRoomNameAnd: FilterFrameText;
  declare _txtRoomNameBrideName: FilterFrameText;
  declare _txtRoomNameWedding: FilterFrameText;

  constructor(param1: ChurchRoomModel) {
    super();
    $init(this);
    this._model = param1;
    this.initialize();
  }

  initialize(): void {
    this.setView();
    this.setEvent();
  }

  setView(): void {
    this._menuShowName = ComponentFactory.Instance.creat("asset.church.weddingRoom.menuShowNameAsset");
    this._menuShowName.buttonMode = true;
    this._menuShowName.setFrame(1);
    this.addChild(this._menuShowName);
    this._menuShowPao = ComponentFactory.Instance.creat("asset.church.weddingRoom.menuShowPaoAsset");
    this._menuShowPao.buttonMode = true;
    this._menuShowPao.setFrame(1);
    this.addChild(this._menuShowPao);
    this._menuShowFire = ComponentFactory.Instance.creat("asset.church.weddingRoom.menuShowFireAsset");
    this._menuShowFire.buttonMode = true;
    this._menuShowFire.setFrame(1);
    this.addChild(this._menuShowFire);
    this.setMoonBtn();
    this.setRoomName();
  }

  removeView(): void {
    if (this._menuShowName) {
      if (this._menuShowName.parent) {
        this._menuShowName.parent.removeChild(this._menuShowName);
      }
      this._menuShowName.dispose();
    }
    this._menuShowName = null;
    if (this._menuShowPao) {
      if (this._menuShowPao.parent) {
        this._menuShowPao.parent.removeChild(this._menuShowPao);
      }
      this._menuShowPao.dispose();
    }
    this._menuShowPao = null;
    if (this._menuShowFire) {
      if (this._menuShowFire.parent) {
        this._menuShowFire.parent.removeChild(this._menuShowFire);
      }
      this._menuShowFire.dispose();
    }
    this._menuShowFire = null;
    if (this._roomNameBg) {
      if (this._roomNameBg.parent) {
        this._roomNameBg.parent.removeChild(this._roomNameBg);
      }
      this._roomNameBg.dispose();
    }
    this._roomNameBg = null;
    if (this._txtRoomNameGroomName) {
      if (this._txtRoomNameGroomName.parent) {
        this._txtRoomNameGroomName.parent.removeChild(this._txtRoomNameGroomName);
      }
      this._txtRoomNameGroomName.dispose();
    }
    this._txtRoomNameGroomName = null;
    if (this._txtRoomNameAnd) {
      if (this._txtRoomNameAnd.parent) {
        this._txtRoomNameAnd.parent.removeChild(this._txtRoomNameAnd);
      }
      this._txtRoomNameAnd.dispose();
    }
    this._txtRoomNameAnd = null;
    if (this._txtRoomNameBrideName) {
      if (this._txtRoomNameBrideName.parent) {
        this._txtRoomNameBrideName.parent.removeChild(this._txtRoomNameBrideName);
      }
      this._txtRoomNameBrideName.dispose();
    }
    this._txtRoomNameBrideName = null;
    if (this._txtRoomNameWedding) {
      if (this._txtRoomNameWedding.parent) {
        this._txtRoomNameWedding.parent.removeChild(this._txtRoomNameWedding);
      }
      this._txtRoomNameWedding.dispose();
    }
    this._txtRoomNameWedding = null;
    if (this._moonBtn && this._moonBtn.parent) {
      this._moonBtn.parent.removeChild(this._moonBtn);
    }
    this._moonBtn = null;
    if (this._roomNameBox && this._roomNameBox.parent) {
      this._roomNameBox.parent.removeChild(this._roomNameBox);
    }
    this._roomNameBox = null;
    this.hideConfigs = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  setEvent(): void {
    this._menuShowName.addEventListener(MouseEvent.CLICK, $m(this, "onMenuClick"));
    this._menuShowPao.addEventListener(MouseEvent.CLICK, $m(this, "onMenuClick"));
    this._menuShowFire.addEventListener(MouseEvent.CLICK, $m(this, "onMenuClick"));
  }

  backupConfig(): void {
    this.hideConfigs[0] = !!this._model.playerNameVisible ? true : false;
    this.hideConfigs[1] = !!this._model.playerChatBallVisible ? true : false;
    this.hideConfigs[2] = !!this._model.playerFireVisible ? true : false;
    this._model.playerNameVisible = this._model.playerChatBallVisible = this._model.playerFireVisible = false;
    this._menuShowName.mouseEnabled = this._menuShowPao.mouseEnabled = this._menuShowFire.mouseEnabled = false;
    this._menuShowName.setFrame(2);
    this._menuShowPao.setFrame(2);
    this._menuShowFire.setFrame(2);
  }

  revertConfig(): void {
    this._model.playerNameVisible = this.hideConfigs[0];
    this._model.playerChatBallVisible = this.hideConfigs[1];
    this._model.playerFireVisible = this.hideConfigs[2];
    this._menuShowName.mouseEnabled = this._menuShowPao.mouseEnabled = this._menuShowFire.mouseEnabled = true;
    this._menuShowName.setFrame(!!this._model.playerNameVisible ? int(int(1)) : int(int(2)));
    this._menuShowPao.setFrame(!!this._model.playerChatBallVisible ? int(int(1)) : int(int(2)));
    this._menuShowFire.setFrame(!!this._model.playerFireVisible ? int(int(1)) : int(int(2)));
  }

  removeEvent(): void {
    this._menuShowName.removeEventListener(MouseEvent.CLICK, $m(this, "onMenuClick"));
    this._menuShowPao.removeEventListener(MouseEvent.CLICK, $m(this, "onMenuClick"));
    this._menuShowFire.removeEventListener(MouseEvent.CLICK, $m(this, "onMenuClick"));
    this._moonBtn.removeEventListener(MouseEvent.CLICK, $m(this, "enterMoonScene"));
  }

  onMenuClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._menuShowName:
        if (this._menuShowName.getFrame == 1) {
          this._menuShowName.setFrame(2);
          this._model.playerNameVisible = false;
        }
        else {
          this._menuShowName.setFrame(1);
          this._model.playerNameVisible = true;
        }
        break;
      case this._menuShowPao:
        if (this._menuShowPao.getFrame == 1) {
          this._menuShowPao.setFrame(2);
          this._model.playerChatBallVisible = false;
        }
        else {
          this._menuShowPao.setFrame(1);
          this._model.playerChatBallVisible = true;
        }
        break;
      case this._menuShowFire:
        if (this._menuShowFire.getFrame == 1) {
          this._menuShowFire.setFrame(2);
          this._model.playerFireVisible = false;
        }
        else {
          this._menuShowFire.setFrame(1);
          this._model.playerFireVisible = true;
        }
    }
  }

  resetView(): void {
    if (ChurchManager.instance.currentScene) {
      if (this._roomNameBox.parent) {
        this.removeChild(this._roomNameBox);
      }
      if (this._moonBtn.parent) {
        this.removeChild(this._moonBtn);
      }
    }
    else {
      this.addChild(this._roomNameBox);
      if (ChurchManager.instance.currentRoom.isStarted && ChurchManager.instance.currentRoom.status == ChurchRoomInfo.WEDDING_NONE) {
        this.addChild(this._moonBtn);
      }
      else if (this._moonBtn.parent) {
        this.removeChild(this._moonBtn);
      }
    }
  }

  setMoonBtn(): void {
    if (!this._moonBtn) {
      this._moonBtn = ComponentFactory.Instance.creatCustomObject("church.room.moonBtnAsset");
      this._moonBtn.buttonMode = true;
      this._moonBtn.addEventListener(MouseEvent.CLICK, $m(this, "enterMoonScene"));
    }
  }

  setRoomName(): void {
    this._roomNameBox = new Sprite();
    this._roomNameBox.mouseEnabled = false;
    this.addChild(this._roomNameBox);
    this._roomNameBg = ComponentFactory.Instance.creat("church.weddingRoom.roomNameBg");
    this._roomNameBox.addChild(this._roomNameBg);
    this._txtRoomNameGroomName = ComponentFactory.Instance.creat("church.weddingRoom.roomNameGroomBrideName");
    this._txtRoomNameGroomName.text = ChurchManager.instance.currentRoom.groomName;
    this._txtRoomNameGroomName.x = 5;
    this._txtRoomNameGroomName.y = 5;
    this._roomNameBox.addChild(this._txtRoomNameGroomName);
    this._txtRoomNameAnd = ComponentFactory.Instance.creat("church.weddingRoom.roomNameWedding");
    this._txtRoomNameAnd.text = LanguageMgr.GetTranslation("yu");
    this._txtRoomNameAnd.x = this._txtRoomNameGroomName.x + this._txtRoomNameGroomName.textWidth;
    this._txtRoomNameAnd.y = 5;
    this._roomNameBox.addChild(this._txtRoomNameAnd);
    this._txtRoomNameBrideName = ComponentFactory.Instance.creat("church.weddingRoom.roomNameGroomBrideName");
    this._txtRoomNameBrideName.text = ChurchManager.instance.currentRoom.brideName;
    this._txtRoomNameBrideName.x = this._txtRoomNameAnd.x + this._txtRoomNameAnd.textWidth;
    this._txtRoomNameBrideName.y = 5;
    this._roomNameBox.addChild(this._txtRoomNameBrideName);
    this._txtRoomNameWedding = ComponentFactory.Instance.creat("church.weddingRoom.roomNameWedding");
    this._txtRoomNameWedding.x = this._txtRoomNameBrideName.x + this._txtRoomNameBrideName.textWidth;
    this._txtRoomNameWedding.y = 5;
    this._txtRoomNameWedding.text = LanguageMgr.GetTranslation("dehunli");
    this._roomNameBox.addChild(this._txtRoomNameWedding);
    this._roomNameBg.width = this._roomNameBox.width + 5;
    this._roomNameBg.height = this._roomNameBox.height;
    this._roomNameBox.x = 1000 - this._roomNameBox.width - 5;
    this._roomNameBox.y = 10;
  }

  enterMoonScene(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    ChurchManager.instance.currentScene = true;
    ComponentSetting.SEND_USELOG_ID(92);
  }

  dispose(): void {
    this.removeEvent();
    this.removeView();
  }

}
$class(WeddingRoomMenuView, "church.view.weddingRoom.WeddingRoomMenuView", {
  implements: [Disposeable],
  fields(this: WeddingRoomMenuView) {
    this._model ??= null;
    this._menuShowName ??= null;
    this._menuShowPao ??= null;
    this._menuShowFire ??= null;
    this.hideConfigs ??= null;
    this._moonBtn ??= null;
    this._roomNameBox ??= null;
    this._roomNameBg ??= null;
    this._txtRoomNameGroomName ??= null;
    this._txtRoomNameAnd ??= null;
    this._txtRoomNameBrideName ??= null;
    this._txtRoomNameWedding ??= null;
    this.hideConfigs = [];
  },
});
