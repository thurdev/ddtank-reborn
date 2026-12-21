// Gerado de `petsBag/view/PetGameSkillPnl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SkillItem } from "./item/SkillItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PetBagController } from "../controller/PetBagController";
import { Event } from "@ddt/flash/events/Event";
import { PetItemEvent } from "../event/PetItemEvent";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { PetconfigAnalyzer } from "../../ddt/data/analyze/PetconfigAnalyzer";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { PetInfo } from "../../pet/date/PetInfo";
import type { Point } from "@ddt/flash/geom/Point";

export class PetGameSkillPnl extends Sprite {
  declare _items: SkillItem[];
  declare _pet: PetInfo;

  static LvVSLockArray: any[] = [20, 40, 60];

  constructor(param1: PetInfo = null) {
    super();
    $init(this);
    this._items = [];
    this.initView();
    this.initEvent();
    this.pet = param1;
  }

  initView(): void {
    var _loc2_: SkillItem = null;
    var _loc3_: Point = null;
    _loc2_ = null;
    _loc3_ = null;
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      _loc2_ = new SkillItem(null, _loc1_, false);
      _loc3_ = ComponentFactory.Instance.creatCustomObject("petsBag.gameSkillPnl.point" + _loc1_);
      _loc2_.x = _loc3_.x;
      _loc2_.y = _loc3_.y;
      this.addChild(_loc2_);
      this._items.push(_loc2_);
      _loc1_++;
    }
  }

  initEvent(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      this._items[_loc1_].addEventListener(MouseEvent.CLICK, $m(this, "__skillItemClick"));
      _loc1_++;
    }
    PetBagController.instance().petModel.addEventListener(Event.CHANGE, $m(this, "__onChange"));
  }

  __onChange(param1: Event): void {
    this.pet = PetBagController.instance().petModel.currentPetInfo;
  }

  removeEvent(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      this._items[_loc1_].removeEventListener(PetItemEvent.ITEM_CLICK, $m(this, "__skillItemClick"));
      _loc1_++;
    }
    PetBagController.instance().petModel.removeEventListener(Event.CHANGE, $m(this, "__onChange"));
    if (this._pet) {
      this._pet.equipdSkills.removeEventListener(DictionaryEvent.UPDATE, $m(this, "__onUpdate"));
    }
  }

  __skillItemClick(param1: MouseEvent): void {
    var _loc4_: string = null;
    var _loc2_: SkillItem = $as(param1.currentTarget, SkillItem);
    if (_loc2_) {
      if (_loc2_.skillID == -1) {
        if (_loc2_.index != 4) {
          _loc4_ = "";
          switch (_loc2_.index) {
            case 1:
              _loc4_ = PetconfigAnalyzer.PetCofnig.skillOpenLevel[0];
              break;
            case 2:
              _loc4_ = PetconfigAnalyzer.PetCofnig.skillOpenLevel[1];
              break;
            case 3:
              _loc4_ = PetconfigAnalyzer.PetCofnig.skillOpenLevel[2];
          }
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.petsBag.LevAction", _loc4_));
        }
        else {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.petsBag.VipAction"));
        }
        return;
      }
      SocketManager.Instance.out.sendEquipPetSkill(PetBagController.instance().petModel.currentPetInfo.Place, 0, _loc2_.index);
    }
  }

  __onAlertResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        if (PetBagController.instance().petModel.currentPetInfo) {
          SocketManager.Instance.out.sendPaySkill(PetBagController.instance().petModel.currentPetInfo.Place);
          break;
        }
    }
    _loc2_.dispose();
  }

  set pet(param1: PetInfo) {
    var _loc2_: SkillItem = null;
    var _loc3_: number = 0;
    this._pet = param1;
    for (_loc2_ of $each(this._items)) {
      _loc2_.skillID = -1;
    }
    if (this._pet) {
      _loc3_ = 0;
      while (_loc3_ < this._pet.equipdSkills.length) {
        this._items[_loc3_].skillID = int(this._pet.equipdSkills.get(_loc3_));
        _loc3_++;
      }
    }
  }

  __onUpdate(param1: DictionaryEvent): void {
    var _loc2_: number = 0;
    while (_loc2_ < this._pet.equipdSkills.length) {
      this._items[_loc2_].skillID = int(this._pet.equipdSkills.get(_loc2_));
      _loc2_++;
    }
  }

  lockByIndex(param1: number): void {
    param1 |= 0;
    if (param1 < 1 || param1 > 5) {
      return;
    }
    this._items[param1 - 1].isLock = true;
    if (PetBagController.instance().petModel.currentPetInfo && PetBagController.instance().petModel.currentPetInfo.PaySkillCount > 0) {
      this._items[param1 - 1].isLock = false;
    }
  }

  get UnLockItemIndex(): number {
    var _loc2_: SkillItem = null;
    var _loc1_: boolean = true;
    for (_loc2_ of $each(this._items)) {
      if (!_loc2_.isLock && !_loc2_.info) {
        _loc1_ = false;
        return _loc2_.index;
      }
    }
    if (_loc1_) {
      return 0;
    }
    return 0;
  }

  dispose(): void {
    var _loc1_: SkillItem = null;
    this.removeEvent();
    for (_loc1_ of $each(this._items)) {
      if (_loc1_) {
        ObjectUtils.disposeObject(_loc1_);
        _loc1_ = null;
      }
    }
    this._pet = null;
    ObjectUtils.disposeAllChildren(this);
  }

}
$class(PetGameSkillPnl, "petsBag.view.PetGameSkillPnl", {
  implements: [Disposeable],
  fields(this: PetGameSkillPnl) {
    this._items ??= null;
    this._pet ??= null;
  },
  describe: "a:pet:pet.date::PetInfo:writeonly;a:UnLockItemIndex:int:readonly",
});
