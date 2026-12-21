// Gerado de `email/view/EmailEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import { EmailInfo } from "../data/EmailInfo";
import { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class EmailEvent extends Event {
  declare _info: EmailInfo;
  declare _item: ItemTemplateInfo;

  static readonly ADD_EMAIL: string = "addEmail";
  static readonly REMOVE_EMAIL: string = "removeEmail";
  static readonly INIT_EMAIL: string = "initEmail";
  static readonly CHANGE_EMAIL: string = "changeEmail";
  static readonly CLEAR_EMAIL: string = "clearEmail";
  static readonly SELECT_EMAIL: string = "selectEmail";
  static readonly CHANE_STATE: string = "changeState";
  static readonly CHANE_PAGE: string = "changePage";
  static readonly SHOW_BAGFRAME: string = "showBagframe";
  static readonly HIDE_BAGFRAME: string = "hideBagframe";
  static readonly CHANG_MODEL: string = "changeModel";
  static readonly CHANGE_TYPE: string = "changeType";
  static readonly SIGN_MAIL_READ: string = "sign mail to read";
  static readonly DRAGIN_BAG: string = "draginBag";
  static readonly DRAGOUT_BAG: string = "dragoutBag";
  static readonly DRAGIN_ANNIEX: string = "draginAnniex";
  static readonly DRAGOUT_ANNIEX: string = "dragoutAnniex";
  static readonly ESCAPE_KEY: string = "escapeKey";
  static readonly CLOSE_WRITING_FRAME: string = "closeWritingFrame";
  static readonly DISPOSED: string = "disposed";

  constructor(type: string, info: any = null, bubbles: boolean = false, cancelable: boolean = false) {
    super(type, bubbles, cancelable);
    $init(this);
    this._info = $as(info, EmailInfo);
    this._item = $as(info, ItemTemplateInfo);
  }

  get info(): EmailInfo {
    return this._info;
  }

  get item(): ItemTemplateInfo {
    return this._item;
  }

}
$class(EmailEvent, "email.view.EmailEvent", {
  fields(this: EmailEvent) {
    this._info ??= null;
    this._item ??= null;
  },
  describe: "a:info:email.data::EmailInfo:readonly;a:item:ddt.data.goods::ItemTemplateInfo:readonly",
});
