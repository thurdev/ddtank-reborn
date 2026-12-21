// Gerado de `im/ConsortiaListItemView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $is, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IListCell } from "../com/pickgliss/ui/controls/cell/IListCell";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { LevelIcon } from "../ddt/view/common/LevelIcon";
import { SexIcon } from "../ddt/view/common/SexIcon";
import { SimpleBitmapButton } from "../com/pickgliss/ui/controls/SimpleBitmapButton";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ChatManager } from "../ddt/manager/ChatManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import { PlayerTipManager } from "../ddt/manager/PlayerTipManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { VipController } from "../vip/VipController";
import { DisplayUtils } from "../com/pickgliss/utils/DisplayUtils";
import type { ScaleFrameImage } from "../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { ConsortiaPlayerInfo } from "../ddt/data/player/ConsortiaPlayerInfo";
import type { GradientText } from "../com/pickgliss/ui/text/GradientText";
import type { List } from "../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ConsortiaListItemView extends Sprite {
  declare _friendBG: ScaleFrameImage;
  declare _isSelected: boolean;
  declare _levelIcon: LevelIcon;
  declare _sexIcon: SexIcon;
  declare _nameText: FilterFrameText;
  declare _info: ConsortiaPlayerInfo;
  declare _privateChatBtn: SimpleBitmapButton;
  declare _myColorMatrix_filter: ColorMatrixFilter;
  declare _vipName: GradientText;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this.buttonMode = true;
    this._myColorMatrix_filter = new ColorMatrixFilter([0.3, 0.59, 0.11, 0, 0, 0.3, 0.59, 0.11, 0, 0, 0.3, 0.59, 0.11, 0, 0, 0, 0, 0, 1, 0]);
    this._friendBG = ComponentFactory.Instance.creat("IM.item.FriendItemBg");
    this._friendBG.setFrame(1);
    this.addChild(this._friendBG);
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("IM.item.levelIcon");
    this._levelIcon.setSize(LevelIcon.SIZE_SMALL);
    this.addChild(this._levelIcon);
    this._sexIcon = new SexIcon(false);
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("IM.IMListPlayerItemCell.sexIconPos");
    this._sexIcon.x = _loc1_.x;
    this._sexIcon.y = _loc1_.y;
    this.addChild(this._sexIcon);
    this._nameText = ComponentFactory.Instance.creat("IM.item.name");
    this._nameText.text = "";
    this.addChild(this._nameText);
    this._privateChatBtn = ComponentFactory.Instance.creat("IM.ConsortiaListItem.privateChatBtn");
    this._privateChatBtn.tipData = LanguageMgr.GetTranslation("tank.view.chat.ChannelListSelectView.private");
    this._privateChatBtn.visible = false;
    this.addChild(this._privateChatBtn);
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemOut"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
    this._privateChatBtn.addEventListener(MouseEvent.CLICK, $m(this, "__privateChatBtnClick"));
  }

  __privateChatBtnClick(param1: MouseEvent): void {
    ChatManager.Instance.privateChatTo(this._info.NickName, this._info.ID);
    ChatManager.Instance.setFocus();
    SoundManager.instance.play("008");
  }

  __itemClick(param1: MouseEvent): void {
    if (!($is(param1.target, SimpleBitmapButton))) {
      PlayerTipManager.show(this._info, this.localToGlobal(new Point(0, 0)).y);
      SoundManager.instance.play("008");
    }
  }

  __itemOver(param1: MouseEvent): void {
    if (!this._info.isSelected) {
      this._friendBG.setFrame(2);
    }
    this._privateChatBtn.visible = true;
  }

  __itemOut(param1: MouseEvent): void {
    if (!this._info.isSelected) {
      this._friendBG.setFrame(1);
    }
    this._privateChatBtn.visible = false;
  }

  update(): void {
    if (this._info.isSelected) {
      this._friendBG.setFrame(3);
    }
    else {
      this._friendBG.setFrame(1);
    }
    this._levelIcon.setInfo(this._info.Grade, this._info.Repute, this._info.WinCount, this._info.TotalCount, this._info.FightPower, this._info.Offer, true);
    this._sexIcon.setSex(this._info.Sex);
    this._sexIcon.x = this._levelIcon.x + this._levelIcon.width + 2;
    this._nameText.text = this._info.NickName;
    this._nameText.x = this._sexIcon.x + this._sexIcon.width + 2;
    if (this._info.playerState.StateID == 0) {
      this.filters = [this._myColorMatrix_filter];
    }
    else {
      this.filters = null;
    }
    if (this._info.IsVIP) {
      ObjectUtils.disposeObject(this._vipName);
      this._vipName = VipController.instance.getVipNameTxt(139, this._info.typeVIP);
      this._vipName.x = this._nameText.x;
      this._vipName.y = this._nameText.y;
      this._vipName.text = this._nameText.text;
      this.addChild(this._vipName);
      DisplayUtils.removeDisplay(this._nameText);
    }
    else {
      this.addChild(this._nameText);
      DisplayUtils.removeDisplay(this._vipName);
    }
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
  }

  getCellValue(): any {
    return this._info;
  }

  setCellValue(param1: any): void {
    this._info = param1;
    this.update();
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    if (this._friendBG) {
      this._friendBG.dispose();
      this._friendBG = null;
    }
    if (this._levelIcon) {
      this._levelIcon.dispose();
      this._levelIcon = null;
    }
    if (this._sexIcon) {
      this._sexIcon.dispose();
      this._sexIcon = null;
    }
    if (this._nameText) {
      this._nameText.dispose();
      this._nameText = null;
    }
    if (this._privateChatBtn) {
      this._privateChatBtn.dispose();
      this._privateChatBtn = null;
    }
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
    }
    this._vipName = null;
    this._myColorMatrix_filter = null;
  }

}
$class(ConsortiaListItemView, "im.ConsortiaListItemView", {
  implements: [IListCell, Disposeable],
  fields(this: ConsortiaListItemView) {
    this._friendBG ??= null;
    this._isSelected ??= false;
    this._levelIcon ??= null;
    this._sexIcon ??= null;
    this._nameText ??= null;
    this._info ??= null;
    this._privateChatBtn ??= null;
    this._myColorMatrix_filter ??= null;
    this._vipName ??= null;
  },
});
