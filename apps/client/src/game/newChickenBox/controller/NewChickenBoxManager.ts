// Gerado de `newChickenBox/controller/NewChickenBoxManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { NewChickenBoxModel } from "../model/NewChickenBoxModel";
import { Timer } from "@ddt/flash/utils/Timer";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { HallIconManager } from "../../hallIcon/HallIconManager";
import { HallIconType } from "../../hallIcon/HallIconType";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { NewChickenBoxEvents } from "../events/NewChickenBoxEvents";
import { NewChickenBoxGoodsTempInfo } from "../data/NewChickenBoxGoodsTempInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { UIModuleSmallLoading } from "../../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../../ddt/data/UIModuleTypes";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Sprite } from "@ddt/flash/display/Sprite";
import { NewChickenBoxCell } from "../view/NewChickenBoxCell";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { NewChickenBoxItem } from "../view/NewChickenBoxItem";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Mouse } from "@ddt/flash/ui/Mouse";
import type { NewChickenBoxFrame } from "../view/NewChickenBoxFrame";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class NewChickenBoxManager extends EventDispatcher {
  declare firstEnter: boolean;
  declare _isOpen: boolean;
  declare _model: NewChickenBoxModel;
  declare newChickenBoxFrame: NewChickenBoxFrame;
  declare timer: Timer;

  static _instance: NewChickenBoxManager = null;

  constructor() {
    super();
    $init(this);
    this._model = NewChickenBoxModel.instance;
  }

  static get instance(): NewChickenBoxManager {
    if (NewChickenBoxManager._instance == null) {
      NewChickenBoxManager._instance = new NewChickenBoxManager();
    }
    return NewChickenBoxManager._instance;
  }

  get isOpen(): boolean {
    return this._isOpen;
  }

  setup(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.NEWCHICKENBOX_OPEN, $m(this, "__init"));
  }

  __init(param1: CrazyTankSocketEvent): void {
    this._isOpen = true;
    this.showNewBoxBtn();
    this.addSocketEvent();
    var _loc2_: PackageIn = param1.pkg;
    this._model.canOpenCounts = _loc2_.readInt();
    this._model.openCardPrice = [];
    var _loc3_: number = 0;
    while (_loc3_ < this._model.canOpenCounts) {
      this._model.openCardPrice.push(_loc2_.readInt());
      _loc3_++;
    }
    this._model.canEagleEyeCounts = _loc2_.readInt();
    this._model.eagleEyePrice = [];
    var _loc4_: number = 0;
    while (_loc4_ < this._model.canEagleEyeCounts) {
      this._model.eagleEyePrice.push(_loc2_.readInt());
      _loc4_++;
    }
    this._model.flushPrice = _loc2_.readInt();
    this._model.endTime = _loc2_.readDate();
  }

  showNewBoxBtn(): void {
    if (this._isOpen) {
      HallIconManager.instance.updateSwitchHandler(HallIconType.NEWCHICKENBOX, true);
    }
  }

  addSocketEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GET_NEWCHICKENBOX_LIST, $m(this, "__getItem"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.CANCLICKCARDENABLE, $m(this, "__canclick"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.NEWCHICKENBOX_OPEN_CARD, $m(this, "__openCard"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.NEWCHICKENBOX_OPEN_EYE, $m(this, "__openEye"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.OVERSHOWITEMS, $m(this, "__overshow"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.NEWCHICKENBOX_CLOSE, $m(this, "__closeActivity"));
  }

  __overshow(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    this.timer = new Timer(50, 1);
    this.timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "sendOverShow"));
    this.timer.start();
    var _loc3_: Timer = new Timer(5000, 1);
    _loc3_.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "sendAgain"));
    _loc3_.start();
    if (this.newChickenBoxFrame) {
      this.newChickenBoxFrame.closeButton.enable = false;
      this.newChickenBoxFrame.escEnable = false;
      this.newChickenBoxFrame.flushBnt.enable = false;
    }
  }

  sendAgain(param1: TimerEvent): void {
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("newChickenBox.newTurnStart"));
    this._model.countTime = 0;
    this._model.countEye = 0;
    this._model.canclickEnable = false;
    if (this.newChickenBoxFrame) {
      this.newChickenBoxFrame.startBnt.enable = true;
      this.newChickenBoxFrame.eyeBtn.enable = false;
      SocketManager.Instance.out.sendNewChickenBox();
      this.newChickenBoxFrame.closeButton.enable = true;
      this.newChickenBoxFrame.escEnable = true;
      this.newChickenBoxFrame.flushBnt.enable = true;
    }
  }

  sendOverShow(param1: TimerEvent): void {
    var _loc2_: number = 0;
    SocketManager.Instance.out.sendOverShowItems();
    this._model.countTime = 0;
    this._model.countEye = 0;
    if (this.newChickenBoxFrame) {
      this.newChickenBoxFrame.startBnt.enable = false;
      this.newChickenBoxFrame.eyeBtn.enable = false;
      _loc2_ = this._model.canOpenCounts + 1 - this._model.countTime;
      this.newChickenBoxFrame.countNum.setFrame(_loc2_);
    }
    this.timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "sendOverShow"));
    this.timer = null;
  }

  __canclick(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    this._model.canclickEnable = _loc2_.readBoolean();
    this._model.dispatchEvent(new NewChickenBoxEvents(NewChickenBoxEvents.CANCLICKENABLE));
  }

  __getItem(param1: CrazyTankSocketEvent): void {
    var _loc4_: NewChickenBoxGoodsTempInfo = null;
    this._model.countTime = 0;
    this._model.countEye = 0;
    var _loc2_: PackageIn = param1.pkg;
    this._model.lastFlushTime = _loc2_.readDate();
    this._model.freeFlushTime = _loc2_.readInt();
    this._model.freeRefreshBoxCount = _loc2_.readInt();
    this._model.freeEyeCount = _loc2_.readInt();
    this._model.freeOpenCardCount = _loc2_.readInt();
    this._model.isShowAll = _loc2_.readBoolean();
    this._model.boxCount = _loc2_.readInt();
    var _loc3_: number = 0;
    while (_loc3_ < this._model.boxCount) {
      _loc4_ = new NewChickenBoxGoodsTempInfo();
      _loc4_.TemplateID = _loc2_.readInt();
      _loc4_.info = ItemManager.Instance.getTemplateById(_loc4_.TemplateID);
      _loc4_.StrengthenLevel = _loc2_.readInt();
      _loc4_.Count = _loc2_.readInt();
      _loc4_.ValidDate = _loc2_.readInt();
      _loc4_.AttackCompose = _loc2_.readInt();
      _loc4_.DefendCompose = _loc2_.readInt();
      _loc4_.AgilityCompose = _loc2_.readInt();
      _loc4_.LuckCompose = _loc2_.readInt();
      _loc4_.Position = _loc2_.readInt();
      _loc4_.IsSelected = _loc2_.readBoolean();
      _loc4_.IsSeeded = _loc2_.readBoolean();
      _loc4_.IsBinds = _loc2_.readBoolean();
      if (_loc4_.IsSelected) {
        ++this._model.countTime;
      }
      if (_loc4_.IsSeeded) {
        ++this._model.countEye;
      }
      if (this._model.isShowAll) {
        if (this.firstEnter) {
          if (this._model.templateIDList.length == 18) {
            this._model.templateIDList[_loc3_] = _loc4_;
          }
          else {
            this._model.templateIDList.push(_loc4_);
          }
          this._model.countTime = 0;
          this._model.countEye = 0;
        }
        else if (this._model.templateIDList.length == 18) {
          this._model.templateIDList[_loc3_] = _loc4_;
        }
        this._model.canclickEnable = false;
      }
      else {
        if (this._model.templateIDList.length == 18) {
          this._model.templateIDList[_loc3_] = _loc4_;
        }
        else {
          this._model.templateIDList.push(_loc4_);
        }
        this._model.canclickEnable = true;
      }
      _loc3_++;
    }
    this.loadModule();
  }

  showBoxFrame(): void {
    if (this.firstEnter) {
      this.newChickenBoxFrame = ComponentFactory.Instance.creatComponentByStylename("newChickenBox.newChickenBoxFrame");
      if (this._model.isShowAll) {
        this.newChickenBoxFrame.startBnt.enable = true;
        this.newChickenBoxFrame.eyeBtn.enable = false;
      }
      else {
        this.newChickenBoxFrame.startBnt.enable = false;
        this.newChickenBoxFrame.eyeBtn.enable = true;
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("newChickenBox.firstEnterHelp"));
      }
      LayerManager.Instance.addToLayer(this.newChickenBoxFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
      this.firstEnter = false;
      if (this._model.countEye < this._model.canEagleEyeCounts) {
        this.newChickenBoxFrame.eyeBtn.tipData = LanguageMgr.GetTranslation("newChickenBox.useEyeCost", this._model.eagleEyePrice[this._model.countEye]);
      }
      else {
        this.newChickenBoxFrame.eyeBtn.enable = false;
      }
    }
    else if (this.newChickenBoxFrame) {
      this.newChickenBoxFrame.newBoxView.getAllItem();
      this._model.canclickEnable = false;
    }
  }

  loadModule(): void {
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.NEW_CHICKEN_BOX);
  }

  onUimoduleLoadProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.NEW_CHICKEN_BOX) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  loadCompleteHandler(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.NEW_CHICKEN_BOX) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
      this.showBoxFrame();
    }
  }

  __openCard(param1: CrazyTankSocketEvent): void {
    var _loc6_: MovieClip = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: NewChickenBoxGoodsTempInfo = new NewChickenBoxGoodsTempInfo();
    _loc3_.TemplateID = _loc2_.readInt();
    _loc3_.info = ItemManager.Instance.getTemplateById(_loc3_.TemplateID);
    _loc3_.StrengthenLevel = _loc2_.readInt();
    _loc3_.Count = _loc2_.readInt();
    _loc3_.ValidDate = _loc2_.readInt();
    _loc3_.AttackCompose = _loc2_.readInt();
    _loc3_.DefendCompose = _loc2_.readInt();
    _loc3_.AgilityCompose = _loc2_.readInt();
    _loc3_.LuckCompose = _loc2_.readInt();
    _loc3_.Position = _loc2_.readInt();
    _loc3_.IsSelected = _loc2_.readBoolean();
    _loc3_.IsSeeded = _loc2_.readBoolean();
    _loc3_.IsBinds = _loc2_.readBoolean();
    this._model.freeOpenCardCount = _loc2_.readInt();
    var _loc4_: Sprite = new Sprite();
    _loc4_.graphics.beginFill(16777215, 0);
    _loc4_.graphics.drawRect(0, 0, 39, 39);
    _loc4_.graphics.endFill();
    var _loc5_: NewChickenBoxCell = new NewChickenBoxCell(_loc4_, _loc3_.info);
    if (_loc3_.IsSelected) {
      _loc6_ = $as(ClassUtils.CreatInstance("asset.newChickenBox.chickenOver"), MovieClip);
    }
    else if (_loc3_.IsSeeded) {
      _loc6_ = $as(ClassUtils.CreatInstance("asset.newChickenBox.chicken360"), MovieClip);
    }
    var _loc7_: NewChickenBoxItem = new NewChickenBoxItem(_loc5_, _loc6_);
    _loc7_.info = _loc3_;
    _loc7_.position = _loc3_.Position;
    this.newChickenBoxFrame.newBoxView.removeChild(this._model.itemList[_loc3_.Position]);
    this._model.itemList[_loc3_.Position] = _loc7_;
    this.newChickenBoxFrame.newBoxView.addChild(this._model.itemList[_loc3_.Position]);
    this._model.itemList[_loc3_.Position].bg = _loc6_;
    this._model.itemList[_loc3_.Position].cell = _loc5_;
    this._model.itemList[_loc3_.Position].cell.visible = false;
    var _loc8_: string = "newChickenBox.itemPos" + _loc3_.Position;
    PositionUtils.setPos(this._model.itemList[_loc3_.Position], _loc8_);
    ++this._model.countTime;
    var _loc9_: number = this._model.canOpenCounts + 1 - this._model.countTime;
    this.newChickenBoxFrame.countNum.setFrame(_loc9_);
    if (this._model.countTime >= this._model.canOpenCounts) {
      this.newChickenBoxFrame.msgText.text = LanguageMgr.GetTranslation("newChickenBox.useMoneyMsg", 0);
    }
    else {
      this.newChickenBoxFrame.msgText.text = LanguageMgr.GetTranslation("newChickenBox.useMoneyMsg", this._model.openCardPrice[this._model.countTime]);
    }
  }

  __openEye(param1: CrazyTankSocketEvent): void {
    var _loc6_: MovieClip = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: NewChickenBoxGoodsTempInfo = new NewChickenBoxGoodsTempInfo();
    _loc3_.TemplateID = _loc2_.readInt();
    _loc3_.info = ItemManager.Instance.getTemplateById(_loc3_.TemplateID);
    _loc3_.StrengthenLevel = _loc2_.readInt();
    _loc3_.Count = _loc2_.readInt();
    _loc3_.ValidDate = _loc2_.readInt();
    _loc3_.AttackCompose = _loc2_.readInt();
    _loc3_.DefendCompose = _loc2_.readInt();
    _loc3_.AgilityCompose = _loc2_.readInt();
    _loc3_.LuckCompose = _loc2_.readInt();
    _loc3_.Position = _loc2_.readInt();
    _loc3_.IsSelected = _loc2_.readBoolean();
    _loc3_.IsSeeded = _loc2_.readBoolean();
    _loc3_.IsBinds = _loc2_.readBoolean();
    this._model.freeEyeCount = _loc2_.readInt();
    var _loc4_: Sprite = new Sprite();
    _loc4_.graphics.beginFill(16777215, 0);
    _loc4_.graphics.drawRect(0, 0, 39, 39);
    _loc4_.graphics.endFill();
    var _loc5_: NewChickenBoxCell = new NewChickenBoxCell(_loc4_, _loc3_.info);
    if (_loc3_.IsSelected) {
      _loc6_ = $as(ClassUtils.CreatInstance("asset.newChickenBox.chickenOver"), MovieClip);
    }
    else if (_loc3_.IsSeeded) {
      _loc6_ = $as(ClassUtils.CreatInstance("asset.newChickenBox.chicken360"), MovieClip);
    }
    ++this._model.countEye;
    var _loc7_: NewChickenBoxItem = new NewChickenBoxItem(_loc5_, _loc6_);
    _loc7_.info = _loc3_;
    _loc7_.position = _loc3_.Position;
    this.newChickenBoxFrame.newBoxView.removeChild(this._model.itemList[_loc3_.Position]);
    this._model.itemList[_loc3_.Position] = _loc7_;
    this.newChickenBoxFrame.newBoxView.addChild(this._model.itemList[_loc3_.Position]);
    if (this._model.countEye < this._model.canEagleEyeCounts) {
      this.newChickenBoxFrame.eyeBtn.tipData = LanguageMgr.GetTranslation("newChickenBox.useEyeCost", this._model.eagleEyePrice[this._model.countEye]);
    }
    else {
      this.newChickenBoxFrame.eyeBtn.enable = false;
      this._model.clickEagleEye = false;
    }
    this._model.itemList[_loc3_.Position].bg = _loc6_;
    this._model.itemList[_loc3_.Position].cell = _loc5_;
    this._model.itemList[_loc3_.Position].cell.visible = false;
    var _loc8_: string = "newChickenBox.itemPos" + _loc3_.Position;
    PositionUtils.setPos(this._model.itemList[_loc3_.Position], _loc8_);
    this.newChickenBoxFrame.newBoxView.getItemEvent(_loc7_);
  }

  enterNewBoxView(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendNewChickenBox();
  }

  removeSocketEvent(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.GET_NEWCHICKENBOX_LIST, $m(this, "__getItem"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.CANCLICKCARDENABLE, $m(this, "__canclick"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.NEWCHICKENBOX_OPEN_CARD, $m(this, "__openCard"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.NEWCHICKENBOX_OPEN_EYE, $m(this, "__openEye"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.OVERSHOWITEMS, $m(this, "__overshow"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.NEWCHICKENBOX_CLOSE, $m(this, "__closeActivity"));
  }

  __closeActivity(param1: CrazyTankSocketEvent): void {
    this._isOpen = false;
    this.firstEnter = true;
    this._model.canclickEnable = false;
    Mouse.show();
    this.removeSocketEvent();
    if (this.newChickenBoxFrame) {
      this.newChickenBoxFrame.dispose();
      this.newChickenBoxFrame = null;
    }
    HallIconManager.instance.updateSwitchHandler(HallIconType.NEWCHICKENBOX, false);
  }

}
$class(NewChickenBoxManager, "newChickenBox.controller.NewChickenBoxManager", {
  fields(this: NewChickenBoxManager) {
    this.firstEnter = true;
    this._isOpen = false;
    this._model ??= null;
    this.newChickenBoxFrame ??= null;
    this.timer ??= null;
  },
  describe: "v:firstEnter:Boolean;a:isOpen:Boolean:readonly",
});
