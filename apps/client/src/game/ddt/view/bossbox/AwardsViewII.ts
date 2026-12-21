// Gerado de `ddt/view/bossbox/AwardsViewII.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../manager/PlayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../manager/SoundManager";
import { AwardsView } from "./AwardsView";
import { Event } from "@ddt/flash/events/Event";
import { BossBoxManager } from "../../manager/BossBoxManager";
import { TimeManager } from "../../manager/TimeManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { MovieImage } from "../../../com/pickgliss/ui/image/MovieImage";
import type { AwardsGoodsList } from "./AwardsGoodsList";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class AwardsViewII extends Frame {
  declare _timeTip: ScaleFrameImage;
  declare _goodsList: any[];
  declare _boxType: number;
  declare _button: BaseButton;
  declare _buttonLight: MovieImage;
  declare list: AwardsGoodsList;
  declare GoodsBG: Scale9CornerImage;
  declare _view: MutipleImage;

  static readonly HAVEBTNCLICK: string = "_haveBtnClick";

  constructor() {
    super();
    this.initII();
    this.initEvent();
  }

  initII(): void {
    this.titleText = LanguageMgr.GetTranslation("tank.timeBox.awardsInfo");
    this.GoodsBG = ComponentFactory.Instance.creat("bossbox.scale9GoodsImageII");
    this.addToContent(this.GoodsBG);
    this._view = ComponentFactory.Instance.creat("bossbox.AwardsAssetII");
    this.addToContent(this._view);
    this._timeTip = ComponentFactory.Instance.creat("bossbox.TipAssetII");
    this.addToContent(this._timeTip);
    this._button = ComponentFactory.Instance.creat("bossbox.BoxGetButtonII");
    this._buttonLight = ComponentFactory.Instance.creat("bossbox.BoxGetBlik");
    this._buttonLight.x = this._button.x;
    this._buttonLight.y = this._button.y;
    this._buttonLight.mouseEnabled = false;
    this._buttonLight.mouseChildren = false;
    this.addToContent(this._button);
    this.addToContent(this._buttonLight);
    if (!PlayerManager.Instance.Self.IsVIP) {
      this._button.enable = false;
      this._buttonLight.visible = false;
    }
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._button.addEventListener(MouseEvent.CLICK, $m(this, "_click"));
  }

  _click(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispatchEvent(new Event(AwardsView.HAVEBTNCLICK));
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        this.dispose();
    }
  }

  set boxType(param1: number) {
    param1 |= 0;
    this._boxType = param1 + 1;
    this._timeTip.setFrame(this._boxType);
    if (this._boxType == 3 && PlayerManager.Instance.Self.IsVIP) {
      this._buttonLight.visible = true;
    }
    else if (this._boxType == 5) {
      this._button.visible = false;
    }
    else if (PlayerManager.Instance.Self.IsVIP) {
      this._buttonLight.visible = true;
    }
    this._buttonLight.y = this._button.y;
  }

  get boxType(): number {
    return this._boxType;
  }

  set goodsList(param1: any[]) {
    this._goodsList = param1;
    this.list = ComponentFactory.Instance.creatCustomObject("bossbox.AwardsGoodsList");
    this.list.show(this._goodsList);
    this.addChild(this.list);
  }

  set vipAwardGoodsList(param1: any[]) {
    this._goodsList = param1;
    this.list = ComponentFactory.Instance.creatCustomObject("bossbox.AwardsGoodsList");
    this.list.showForVipAward(this._goodsList);
    this.addChild(this.list);
  }

  set fightLibAwardGoodList(param1: any[]) {
    this.goodsList = param1;
    this.list = ComponentFactory.Instance.creatCustomObject("bossbox.AwardsGoodsList");
    this.list.show(this._goodsList);
    this.addChild(this.list);
  }

  setCheck(): void {
    this.closeButton.visible = true;
    this._button.enable = false;
    this._buttonLight.visible = false;
    this._timeTip.visible = false;
    var _loc1_: FilterFrameText = ComponentFactory.Instance.creatComponentByStylename("bossbox.TheNextTimeText");
    this.addToContent(_loc1_);
    _loc1_.text = LanguageMgr.GetTranslation("ddt.view.bossbox.AwardsView.TheNextTimeText", this.updateTime());
  }

  updateTime(): string {
    var _loc1_: number = BossBoxManager.instance.delaySumTime * 1000 + TimeManager.Instance.Now().time;
    var _loc2_: Date = new Date(_loc1_);
    var _loc3_: number = int(_loc2_.hours);
    var _loc4_: number = int(_loc2_.minutes);
    var _loc5_: string = "";
    if (_loc3_ < 10) {
      _loc5_ += "0" + _loc3_;
    }
    else {
      _loc5_ += _loc3_;
    }
    _loc5_ += ":";
    if (_loc4_ < 10) {
      _loc5_ += "0" + _loc4_;
    }
    else {
      _loc5_ += _loc4_;
    }
    return _loc5_;
  }

  dispose(): void {
    super.dispose();
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    if (this._timeTip) {
      ObjectUtils.disposeObject(this._timeTip);
    }
    this._timeTip = null;
    if (this._button) {
      this._button.removeEventListener(MouseEvent.CLICK, $m(this, "_click"));
      ObjectUtils.disposeObject(this._button);
    }
    this._button = null;
    if (this.list) {
      ObjectUtils.disposeObject(this.list);
    }
    this.list = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AwardsViewII, "ddt.view.bossbox.AwardsViewII", {
  fields(this: AwardsViewII) {
    this._timeTip ??= null;
    this._goodsList ??= null;
    this._boxType ??= 0;
    this._button ??= null;
    this._buttonLight ??= null;
    this.list ??= null;
    this.GoodsBG ??= null;
    this._view ??= null;
  },
  describe: "a:boxType:int:readwrite;a:goodsList:Array:writeonly;a:vipAwardGoodsList:Array:writeonly;a:fightLibAwardGoodList:Array:writeonly",
});
