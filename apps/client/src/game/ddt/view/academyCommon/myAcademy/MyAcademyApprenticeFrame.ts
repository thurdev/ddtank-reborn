// Gerado de `ddt/view/academyCommon/myAcademy/MyAcademyApprenticeFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m } from "@ddt/flash/as3";
import { MyAcademyMasterFrame } from "./MyAcademyMasterFrame";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { MyAcademyMasterItem } from "./myAcademyItem/MyAcademyMasterItem";
import { MyAcademyClassmateItem } from "./myAcademyItem/MyAcademyClassmateItem";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../utils/PositionUtils";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { AcademyManager } from "../../../manager/AcademyManager";
import { DictionaryEvent } from "../../../../road7th/data/DictionaryEvent";
import type { PlayerInfo } from "../../../data/player/PlayerInfo";

export class MyAcademyApprenticeFrame extends MyAcademyMasterFrame {
  declare _masterItem: MyAcademyMasterItem;
  declare _classmateItem: MyAcademyClassmateItem;
  declare _classmateItemII: MyAcademyClassmateItem;
  declare _masterInfo: PlayerInfo;
  declare _ApprenticeInfos: PlayerInfo[];

  constructor() {
    super();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  initItem(): void {
    this._myAcademyIcon = ComponentFactory.Instance.creatBitmap("asset.academyCommon.myAcademy.myAcademyMasterIcon");
    this.addToContent(this._myAcademyIcon);
    this._itemBG = ComponentFactory.Instance.creatComponentByStylename("asset.academyCommon.myAcademy.myAcademyMasterBG");
    this.addToContent(this._itemBG);
    this._masterItem = new MyAcademyMasterItem();
    PositionUtils.setPos(this._masterItem, "academyCommon.myAcademy.MyAcademyApprenticeFrame.masterItem");
    this.addToContent(this._masterItem);
    this._classmateItem = new MyAcademyClassmateItem();
    PositionUtils.setPos(this._classmateItem, "academyCommon.myAcademy.MyAcademyApprenticeFrame.classmateItem");
    this.addToContent(this._classmateItem);
    this._classmateItemII = new MyAcademyClassmateItem();
    PositionUtils.setPos(this._classmateItemII, "academyCommon.myAcademy.MyAcademyApprenticeFrame.classmateItemII");
    this.addToContent(this._classmateItemII);
    this._masterHonorBG.visible = false;
    this._ApprenticeInfos = [];
    this.updateItem();
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    this._masterItem.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
    this._titleBtn.addEventListener(MouseEvent.CLICK, $m(this, "__titleBtnClick"));
    this._classmateItem.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
    this._classmateItemII.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
    AcademyManager.Instance.myAcademyPlayers.addEventListener(DictionaryEvent.REMOVE, $m(this, "__removeItem"));
    AcademyManager.Instance.myAcademyPlayers.addEventListener(DictionaryEvent.CLEAR, $m(this, "__clearItem"));
  }

  updateItem(): void {
    this.sliceInfo();
    switch (this._myApprentice.length) {
      case 0:
        this._masterItem.visible = false;
        this._classmateItem.visible = false;
        this._classmateItemII.visible = false;
        break;
      case 1:
        this._masterItem.info = this._masterInfo;
        this._classmateItem.visible = false;
        this._classmateItemII.visible = false;
        break;
      case 2:
        this._masterItem.info = this._masterInfo;
        this._classmateItem.info = this._ApprenticeInfos[0];
        this._classmateItemII.visible = false;
        break;
      case 3:
        this._masterItem.info = this._masterInfo;
        this._classmateItem.info = this._ApprenticeInfos[0];
        this._classmateItemII.info = this._ApprenticeInfos[1];
    }
  }

  sliceInfo(): void {
    var _loc1_: PlayerInfo = null;
    for (_loc1_ of $each(this._myApprentice)) {
      if (_loc1_.apprenticeshipState == AcademyManager.APPRENTICE_STATE) {
        this._ApprenticeInfos.push(_loc1_);
      }
      else {
        this._masterInfo = _loc1_;
      }
    }
  }

  clearItem(): void {
    if (this._masterItem) {
      this._masterItem.removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      this._masterItem.dispose();
      this._masterItem = null;
    }
    if (this._classmateItem) {
      this._classmateItem.removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      this._classmateItem.dispose();
      this._classmateItem = null;
    }
    if (this._classmateItemII) {
      this._classmateItemII.removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      this._classmateItemII.dispose();
      this._classmateItemII = null;
    }
  }

}
$class(MyAcademyApprenticeFrame, "ddt.view.academyCommon.myAcademy.MyAcademyApprenticeFrame", {
  implements: [Disposeable],
  fields(this: MyAcademyApprenticeFrame) {
    this._masterItem ??= null;
    this._classmateItem ??= null;
    this._classmateItemII ??= null;
    this._masterInfo ??= null;
    this._ApprenticeInfos ??= null;
  },
});
