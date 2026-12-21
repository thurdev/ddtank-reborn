// Gerado de `fightLib/view/FightLibPlayerInfoView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LevelIcon } from "../../ddt/view/common/LevelIcon";
import { Badge } from "../../consortion/view/selfConsortia/Badge";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CharactoryFactory } from "../../ddt/view/character/CharactoryFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { RoomCharacter } from "../../ddt/view/character/RoomCharacter";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { VipController } from "../../vip/VipController";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { ICharacter } from "../../ddt/view/character/ICharacter";
import type { Point } from "@ddt/flash/geom/Point";
import type { VipLevelIcon } from "../../ddt/view/common/VipLevelIcon";
import type { MarriedIcon } from "../../ddt/view/common/MarriedIcon";
import type { AcademyIcon } from "../../ddt/view/academyCommon/academyIcon/AcademyIcon";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { BuffControl } from "../../ddt/view/buff/BuffControl";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class FightLibPlayerInfoView extends Sprite {
  declare _info: PlayerInfo;
  declare _nicknameField: FilterFrameText;
  declare _vipNameField: GradientText;
  declare _consortiaNameField: FilterFrameText;
  declare _reputeField: FilterFrameText;
  declare _gesteField: FilterFrameText;
  declare _figure: ICharacter;
  declare _playerContent: Sprite;
  declare _levelIcon: LevelIcon;
  declare _guildOffset: Point;
  declare _vipIcon: VipLevelIcon;
  declare _marryIcon: MarriedIcon;
  declare _academyIcon: AcademyIcon;
  declare _badge: Badge;
  declare _iconContainer: VBox;
  declare _marryOffset: Point;
  declare _buff: BuffControl;
  declare _backgournd: Bitmap;

  constructor() {
    super();
    $init(this);
    this.configUI();
    this.addEvent();
  }

  dispose(): void {
    this.removeEvent();
    if (this._nicknameField) {
      ObjectUtils.disposeObject(this._nicknameField);
      this._nicknameField = null;
    }
    if (this._consortiaNameField) {
      ObjectUtils.disposeObject(this._consortiaNameField);
      this._consortiaNameField = null;
    }
    if (this._reputeField) {
      ObjectUtils.disposeObject(this._reputeField);
      this._reputeField = null;
    }
    if (this._gesteField) {
      ObjectUtils.disposeObject(this._gesteField);
      this._gesteField = null;
    }
    if (this._figure) {
      ObjectUtils.disposeObject(this._figure);
      this._figure = null;
    }
    if (this._levelIcon) {
      ObjectUtils.disposeObject(this._levelIcon);
      this._levelIcon = null;
    }
    if (this._marryIcon) {
      ObjectUtils.disposeObject(this._marryIcon);
      this._marryIcon = null;
    }
    if (this._buff) {
      ObjectUtils.disposeObject(this._buff);
      this._buff = null;
    }
    if (this._vipIcon) {
      ObjectUtils.disposeObject(this._vipIcon);
      this._buff = null;
    }
    if (this._academyIcon) {
      ObjectUtils.disposeObject(this._academyIcon);
      this._academyIcon = null;
    }
    if (this._backgournd) {
      ObjectUtils.disposeObject(this._backgournd);
      this._backgournd = null;
    }
    ObjectUtils.disposeObject(this._badge);
    this._badge = null;
    ObjectUtils.disposeObject(this._iconContainer);
    this._iconContainer = null;
  }

  set info(param1: PlayerInfo) {
    if (this._info != null) {
      if (this._info.ID == param1.ID) {
        return;
      }
      this._info.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChanged"));
    }
    this._info = param1;
    this._info.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChanged"));
    this.update();
  }

  get info(): PlayerInfo {
    return this._info;
  }

  configUI(): void {
    this._backgournd = ComponentFactory.Instance.creatBitmap("fightLib.PlayerInfo.backgournd");
    this._backgournd.x = -8;
    this._backgournd.y = -6;
    this.addChildAt(this._backgournd, 0);
    this._playerContent = new Sprite();
    this.addChild(this._playerContent);
    this._iconContainer = ComponentFactory.Instance.creatComponentByStylename("asset.fightLibPlayerItem.iconContainer");
    this.addChild(this._iconContainer);
    this._nicknameField = ComponentFactory.Instance.creatComponentByStylename("fightLib.PlayerInfo.NicknameField");
    this._consortiaNameField = ComponentFactory.Instance.creatComponentByStylename("fightLib.PlayerInfo.ConsortiaNameField");
    this.addChild(this._consortiaNameField);
    this._reputeField = ComponentFactory.Instance.creatComponentByStylename("fightLib.PlayerInfo.ReputeField");
    this.addChild(this._reputeField);
    this._gesteField = ComponentFactory.Instance.creatComponentByStylename("fightLib.PlayerInfo.GesteField");
    this.addChild(this._gesteField);
    this._buff = ComponentFactory.Instance.creatCustomObject("fightLib.PlyerInfo.Buff");
    this.addChild(this._buff);
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("fightLib.PlyerInfo.LevelIcon");
    this._levelIcon.setSize(LevelIcon.SIZE_BIG);
    this.addChild(this._levelIcon);
  }

  addEvent(): void {
  }

  removeEvent(): void {
    if (this._info) {
      this._info.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChanged"));
    }
  }

  __propertyChanged(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Effectiveness") || param1.changedProperties.get("DutyLevel") || param1.changedProperties.get("ConsortiaName") || param1.changedProperties.get("SpouseName") || param1.changedProperties.get("Grade") || param1.changedProperties.get("Repute")) {
      this.update();
    }
  }

  update(): void {
    if (this._vipIcon == null) {
      this._vipIcon = ComponentFactory.Instance.creatCustomObject("fightLib.PlayerInfo.VipIcon");
      this._iconContainer.addChild(this._vipIcon);
    }
    this._vipIcon.setInfo(this._info);
    if (this._info.shouldShowAcademyIcon()) {
      if (this._academyIcon == null) {
        this._academyIcon = ComponentFactory.Instance.creatCustomObject("fightLib.view.FightLibPlayerInfoView.AcademyIcon");
        this._iconContainer.addChild(this._academyIcon);
      }
    }
    else {
      if (this._academyIcon) {
        this._academyIcon.dispose();
      }
      this._academyIcon = null;
    }
    if (this._info.SpouseName != null && this._info.SpouseName != "") {
      if (this._marryIcon == null) {
        this._marryIcon = ComponentFactory.Instance.creatCustomObject("fightLib.PlyerInfo.MarriedIcon");
        this._marryIcon.tipData = { "nickName": this._info.SpouseName, "gender": this._info.Sex };
        this._iconContainer.addChild(this._marryIcon);
      }
    }
    else {
      if (this._marryIcon) {
        this._marryIcon.dispose();
      }
      this._marryIcon = null;
    }
    if (this._info.badgeID > 0 && this._info.ConsortiaID > 0) {
      if (this._badge == null) {
        this._badge = new Badge();
        this._badge.badgeID = this._info.badgeID;
        this._badge.showTip = true;
        this._badge.tipData = this._info.ConsortiaName;
        this._iconContainer.addChild(this._badge);
      }
    }
    else if (this._badge) {
      this._badge.dispose();
      this._badge = null;
    }
    this._consortiaNameField.text = this._info.ConsortiaName == null ? "" : (this._info.ConsortiaID > 0 ? "<" + this._info.ConsortiaName + ">" : "");
    this._reputeField.text = String(this._info.Repute);
    this._gesteField.text = String(this._info.Offer);
    if (this._figure == null) {
      this._figure = CharactoryFactory.createCharacter(this._info, "room");
      this._figure.showGun = true;
      PositionUtils.setPos(this._figure, "fightLib.PlayerInfo.FigurePosition");
      this._figure.show(true, -1);
      this._figure.setShowLight(true, null);
      this._playerContent.addChild($as(this._figure, RoomCharacter));
    }
    this._levelIcon.setInfo(this._info.Grade, this._info.Repute, this._info.WinCount, this._info.TotalCount, this._info.FightPower, this._info.Offer, true, false);
    this._levelIcon.allowClick();
    if (this._academyIcon) {
      this._academyIcon.tipData = this._info;
    }
    if (!this._info.IsVIP) {
      this._vipIcon.filters = ComponentFactory.Instance.creatFilters("grayFilter");
      this._nicknameField.text = this._info.NickName;
      this.addChild(this._nicknameField);
      DisplayUtils.removeDisplay(this._vipNameField);
    }
    else {
      ObjectUtils.disposeObject(this._vipNameField);
      this._vipNameField = VipController.instance.getVipNameTxt(101, this._info.typeVIP);
      this._vipNameField.x = this._nicknameField.x;
      this._vipNameField.y = this._nicknameField.y;
      this._vipNameField.text = this._info.NickName;
      this.addChild(this._vipNameField);
      DisplayUtils.removeDisplay(this._nicknameField);
    }
  }

}
$class(FightLibPlayerInfoView, "fightLib.view.FightLibPlayerInfoView", {
  implements: [Disposeable],
  fields(this: FightLibPlayerInfoView) {
    this._info ??= null;
    this._nicknameField ??= null;
    this._vipNameField ??= null;
    this._consortiaNameField ??= null;
    this._reputeField ??= null;
    this._gesteField ??= null;
    this._figure ??= null;
    this._playerContent ??= null;
    this._levelIcon ??= null;
    this._guildOffset ??= null;
    this._vipIcon ??= null;
    this._marryIcon ??= null;
    this._academyIcon ??= null;
    this._badge ??= null;
    this._iconContainer ??= null;
    this._marryOffset ??= null;
    this._buff ??= null;
    this._backgournd ??= null;
  },
  describe: "a:info:ddt.data.player::PlayerInfo:readwrite",
});
