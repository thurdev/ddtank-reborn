// Gerado de `consortion/view/selfConsortia/ConsortionPollFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { ConsortionPollItem } from "./ConsortionPollItem";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ConsortionEvent } from "../../event/ConsortionEvent";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../../ddt/events/CrazyTankSocketEvent";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { ConsortionPollInfo } from "../../data/ConsortionPollInfo";

export class ConsortionPollFrame extends Frame {
  declare _bg: Bitmap;
  declare _vote: BaseButton;
  declare _help: BaseButton;
  declare _mark: FilterFrameText;
  declare _vbox: VBox;
  declare _panel: ScrollPanel;
  declare _items: ConsortionPollItem[];
  declare _currentItem: ConsortionPollItem;
  declare _helpFrame: Frame;
  declare _helpContent: Bitmap;
  declare _helpClose: TextButton;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("ddt.consortion.pollFrame.title");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.consortion.pollFrame.bg");
    this._vote = ComponentFactory.Instance.creatComponentByStylename("consortion.pollFrame.vote");
    this._help = ComponentFactory.Instance.creatComponentByStylename("consortion.pollFrame.help");
    this._mark = ComponentFactory.Instance.creatComponentByStylename("consortion.pollFrame.mark");
    this._vbox = ComponentFactory.Instance.creatComponentByStylename("consortion.pollFrame.vbox");
    this._panel = ComponentFactory.Instance.creatComponentByStylename("consortion.pollFrame.panel");
    this.addToContent(this._bg);
    this.addToContent(this._vote);
    this.addToContent(this._help);
    this.addToContent(this._mark);
    this.addToContent(this._panel);
    this._panel.setView(this._vbox);
    this.dataList = ConsortionModelControl.Instance.model.pollList;
    this._mark.text = LanguageMgr.GetTranslation("ddt.consortion.pollFrame.continueDay", PlayerManager.Instance.Self.consortiaInfo.VoteRemainDay);
    if (PlayerManager.Instance.Self.Riches < 100 || ConsortionModelControl.Instance.model.getConsortiaMemberInfo(PlayerManager.Instance.Self.ID).IsVote) {
      this._vote.enable = false;
    }
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._vote.addEventListener(MouseEvent.CLICK, $m(this, "__voteHandler"));
    this._help.addEventListener(MouseEvent.CLICK, $m(this, "__helpHandler"));
    ConsortionModelControl.Instance.model.addEventListener(ConsortionEvent.POLL_LIST_CHANGE, $m(this, "__pollListChange"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.POLL_CANDIDATE, $m(this, "__consortiaPollHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._vote.removeEventListener(MouseEvent.CLICK, $m(this, "__voteHandler"));
    this._help.removeEventListener(MouseEvent.CLICK, $m(this, "__helpHandler"));
    ConsortionModelControl.Instance.model.removeEventListener(ConsortionEvent.POLL_LIST_CHANGE, $m(this, "__pollListChange"));
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      this._items[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__itemClickHandler"));
      _loc1_++;
    }
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.POLL_CANDIDATE, $m(this, "__consortiaPollHandler"));
  }

  __consortiaPollHandler(param1: CrazyTankSocketEvent): void {
    var _loc2_: boolean = param1.pkg.readBoolean();
    if (_loc2_) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortion.pollFrame.success"));
      ConsortionModelControl.Instance.model.getConsortiaMemberInfo(PlayerManager.Instance.Self.ID).IsVote = true;
      this.dispose();
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortion.pollFrame.fail"));
      this._vote.enable = true;
    }
  }

  __pollListChange(param1: ConsortionEvent): void {
    this.dataList = ConsortionModelControl.Instance.model.pollList;
  }

  clearList(): void {
    var _loc1_: number = 0;
    if (this._items) {
      _loc1_ = 0;
      while (_loc1_ < this._items.length) {
        this._items[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__itemClickHandler"));
        this._items[_loc1_].dispose();
        this._items[_loc1_] = null;
        _loc1_++;
      }
    }
    this._items = [];
  }

  set dataList(param1: ConsortionPollInfo[]) {
    var _loc3_: ConsortionPollItem = null;
    this.clearList();
    if (param1 == null) {
      return;
    }
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      _loc3_ = new ConsortionPollItem();
      _loc3_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClickHandler"));
      _loc3_.info = param1[_loc2_];
      this._items.push(_loc3_);
      this._vbox.addChild(_loc3_);
      _loc2_++;
    }
    this._panel.invalidateViewport();
  }

  __itemClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._currentItem = $as(param1.currentTarget, ConsortionPollItem);
    var _loc2_: number = 0;
    while (_loc2_ < this._items.length) {
      if (this._currentItem == this._items[_loc2_]) {
        this._items[_loc2_].selected = true;
      }
      else {
        this._items[_loc2_].selected = false;
      }
      _loc2_++;
    }
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  __voteHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._currentItem == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortion.pollFrame.pleaseSelceted"));
      return;
    }
    if (ConsortionModelControl.Instance.model.getConsortiaMemberInfo(PlayerManager.Instance.Self.ID).IsVote) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortion.pollFrame.double"));
      return;
    }
    SocketManager.Instance.out.sendConsortionPoll(this._currentItem.info.pollID);
    this._vote.enable = false;
  }

  __helpHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._helpFrame = ComponentFactory.Instance.creatComponentByStylename("consortion.pollFrame.helpFrame");
    this._helpContent = ComponentFactory.Instance.creatBitmap("asset.consortion.pollFrame.explain");
    this._helpClose = ComponentFactory.Instance.creatComponentByStylename("consortion.pollFrame.helpFrame.close");
    this._helpFrame.addToContent(this._helpContent);
    this._helpFrame.addToContent(this._helpClose);
    this._helpFrame.escEnable = true;
    this._helpFrame.disposeChildren = true;
    this._helpFrame.titleText = LanguageMgr.GetTranslation("ddt.consortion.pollFrame.helpFrame.title");
    this._helpClose.text = LanguageMgr.GetTranslation("close");
    this._helpFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__helpResoponseHandler"));
    this._helpClose.addEventListener(MouseEvent.CLICK, $m(this, "__closeHelpHandler"));
    LayerManager.Instance.addToLayer(this._helpFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __helpResoponseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.helpDispose();
    }
  }

  __closeHelpHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.helpDispose();
  }

  helpDispose(): void {
    this._helpFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__helpResoponseHandler"));
    this._helpClose.removeEventListener(MouseEvent.CLICK, $m(this, "__closeHelpHandler"));
    this._helpFrame.dispose();
    this._helpContent = null;
    this._helpClose = null;
    if (this._helpFrame.parent) {
      this._helpFrame.parent.removeChild(this._helpFrame);
    }
  }

  dispose(): void {
    this.removeEvent();
    this.clearList();
    super.dispose();
    this._bg = null;
    this._vote = null;
    this._help = null;
    this._mark = null;
    this._vbox = null;
    this._panel = null;
    this._items = null;
    this._currentItem = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionPollFrame, "consortion.view.selfConsortia.ConsortionPollFrame", {
  fields(this: ConsortionPollFrame) {
    this._bg ??= null;
    this._vote ??= null;
    this._help ??= null;
    this._mark ??= null;
    this._vbox ??= null;
    this._panel ??= null;
    this._items ??= null;
    this._currentItem ??= null;
    this._helpFrame ??= null;
    this._helpContent ??= null;
    this._helpClose ??= null;
  },
});
