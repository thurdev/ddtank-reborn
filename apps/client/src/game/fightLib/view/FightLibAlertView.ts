// Gerado de `fightLib/view/FightLibAlertView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { Point } from "@ddt/flash/geom/Point";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class FightLibAlertView extends Sprite {
  declare _background: DisplayObject;
  declare _girlImage: Bitmap;
  declare _txt: FilterFrameText;
  declare _infoStr: string;
  declare _okLabel: string;
  declare _okBtn: TextButton;
  declare _okFun: Function;
  declare _cancelLabel: string;
  declare _cancelBtn: TextButton;
  declare _cancelFun: Function;
  declare _showOkBtn: boolean;
  declare _showCancelBtn: boolean;
  declare _centerPosition: Point;
  declare _WeaponCellArr: any[];

  static readonly ButtonToCenter: number = 8;

  constructor(param1: string, param2: string = null, param3: Function = null, param4: string = null, param5: Function = null, param6: boolean = true, param7: boolean = false, param8: any[] = null) {
    super();
    $init(this);
    this._infoStr = param1;
    if (param2) {
      this._okLabel = param2;
    }
    this._okFun = param3;
    if (param4) {
      this._cancelLabel = param4;
    }
    this._cancelFun = param5;
    this._showOkBtn = param6;
    this._showCancelBtn = param7;
    this.configUI();
    this.addEvent();
    if (!this._showCancelBtn) {
      this._okBtn.x = this._centerPosition.x - this._okBtn.width / 2;
    }
    else {
      this._okBtn.x = this._centerPosition.x - this._okBtn.width - FightLibAlertView.ButtonToCenter;
      this._cancelBtn.x = this._centerPosition.x + FightLibAlertView.ButtonToCenter;
    }
    this._okBtn.y = this._cancelBtn.y = this._centerPosition.y;
    this._okBtn.visible = this._showOkBtn;
    this._cancelBtn.visible = this._showCancelBtn;
    if (param8 != null) {
      this.ShowWeaponIcon(param8);
    }
  }

  ShowWeaponIcon(param1: any[]): void {
    var _loc2_: ItemTemplateInfo = null;
    var _loc4_: number = 0;
    var _loc6_: BaseCell = null;
    var _loc8_: FilterFrameText = null;
    _loc2_ = null;
    _loc4_ = 0;
    var _loc5_: Sprite = null;
    _loc6_ = null;
    var _loc7_: string = null;
    _loc8_ = null;
    this._WeaponCellArr = new Array();
    var _loc3_: number = param1.length;
    _loc4_ = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = new Sprite();
      _loc5_.graphics.beginFill(16777215, 0);
      _loc5_.graphics.drawRect(0, 0, 60, 60);
      _loc5_.graphics.endFill();
      _loc2_ = ItemManager.Instance.getTemplateById(param1[_loc4_]);
      _loc6_ = new BaseCell(_loc5_, _loc2_, true, false);
      _loc6_.x = 30 + _loc4_ * 70;
      _loc6_.y = 59;
      this.addChild(_loc6_);
      this._WeaponCellArr.push(_loc6_);
      _loc7_ = _loc2_.Name.slice(2);
      _loc8_ = ComponentFactory.Instance.creatComponentByStylename("fightLib.WeaponNameField");
      _loc8_.x = 39 + _loc4_ * 70;
      _loc8_.y = 107;
      _loc8_.text = _loc7_;
      this.addChild(_loc8_);
      _loc4_++;
    }
  }

  dispose(): void {
    var _loc1_: number = 0;
    this.removeEvent();
    if (this._WeaponCellArr != null) {
      _loc1_ = 0;
      while (_loc1_ < this._WeaponCellArr.length) {
        this._WeaponCellArr[_loc1_].dispose();
        _loc1_++;
      }
    }
    ObjectUtils.disposeAllChildren(this);
    this._background = null;
    this._girlImage = null;
    this._cancelBtn = null;
    this._cancelFun = null;
    this._okBtn = null;
    this._okFun = null;
    this._txt = null;
    this._WeaponCellArr = null;
  }

  show(): void {
    this.x = StageReferance.stageWidth - this.width >> 1;
    this.y = StageReferance.stageHeight - this.height >> 1;
    this._txt.text = this._infoStr;
    this.updataWeaponIcon();
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_UI_LAYER);
  }

  updataWeaponIcon(): void {
  }

  hide(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set alert(param1: string) {
    this._txt.text = param1;
  }

  get alert(): string {
    return this._txt.text;
  }

  configUI(): void {
    this._centerPosition = ComponentFactory.Instance.creatCustomObject("fithtLib.Alert.CenterPosition");
    this._background = ComponentFactory.Instance.creatComponentByStylename("fightLib.Game.GirlGuildBack");
    this.addChild(this._background);
    this._girlImage = ComponentFactory.Instance.creatBitmap("fightLib.Game.GirlGuild.Girl");
    this._girlImage.scaleX = -0.6;
    this._girlImage.scaleY = 0.6;
    this.addChild(this._girlImage);
    this._txt = ComponentFactory.Instance.creatComponentByStylename("fightLib.Alert.AlertField");
    this.addChild(this._txt);
    this._okBtn = ComponentFactory.Instance.creatComponentByStylename("fightLib.Alert.SubmitButton");
    if (this._okLabel != null) {
      this._okBtn.text = this._okLabel;
    }
    else {
      this._okBtn.text = LanguageMgr.GetTranslation("ok");
    }
    this.addChild(this._okBtn);
    this._cancelBtn = ComponentFactory.Instance.creatComponentByStylename("fightLib.Alert.CancelButton");
    if (this._cancelLabel != null) {
      this._cancelBtn.text = this._cancelLabel;
    }
    else {
      this._cancelBtn.text = LanguageMgr.GetTranslation("cancel");
    }
    this.addChild(this._cancelBtn);
  }

  addEvent(): void {
    this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__submitClicked"));
    this._cancelBtn.addEventListener(MouseEvent.CLICK, $m(this, "__cancelClicked"));
  }

  __cancelClicked(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._cancelFun != null) {
      this._cancelFun();
    }
  }

  __submitClicked(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._okFun != null) {
      this._okFun();
    }
  }

  removeEvent(): void {
    this._okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__submitClicked"));
    this._cancelBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelClicked"));
  }

}
$class(FightLibAlertView, "fightLib.view.FightLibAlertView", {
  implements: [Disposeable],
  fields(this: FightLibAlertView) {
    this._background ??= null;
    this._girlImage ??= null;
    this._txt ??= null;
    this._infoStr ??= null;
    this._okLabel ??= null;
    this._okBtn ??= null;
    this._okFun ??= null;
    this._cancelLabel ??= null;
    this._cancelBtn ??= null;
    this._cancelFun ??= null;
    this._showOkBtn ??= false;
    this._showCancelBtn ??= false;
    this._centerPosition ??= null;
    this._WeaponCellArr ??= null;
    this._okLabel = LanguageMgr.GetTranslation("ok");
    this._cancelLabel = LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.watchAgain");
  },
  describe: "a:alert:String:readwrite",
});
