// Gerado de `inviteFriends/view/InviteFriendItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { InviteFriendItemCell } from "./InviteFriendItemCell";
import { DaylyGiveInfo } from "../../ddt/data/DaylyGiveInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { HBox } from "../../com/pickgliss/ui/controls/container/HBox";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class InviteFriendItem extends Sprite {
  declare _title: FilterFrameText;
  declare _rewardList: any[];
  declare _rewardBnt: BaseButton;
  declare _rewardBntOk: BaseButton;
  declare _rewardBox: HBox;
  declare _rewardBntMc: MovieClip;
  declare id: number;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._title = ComponentFactory.Instance.creatComponentByStylename("inviteFriends.inviteFriendsMainView.rewardTitleTxt");
    this.addChild(this._title);
    this._rewardBox = ComponentFactory.Instance.creatComponentByStylename("inviteFriends.inviteFriendsMainView.rewardHBox");
    this.addChild(this._rewardBox);
    this._rewardBntMc = ComponentFactory.Instance.creat("inviteFriendsMainView.rewardBntMc");
    PositionUtils.setPos(this._rewardBntMc, "inviteFriendsMainView.rewardBntMcPos");
    this._rewardBntMc.visible = false;
    this.addChild(this._rewardBntMc);
    this._rewardBnt = ComponentFactory.Instance.creatComponentByStylename("inviteFriends.inviteFriendsMainView.rewardBnt");
    this.addChild(this._rewardBnt);
    this._rewardBntOk = ComponentFactory.Instance.creatComponentByStylename("inviteFriends.inviteFriendsMainView.rewardBntOk");
    this.addChild(this._rewardBntOk);
    this._rewardBntOk.enable = false;
    this._rewardBntOk.visible = false;
  }

  visibleRewardBnt(param1: boolean): void {
    if (param1) {
      this._rewardBnt.enable = true;
      this._rewardBntMc.visible = true;
    }
    else {
      this._rewardBnt.enable = false;
      this._rewardBntMc.visible = false;
    }
  }

  changeRewardBnt(param1: boolean): void {
    if (param1) {
      this._rewardBntOk.visible = true;
      this._rewardBnt.visible = false;
      this._rewardBntMc.visible = false;
      this._rewardBntOk.enable = false;
    }
    else {
      this._rewardBntOk.visible = false;
    }
  }

  setTitle(param1: string): void {
    this._title.text = param1;
  }

  setRewardList(param1: any[]): void {
    var _loc2_: number = 0;
    var _loc3_: ItemTemplateInfo = null;
    var _loc4_: InviteFriendItemCell = null;
    var _loc5_: DaylyGiveInfo = null;
    if (param1.length == 0) {
      return;
    }
    var _loc6_: number = 0;
    while (_loc6_ < param1.length) {
      _loc5_ = $as(param1[_loc6_], DaylyGiveInfo);
      _loc2_ = _loc5_.TemplateID;
      _loc3_ = ItemManager.Instance.getTemplateById(_loc2_);
      _loc4_ = new InviteFriendItemCell(0, _loc3_);
      _loc4_.count = _loc5_.Count;
      _loc4_.updateCount();
      _loc4_.mouseOverEffBoolean = false;
      this._rewardBox.addChild(_loc4_);
      _loc6_++;
    }
  }

  addEvent(): void {
    this._rewardBnt.addEventListener(MouseEvent.CLICK, $m(this, "_rewardBntClick"));
  }

  _rewardBntClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.inviteFriendRewardBntClick(this.id);
  }

  removeEvent(): void {
    this._rewardBnt.removeEventListener(MouseEvent.CLICK, $m(this, "_rewardBntClick"));
  }

  dispose(): void {
    this.removeEvent();
    while (this.numChildren) {
      ObjectUtils.disposeObject(this.getChildAt(0));
    }
  }

}
$class(InviteFriendItem, "inviteFriends.view.InviteFriendItem", {
  implements: [Disposeable],
  fields(this: InviteFriendItem) {
    this._title ??= null;
    this._rewardList ??= null;
    this._rewardBnt ??= null;
    this._rewardBntOk ??= null;
    this._rewardBox ??= null;
    this._rewardBntMc ??= null;
    this.id ??= 0;
  },
  describe: "v:id:int",
});
