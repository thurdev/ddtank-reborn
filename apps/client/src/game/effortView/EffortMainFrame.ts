// Gerado de `effortView/EffortMainFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { EffortPannelView } from "./EffortPannelView";
import { EffortController } from "./EffortController";
import { EffortTaskView } from "./leftView/EffortTaskView";
import { EffortPullComboBox } from "./rightView/EffortPullComboBox";
import { PlayerInfoEffortHonorView } from "../bagAndInfo/info/PlayerInfoEffortHonorView";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { EffortManager } from "../ddt/manager/EffortManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleBitmapImage } from "../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";

export class EffortMainFrame extends Frame {
  declare _effortPannelView: EffortPannelView;
  declare _controller: EffortController;
  declare _effortTaskView: EffortTaskView;
  declare _bg: Scale9CornerImage;
  declare _titleBg: Bitmap;
  declare _border: Bitmap;
  declare _gray: ScaleBitmapImage;
  declare _grayII: ScaleBitmapImage;
  declare _effortPullComboBox: EffortPullComboBox;
  declare _playerInfoEffortHonorView: PlayerInfoEffortHonorView;
  declare _achievementPointText: FilterFrameText;
  declare _comboBoxBg: Bitmap;

  constructor() {
    super();
    this.initContent();
    this.initEvent();
  }

  initContent(): void {
    var _loc2_: Point = null;
    var _loc1_: Point = null;
    _loc2_ = null;
    var _loc3_: Point = null;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortMainFrame.bg0");
    this.addToContent(this._bg);
    this._border = ComponentFactory.Instance.creatBitmap("asset.Effort.bg_02");
    this.addToContent(this._border);
    this._gray = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortMainFrame.bg_01");
    this.addToContent(this._gray);
    this._grayII = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortMainFrame.bg_02");
    this.addToContent(this._grayII);
    this._titleBg = ComponentFactory.Instance.creatBitmap("asset.Effort.titleBg_01");
    this.addToContent(this._titleBg);
    this._achievementPointText = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortMainFrame.AchievementPointText");
    if (EffortManager.Instance.isSelf) {
      this._achievementPointText.text = String(PlayerManager.Instance.Self.AchievementPoint);
      SocketManager.Instance.out.sendRequestUpdate();
    }
    else {
      this._achievementPointText.text = String(EffortManager.Instance.getTempAchievementPoint());
    }
    this.addToContent(this._achievementPointText);
    this._controller = new EffortController();
    this._controller.isSelf = EffortManager.Instance.isSelf;
    this._controller.currentViewType = 0;
    this._effortPannelView = new EffortPannelView(this._controller);
    this.addToContent(this._effortPannelView);
    this._effortPullComboBox = new EffortPullComboBox(this._controller);
    this.addToContent(this._effortPullComboBox);
    this._comboBoxBg = ComponentFactory.Instance.creatBitmap("asset.Effort.comboBoxBg");
    this.addToContent(this._comboBoxBg);
    if (EffortManager.Instance.isSelf) {
      this._effortPullComboBox.visible = false;
      this._playerInfoEffortHonorView = new PlayerInfoEffortHonorView();
      _loc2_ = ComponentFactory.Instance.creatCustomObject("effortView.EffortMainFrame.EffortHonorViewPos");
      this._playerInfoEffortHonorView.x = _loc2_.x;
      this._playerInfoEffortHonorView.y = _loc2_.y;
      this.addToContent(this._playerInfoEffortHonorView);
    }
    else {
      this._effortPullComboBox.visible = false;
      this._comboBoxBg.visible = false;
    }
    if (EffortManager.Instance.isSelf) {
      this._effortTaskView = new EffortTaskView();
      _loc3_ = ComponentFactory.Instance.creatCustomObject("effortView.EffortTaskView.EffortTaskViewPos");
      this._effortTaskView.x = _loc3_.x;
      this._effortTaskView.y = _loc3_.y;
      this.addToContent(this._effortTaskView);
    }
    _loc1_ = ComponentFactory.Instance.creatCustomObject("effortView.EffortView.EffortViewPos");
    this.x = _loc1_.x;
    this.y = _loc1_.y;
  }

  initEvent(): void {
    this._controller.addEventListener(Event.CHANGE, $m(this, "__rightChange"));
  }

  __rightChange(param1: Event): void {
    if (this._controller.currentRightViewType == 0) {
      if (!EffortManager.Instance.isSelf) {
        this._comboBoxBg.visible = false;
      }
      if (this._effortPullComboBox) {
        this._effortPullComboBox.visible = false;
      }
      if (this._playerInfoEffortHonorView) {
        this._playerInfoEffortHonorView.visible = true;
      }
    }
    else {
      if (this._comboBoxBg) {
        this._comboBoxBg.visible = true;
      }
      if (this._effortPullComboBox) {
        this._effortPullComboBox.visible = true;
      }
      if (this._playerInfoEffortHonorView) {
        this._playerInfoEffortHonorView.visible = false;
      }
    }
  }

  dispose(): void {
    this._controller.removeEventListener(Event.CHANGE, $m(this, "__rightChange"));
    if (this.parent) {
      this.parent.removeChild(this);
    }
    if (this._comboBoxBg) {
      ObjectUtils.disposeObject(this._comboBoxBg);
      this._comboBoxBg = null;
    }
    if (this._effortPannelView && this._effortPannelView.parent) {
      this._effortPannelView.parent.removeChild(this._effortPannelView);
      this._effortPannelView.dispose();
      this._effortPannelView = null;
    }
    if (this._effortTaskView && this._effortTaskView.parent) {
      this._effortTaskView.parent.removeChild(this._effortTaskView);
      this._effortTaskView.dispose();
      this._effortTaskView = null;
    }
    if (this._titleBg && this._titleBg.bitmapData) {
      this._titleBg.bitmapData.dispose();
      this._titleBg = null;
    }
    if (this._border && this._border.bitmapData) {
      this._border.bitmapData.dispose();
      this._border = null;
    }
    if (this._gray && this._gray.parent) {
      this._gray.parent.removeChild(this._gray);
      this._gray.dispose();
      this._gray = null;
    }
    if (this._grayII && this._grayII.parent) {
      this._grayII.parent.removeChild(this._grayII);
      this._grayII.dispose();
      this._grayII = null;
    }
    if (this._bg && this._bg.parent) {
      this._bg.parent.removeChild(this._bg);
      this._bg.dispose();
      this._bg = null;
    }
    if (this._effortPullComboBox && this._effortPullComboBox.parent) {
      this._effortPullComboBox.parent.removeChild(this._effortPullComboBox);
      this._effortPullComboBox.dispose();
      this._effortPullComboBox = null;
    }
    if (this._playerInfoEffortHonorView) {
      this._playerInfoEffortHonorView.dispose();
      this._playerInfoEffortHonorView = null;
    }
    super.dispose();
  }

}
$class(EffortMainFrame, "effortView.EffortMainFrame", {
  implements: [Disposeable],
  fields(this: EffortMainFrame) {
    this._effortPannelView ??= null;
    this._controller ??= null;
    this._effortTaskView ??= null;
    this._bg ??= null;
    this._titleBg ??= null;
    this._border ??= null;
    this._gray ??= null;
    this._grayII ??= null;
    this._effortPullComboBox ??= null;
    this._playerInfoEffortHonorView ??= null;
    this._achievementPointText ??= null;
    this._comboBoxBg ??= null;
  },
});
