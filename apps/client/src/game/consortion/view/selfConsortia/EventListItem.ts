// Gerado de `consortion/view/selfConsortia/EventListItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ConsortiaEventInfo } from "../../../ddt/data/ConsortiaEventInfo";

export class EventListItem extends Sprite {
  declare _backGroud: Bitmap;
  declare _eventType: ScaleFrameImage;
  declare _content: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._backGroud = ComponentFactory.Instance.creatBitmap("asset.eventItem.BG");
    this._eventType = ComponentFactory.Instance.creatComponentByStylename("eventItem.type");
    this._content = ComponentFactory.Instance.creatComponentByStylename("eventItem.content");
    this.addChild(this._backGroud);
    this.addChild(this._eventType);
    this.addChild(this._content);
  }

  set info(param1: ConsortiaEventInfo) {
    var _loc2_: string = param1.Date.toString().split(" ")[0];
    switch (param1.Type) {
      case 5:
        this._eventType.setFrame(1);
        if (param1.NickName.toLowerCase() == "gm") {
          this._content.text = LanguageMgr.GetTranslation("ddt.consortia.event.contributeGM", _loc2_, param1.EventValue);
        }
        else {
          this._content.text = LanguageMgr.GetTranslation("ddt.consortia.event.contribute", _loc2_, param1.NickName, param1.EventValue);
        }
        break;
      case 6:
        this._eventType.setFrame(2);
        this._content.text = LanguageMgr.GetTranslation("ddt.consortia.event.join", _loc2_, param1.ManagerName, param1.NickName);
        break;
      case 7:
        this._eventType.setFrame(3);
        this._content.text = LanguageMgr.GetTranslation("ddt.consortia.event.quite", _loc2_, param1.ManagerName, param1.NickName);
        break;
      case 8:
        this._eventType.setFrame(4);
        this._content.text = LanguageMgr.GetTranslation("ddt.consortia.event.quit", _loc2_, param1.NickName);
    }
    this._content.y = this._backGroud.height / 2 - this._content.textHeight / 2;
  }

  get height(): number {
    return this._backGroud.height;
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._backGroud = null;
    this._eventType = null;
    this._content = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(EventListItem, "consortion.view.selfConsortia.EventListItem", {
  implements: [Disposeable],
  fields(this: EventListItem) {
    this._backGroud ??= null;
    this._eventType ??= null;
    this._content ??= null;
  },
  describe: "a:info:ddt.data::ConsortiaEventInfo:writeonly;a:height:Number:readonly",
});
