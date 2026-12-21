// Gerado de `consortion/view/selfConsortia/TakeInMemberFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { TakeInTurnPage } from "./TakeInTurnPage";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { ConsortionEvent } from "../../event/ConsortionEvent";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../../ddt/events/CrazyTankSocketEvent";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { TakeInMemberItem } from "./TakeInMemberItem";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { SelectedCheckButton } from "../../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { Event } from "@ddt/flash/events/Event";
import type { ConsortiaApplyInfo } from "../../data/ConsortiaApplyInfo";
import type { WantTakeInFrame } from "./WantTakeInFrame";

export class TakeInMemberFrame extends Frame {
  declare _bg: MovieClip;
  declare _name: Bitmap;
  declare _operate: Bitmap;
  declare _level: BaseButton;
  declare _power: BaseButton;
  declare _selectAll: BaseButton;
  declare _agree: BaseButton;
  declare _refuse: BaseButton;
  declare _setRefuse: SelectedCheckButton;
  declare _refuseImg: Bitmap;
  declare _takeIn: TextButton;
  declare _close: TextButton;
  declare _list: VBox;
  declare _lastSort: string;
  declare _items: any[];
  declare _turnPage: TakeInTurnPage;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("tank.consortia.myconsortia.MyConsortiaAuditingApplyList.titleText");
    this._bg = $as(ClassUtils.CreatInstance("asset.consortion.takeIn.bg"), MovieClip);
    PositionUtils.setPos(this._bg, "consortion.takeIn.bgPos");
    this._name = ComponentFactory.Instance.creatBitmap("asset.consortion.takeIn.name");
    this._operate = ComponentFactory.Instance.creatBitmap("asset.consortion.takeIn.operate");
    this._level = ComponentFactory.Instance.creatComponentByStylename("consortion.takeIn.level");
    this._power = ComponentFactory.Instance.creatComponentByStylename("consortion.takeIn.power");
    this._selectAll = ComponentFactory.Instance.creatComponentByStylename("consortion.takeIn.selectAll");
    this._agree = ComponentFactory.Instance.creatComponentByStylename("consortion.takeIn.agree");
    this._refuse = ComponentFactory.Instance.creatComponentByStylename("consortion.takeIn.refuse");
    this._setRefuse = ComponentFactory.Instance.creatComponentByStylename("consortion.takeIn.setRefuse");
    this._refuseImg = ComponentFactory.Instance.creatBitmap("asset.consortion.takeIn.refuseWord");
    this._takeIn = ComponentFactory.Instance.creatComponentByStylename("consortion.takeIn.takeIn");
    this._close = ComponentFactory.Instance.creatComponentByStylename("consortion.takeIn.close");
    this._list = ComponentFactory.Instance.creatComponentByStylename("consortion.takeIn.list");
    this._turnPage = ComponentFactory.Instance.creatCustomObject("takeInTurnPage");
    this.addToContent(this._bg);
    this.addToContent(this._name);
    this.addToContent(this._operate);
    this.addToContent(this._level);
    this.addToContent(this._power);
    this.addToContent(this._selectAll);
    this.addToContent(this._agree);
    this.addToContent(this._refuse);
    this.addToContent(this._setRefuse);
    this._setRefuse.addChild(this._refuseImg);
    this.addToContent(this._takeIn);
    this.addToContent(this._close);
    this.addToContent(this._list);
    this.addToContent(this._turnPage);
    this._takeIn.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.MyConsortiaAuditingApplyList.okLabel");
    this._close.text = LanguageMgr.GetTranslation("tank.invite.InviteView.close");
    this._setRefuse.visible = PlayerManager.Instance.Self.consortiaInfo.ChairmanID == PlayerManager.Instance.Self.ID ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    this._setRefuse.selected = !PlayerManager.Instance.Self.consortiaInfo.OpenApply;
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._level.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._power.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._selectAll.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._agree.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._refuse.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._setRefuse.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._takeIn.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._close.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._turnPage.addEventListener(TakeInTurnPage.PAGE_CHANGE, $m(this, "__pageChangeHandler"));
    ConsortionModelControl.Instance.model.addEventListener(ConsortionEvent.MY_APPLY_LIST_IS_CHANGE, $m(this, "__refishListHandler"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.CONSORTIA_APPLY_STATE, $m(this, "__consortiaApplyStatusResult"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._level.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._power.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._selectAll.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._agree.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._refuse.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._setRefuse.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._takeIn.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._close.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._turnPage.removeEventListener(TakeInTurnPage.PAGE_CHANGE, $m(this, "__pageChangeHandler"));
    ConsortionModelControl.Instance.model.removeEventListener(ConsortionEvent.MY_APPLY_LIST_IS_CHANGE, $m(this, "__refishListHandler"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.CONSORTIA_APPLY_STATE, $m(this, "__consortiaApplyStatusResult"));
  }

  __pageChangeHandler(param1: Event): void {
    this.setList(ConsortionModelControl.Instance.model.getapplyListWithPage(this._turnPage.present));
  }

  __consortiaApplyStatusResult(param1: CrazyTankSocketEvent): void {
    var _loc2_: boolean = param1.pkg.readBoolean();
    var _loc3_: boolean = param1.pkg.readBoolean();
    var _loc4_: string = param1.pkg.readUTF();
    MessageTipManager.getInstance().show(_loc4_);
    this._setRefuse.selected = Boolean(!_loc2_);
    PlayerManager.Instance.Self.consortiaInfo.OpenApply = Boolean(_loc2_);
  }

  __refishListHandler(param1: ConsortionEvent): void {
    this._lastSort = "";
    this._turnPage.sum = int(Math.ceil(ConsortionModelControl.Instance.model.myApplyList.length / 10));
    this.setList(ConsortionModelControl.Instance.model.getapplyListWithPage(this._turnPage.present));
  }

  clearList(): void {
    var _loc1_: number = 0;
    this._list.disposeAllChildren();
    if (this._items) {
      _loc1_ = 0;
      while (_loc1_ < this._items.length) {
        this._items[_loc1_] = null;
        _loc1_++;
      }
      this._items = null;
    }
    this._items = new Array();
  }

  setList(param1: ConsortiaApplyInfo[]): void {
    var _loc4_: TakeInMemberItem = null;
    this.clearList();
    var _loc2_: number = param1.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      _loc4_ = new TakeInMemberItem();
      _loc4_.info = param1[_loc3_];
      this._list.addChild(_loc4_);
      this._items.push(_loc4_);
      _loc3_++;
    }
    if (this._lastSort != "") {
      this.sort(this._lastSort);
    }
  }

  sort(param1: string): void {
    var _loc4_: TakeInMemberItem = null;
    var _loc5_: TakeInMemberItem = null;
    var _loc2_: number = 0;
    while (_loc2_ < this._items.length) {
      _loc4_ = $as(this._items[_loc2_], TakeInMemberItem);
      this._list.removeChild(_loc4_);
      _loc2_++;
    }
    this._items.sortOn(param1, Array.DESCENDING | Array.NUMERIC);
    var _loc3_: number = 0;
    while (_loc3_ < this._items.length) {
      _loc5_ = $as(this._items[_loc3_], TakeInMemberItem);
      this._list.addChild(_loc5_);
      _loc3_++;
    }
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  __clickHandler(param1: MouseEvent): void {
    var _loc2_: WantTakeInFrame = null;
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._level:
        this._lastSort = "Level";
        this.sort(this._lastSort);
        break;
      case this._power:
        this._lastSort = "FightPower";
        this.sort(this._lastSort);
        break;
      case this._selectAll:
        this.selectAll();
        break;
      case this._agree:
        this.agree();
        break;
      case this._refuse:
        this.refuse();
        break;
      case this._setRefuse:
        SocketManager.Instance.out.sendConsoritaApplyStatusOut(!this._setRefuse.selected);
        break;
      case this._takeIn:
        _loc2_ = ComponentFactory.Instance.creatComponentByStylename("wantTakeInFrame");
        LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
        break;
      case this._close:
        this.dispose();
    }
  }

  selectAll(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    if (this.allHasSelected()) {
      _loc1_ = 0;
      while (_loc1_ < this._items.length) {
        if (this._items[_loc1_]) {
          ($as(this._items[_loc1_], TakeInMemberItem)).selected = false;
        }
        _loc1_++;
      }
    }
    else {
      _loc2_ = 0;
      while (_loc2_ < this._items.length) {
        if (this._items[_loc2_]) {
          ($as(this._items[_loc2_], TakeInMemberItem)).selected = true;
        }
        _loc2_++;
      }
    }
  }

  allHasSelected(): boolean {
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      if (!($as(this._items[_loc1_], TakeInMemberItem)).selected) {
        return false;
      }
      _loc1_++;
    }
    return true;
  }

  agree(): void {
    var _loc3_: TakeInMemberItem = null;
    var _loc1_: boolean = true;
    var _loc2_: number = 0;
    while (_loc2_ < this._items.length) {
      _loc3_ = $as(this._items[_loc2_], TakeInMemberItem);
      if (_loc3_) {
        if (_loc3_.selected) {
          SocketManager.Instance.out.sendConsortiaTryinPass(_loc3_.info.ID);
          _loc1_ = false;
        }
      }
      _loc2_++;
    }
    if (_loc1_) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.AtLeastChoose"));
    }
  }

