// Gerado de `cardSystem/view/PropResetFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $keys, $m, $vector } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { CardInfo } from "../data/CardInfo";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import type { ResetCardCell } from "./ResetCardCell";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class PropResetFrame extends BaseAlerFrame {
  declare _cardInfo: CardInfo;
  declare _cardCell: ResetCardCell;
  declare _count: FilterFrameText;
  declare _basicPropVec1: FilterFrameText[];
  declare _basicPropVec2: FilterFrameText[];
  declare _oldPropVec: FilterFrameText[];
  declare _newPropVec: FilterFrameText[];
  declare _basePropContainer1: VBox;
  declare _basePropContainer2: VBox;
  declare _oldPropContainer: VBox;
  declare _newPropContainer: VBox;
  declare _canReplace: boolean;
  declare _isFirst: boolean;
  declare _bg1: Scale9CornerImage;
  declare _bg2: Scale9CornerImage;
  declare _bg3: Scale9CornerImage;
  declare _back: MovieClip;
  declare _alertInfo: AlertInfo;
  declare _helpButton: BaseButton;
  declare _propertyPool: any;
  declare _propertys: PropertyEmu[];
  declare _sendReplace: boolean;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    var _loc2_: FilterFrameText = null;
    this._bg1 = ComponentFactory.Instance.creatComponentByStylename("PropResetFrame.BG1");
    this._bg2 = ComponentFactory.Instance.creatComponentByStylename("PropResetFrame.BG2");
    this._bg3 = ComponentFactory.Instance.creatComponentByStylename("PropResetFrame.BG3");
    this.addToContent(this._bg1);
    this.addToContent(this._bg2);
    this.addToContent(this._bg3);
    this._back = $as(ClassUtils.CreatInstance("asset.cardSystem.reset.Back"), MovieClip);
    PositionUtils.setPos(this._back, "resetFrame.bgPos");
    this.addToContent(this._back);
    this._helpButton = ComponentFactory.Instance.creatComponentByStylename("PropResetFrame.Help");
    this.addToContent(this._helpButton);
    this.escEnable = true;
    this._basicPropVec1 = $vector(4, null);
    this._basicPropVec2 = $vector(4, null);
    this._oldPropVec = $vector(4, null);
    this._newPropVec = $vector(4, null);
    this._cardCell = ComponentFactory.Instance.creatCustomObject("PropResetCell");
    this._count = ComponentFactory.Instance.creatComponentByStylename("CardBagCell.count");
    PositionUtils.setPos(this._count, "PropResetFrame.countPos");
    this._basePropContainer1 = ComponentFactory.Instance.creatComponentByStylename("PropResetFrame.basePropContainer1");
    this._basePropContainer2 = ComponentFactory.Instance.creatComponentByStylename("PropResetFrame.basePropContainer2");
    this._oldPropContainer = ComponentFactory.Instance.creatComponentByStylename("PropResetFrame.oldPropContainer");
    this._newPropContainer = ComponentFactory.Instance.creatComponentByStylename("PropResetFrame.newPropContainer");
    var _loc1_: number = 0;
    while (_loc1_ < 16) {
      _loc2_ = ComponentFactory.Instance.creatComponentByStylename("PropResetFrame.PropText");
      if (_loc1_ < 4) {
        this._basicPropVec1[_loc1_] = _loc2_;
        this._basePropContainer1.addChild(this._basicPropVec1[_loc1_]);
      }
      else if (_loc1_ < 8) {
        this._basicPropVec2[_loc1_ % 4] = _loc2_;
        this._basePropContainer2.addChild(this._basicPropVec2[_loc1_ % 4]);
      }
      else if (_loc1_ < 12) {
        this._oldPropVec[_loc1_ % 4] = _loc2_;
        this._oldPropContainer.addChild(this._oldPropVec[_loc1_ % 4]);
      }
      else {
        this._newPropVec[_loc1_ % 4] = _loc2_;
        this._newPropContainer.addChild(this._newPropVec[_loc1_ % 4]);
      }
      _loc1_++;
    }
    this.addToContent(this._cardCell);
    this.addToContent(this._count);
    this.addToContent(this._basePropContainer1);
    this.addToContent(this._basePropContainer2);
    this.addToContent(this._oldPropContainer);
    this.addToContent(this._newPropContainer);
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.title");
    this._alertInfo.submitLabel = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.reset");
    this._alertInfo.cancelLabel = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.replace");
    this._alertInfo.moveEnable = false;
    this._alertInfo.enterEnable = false;
    this._alertInfo.cancelEnabled = false;
    this.info = this._alertInfo;
  }

  newPropZero(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 4) {
      this._newPropVec[_loc1_].text = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.prop", "0");
      _loc1_++;
    }
  }

  show(param1: CardInfo): void {
    var _loc3_: number = 0;
    this._cardInfo = param1;
    this._cardCell.cardInfo = this._cardInfo;
    this._propertys = [];
    if (this._cardInfo.realAttack > 0) {
      this._propertys.push(new PropertyEmu("Attack", 0));
    }
    if (this._cardInfo.realDefence > 0) {
      this._propertys.push(new PropertyEmu("Defence", 1));
    }
    if (this._cardInfo.realAgility > 0) {
      this._propertys.push(new PropertyEmu("Agility", 2));
    }
    if (this._cardInfo.realLuck > 0) {
      this._propertys.push(new PropertyEmu("Luck", 3));
    }
    if (this._cardInfo.realGuard > 0) {
      this._propertys.push(new PropertyEmu("Guard", 4));
    }
    if (this._cardInfo.realDamage > 0) {
      this._propertys.push(new PropertyEmu("Damage", 5));
    }
    var _loc2_: number = 0;
    while (_loc2_ < this._propertys.length) {
      this._basicPropVec1[_loc2_].text = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame." + this._propertys[_loc2_].key, this._cardInfo["real" + this._propertys[_loc2_].key]);
      _loc2_++;
    }
    this._count.text = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.count", this._cardInfo.Count);
    if (this._cardInfo.Attack != 0 || this._cardInfo.Defence != 0 || this._cardInfo.Agility != 0 || this._cardInfo.Luck || this._cardInfo.Guard != 0 || this._cardInfo.Damage != 0) {
      _loc3_ = 0;
      while (_loc3_ < this._propertys.length) {
        this._oldPropVec[_loc3_].text = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.prop", this._cardInfo[this._propertys[_loc3_].key] > 0 ? "+" + this._cardInfo[this._propertys[_loc3_].key] : this._cardInfo[this._propertys[_loc3_].key]);
        _loc3_++;
      }
    }
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  set cardInfo(param1: CardInfo) {
    this._cardInfo = param1;
    this._propertys = [];
    if (this._cardInfo.realAttack > 0) {
      this._propertys.push(new PropertyEmu("Attack", 0));
    }
    if (this._cardInfo.realDefence > 0) {
      this._propertys.push(new PropertyEmu("Defence", 1));
    }
    if (this._cardInfo.realAgility > 0) {
      this._propertys.push(new PropertyEmu("Agility", 2));
    }
    if (this._cardInfo.realLuck > 0) {
      this._propertys.push(new PropertyEmu("Luck", 3));
    }
    if (this._cardInfo.realGuard > 0) {
      this._propertys.push(new PropertyEmu("Guard", 4));
    }
    if (this._cardInfo.realDamage > 0) {
      this._propertys.push(new PropertyEmu("Damage", 5));
    }
  }

  upView(): void {
    this._cardCell.cardInfo = this._cardInfo;
    this._count.text = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.count", this._cardInfo.Count);
    var _loc1_: number = 0;
    while (_loc1_ < this._propertys.length) {
      this._basicPropVec1[_loc1_].text = this._basicPropVec2[_loc1_].text = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame." + this._propertys[_loc1_].key, this._cardInfo["real" + this._propertys[_loc1_].key]);
      _loc1_++;
    }
  }

  upOldProp(param1: CardInfo): void {
    var _loc3_: any = null;
    var _loc2_: number = 0;
    for (_loc3_ of $keys(this._propertyPool)) {
      this._oldPropVec[_loc2_].text = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.prop", param1[_loc3_] > 0 ? "+" + param1[_loc3_] : param1[_loc3_]);
      _loc2_++;
    }
  }

  upNewProp(param1: CardInfo): void {
    var _loc2_: number = 0;
    while (_loc2_ < this._propertys.length) {
      this._basicPropVec1[_loc2_].text = this._basicPropVec2[_loc2_].text = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame." + this._propertys[_loc2_].key, this._cardInfo["real" + this._propertys[_loc2_].key]);
      _loc2_++;
    }
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.CARD_RESET, $m(this, "__reset"));
    PlayerManager.Instance.Self.cardBagDic.addEventListener(DictionaryEvent.UPDATE, $m(this, "__upDate"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
    this._helpButton.addEventListener(MouseEvent.CLICK, $m(this, "__helpOpen"));
  }

  __response(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
        this.__resethandler(null);
        break;
      case FrameEvent.CANCEL_CLICK:
        this.__replaceHandler(null);
        break;
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
    }
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.CARD_RESET, $m(this, "__reset"));
    PlayerManager.Instance.Self.cardBagDic.removeEventListener(DictionaryEvent.UPDATE, $m(this, "__upDate"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
    this._helpButton.removeEventListener(MouseEvent.CLICK, $m(this, "__helpOpen"));
  }

  __upDate(param1: DictionaryEvent): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc2_: CardInfo = $as(param1.data, CardInfo);
    this.cardInfo = _loc2_;
    if (this._sendReplace) {
      this.upView();
      _loc3_ = 0;
      while (_loc3_ < this._newPropVec.length) {
        this._newPropVec[_loc3_].text = "";
        this._basicPropVec2[_loc3_].text = "";
        _loc3_++;
      }
      if (this._cardInfo.Attack != 0 || this._cardInfo.Defence != 0 || this._cardInfo.Agility != 0 || this._cardInfo.Luck || this._cardInfo.Guard != 0 || this._cardInfo.Damage != 0) {
        _loc4_ = 0;
        while (_loc4_ < this._propertys.length) {
          this._oldPropVec[_loc4_].text = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.prop", this._cardInfo[this._propertys[_loc4_].key] > 0 ? "+" + this._cardInfo[this._propertys[_loc4_].key] : this._cardInfo[this._propertys[_loc4_].key]);
          _loc4_++;
        }
      }
      this._sendReplace = false;
    }
    this._count.text = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.count", this._cardInfo.Count);
  }

  __replaceHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._canReplace) {
      SocketManager.Instance.out.sendReplaceCardProp(this._cardInfo.Place);
      this.setReplaceAbled(false);
      this._alertInfo.cancelEnabled = false;
      this._sendReplace = true;
    }
  }

  __resethandler(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (this._cardInfo.Count < 3) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.EmptyCard"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__emptyCardResponse"));
    }
    else {
      SocketManager.Instance.out.sendCardReset(this._cardInfo.Place);
      this._alertInfo.submitEnabled = false;
      this.setReplaceAbled(true);
    }
  }

  __emptyCardResponse(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__emptyCardResponse"));
    _loc2_.dispose();
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        if (PlayerManager.Instance.Self.Money >= 300) {
          SocketManager.Instance.out.sendCardReset(this._cardInfo.Place);
          this.setReplaceAbled(true);
        }
        else {
          LeavePageManager.showFillFrame();
        }
        break;
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        StageReferance.stage.focus = this;
    }
  }

  setReplaceAbled(param1: boolean): void {
    this._alertInfo.cancelEnabled = this._canReplace = param1;
  }

  __noReplaceHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.newPropZero();
  }

  __reset(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: any[] = [];
    var _loc5_: number = 0;
    while (_loc5_ < _loc3_) {
      _loc4_.push(_loc2_.readInt());
      _loc5_++;
    }
    var _loc6_: number = 0;
    while (_loc6_ < this._propertys.length) {
      this._newPropVec[_loc6_].text = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.prop", _loc4_[this._propertys[_loc6_].idx] > 0 ? "+" + _loc4_[this._propertys[_loc6_].idx] : _loc4_[this._propertys[_loc6_].idx]);
      this._basicPropVec2[_loc6_].text = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame." + this._propertys[_loc6_].key, this._cardInfo["real" + this._propertys[_loc6_].key]);
      _loc6_++;
    }
    this._alertInfo.submitEnabled = true;
    this._alertInfo.cancelEnabled = true;
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  dispose(): void {
    if (this._cardCell) {
      this._cardCell.dispose();
    }
    this._cardCell = null;
    super.dispose();
    this.removeEvent();
    this._count = null;
    var _loc1_: number = 0;
    while (_loc1_ < 6) {
      this._basicPropVec1[_loc1_] = null;
      this._basicPropVec2[_loc1_] = null;
      this._oldPropVec[_loc1_] = null;
      this._newPropVec[_loc1_] = null;
      _loc1_++;
    }
    this._bg1 = null;
    this._bg2 = null;
    this._bg3 = null;
    this._basePropContainer1 = null;
    this._basePropContainer2 = null;
    this._oldPropContainer = null;
    this._newPropContainer = null;
    this._back = null;
    this._helpButton = null;
    this._propertyPool = null;
    this._propertys = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  __helpOpen(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    var _loc2_: DisplayObject = ComponentFactory.Instance.creatComponentByStylename("Scale9CornerImage17");
    var _loc3_: DisplayObject = ComponentFactory.Instance.creat("asset.cardSystem.reset.help.content");
    PositionUtils.setPos(_loc3_, "resetFrame.help.contentPos");
    var _loc4_: AlertInfo = new AlertInfo();
    _loc4_.title = LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.help.title");
    _loc4_.submitLabel = LanguageMgr.GetTranslation("ok");
    _loc4_.showCancel = false;
    _loc4_.moveEnable = false;
    var _loc5_: BaseAlerFrame = ComponentFactory.Instance.creatComponentByStylename("PropResetFrame.HelpFrame");
    _loc5_.info = _loc4_;
    _loc5_.addToContent(_loc2_);
    _loc5_.addToContent(_loc3_);
    _loc5_.addEventListener(FrameEvent.RESPONSE, $m(this, "__helpResponse"));
    LayerManager.Instance.addToLayer(_loc5_, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __helpResponse(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__helpResponse"));
    _loc2_.dispose();
    SoundManager.instance.play("008");
    StageReferance.stage.focus = this;
  }

}
$class(PropResetFrame, "cardSystem.view.PropResetFrame", {
  fields(this: PropResetFrame) {
    this._cardInfo ??= null;
    this._cardCell ??= null;
    this._count ??= null;
    this._basicPropVec1 ??= null;
    this._basicPropVec2 ??= null;
    this._oldPropVec ??= null;
    this._newPropVec ??= null;
    this._basePropContainer1 ??= null;
    this._basePropContainer2 ??= null;
    this._oldPropContainer ??= null;
    this._newPropContainer ??= null;
    this._canReplace ??= false;
    this._isFirst = true;
    this._bg1 ??= null;
    this._bg2 ??= null;
    this._bg3 ??= null;
    this._back ??= null;
    this._alertInfo ??= null;
    this._helpButton ??= null;
    this._propertyPool ??= null;
    this._propertys ??= null;
    this._sendReplace = false;
    this._propertyPool = new Object();
  },
  describe: "a:cardInfo:cardSystem.data::CardInfo:writeonly",
});

class PropertyEmu {
  declare key: string;
  declare idx: number;

  constructor(param1: string, param2: number) {
    param2 |= 0;
    $init(this);
    this.key = param1;
    this.idx = param2;
  }

}
$class(PropertyEmu, "cardSystem.view.PropertyEmu", {
  fields(this: PropertyEmu) {
    this.key ??= null;
    this.idx ??= 0;
  },
  describe: "v:key:String;v:idx:int",
});