  refuse(): void {
    var _loc3_: TakeInMemberItem = null;
    var _loc1_: boolean = true;
    var _loc2_: number = 0;
    while (_loc2_ < this._items.length) {
      _loc3_ = $as(this._items[_loc2_], TakeInMemberItem);
      if (_loc3_) {
        if (($as(this._items[_loc2_], TakeInMemberItem)).selected) {
          SocketManager.Instance.out.sendConsortiaTryinDelete(_loc3_.info.ID);
          _loc1_ = false;
        }
      }
      _loc2_++;
    }
    if (_loc1_) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.AtLeastChoose"));
    }
  }

  dispose(): void {
    this.removeEvent();
    this.clearList();
    super.dispose();
    this._bg = null;
    this._name = null;
    this._operate = null;
    this._level = null;
    this._power = null;
    this._selectAll = null;
    this._agree = null;
    this._refuse = null;
    this._setRefuse = null;
    this._takeIn = null;
    this._close = null;
    this._list = null;
    this._refuseImg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TakeInMemberFrame, "consortion.view.selfConsortia.TakeInMemberFrame", {
  fields(this: TakeInMemberFrame) {
    this._bg ??= null;
    this._name ??= null;
    this._operate ??= null;
    this._level ??= null;
    this._power ??= null;
    this._selectAll ??= null;
    this._agree ??= null;
    this._refuse ??= null;
    this._setRefuse ??= null;
    this._refuseImg ??= null;
    this._takeIn ??= null;
    this._close ??= null;
    this._list ??= null;
    this._lastSort ??= null;
    this._items ??= null;
    this._turnPage ??= null;
  },
});
