// Gerado de `email/view/EmailView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { MailManager } from "../manager/MailManager";
import { Event } from "@ddt/flash/events/Event";
import { EmailEvent } from "./EmailEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { EmailState } from "../data/EmailState";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import type { EmailModel } from "../model/EmailModel";
import type { ReadingView } from "./ReadingView";
import type { WritingView } from "./WritingView";

export class EmailView extends Sprite {
  declare _controller: MailManager;
  declare _model: EmailModel;
  declare _read: ReadingView;
  declare _write: WritingView;

  constructor() {
    super();
    $init(this);
  }

  setup(controller: MailManager, model: EmailModel): void {
    this._controller = controller;
    this._model = model;
    this.addEvent();
  }

  addEvent(): void {
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
    this._model.addEventListener(EmailEvent.CHANE_STATE, $m(this, "__changeState"));
    this._model.addEventListener(EmailEvent.CHANGE_TYPE, $m(this, "__changeType"));
    this._model.addEventListener(EmailEvent.CHANE_PAGE, $m(this, "__changePage"));
    this._model.addEventListener(EmailEvent.SELECT_EMAIL, $m(this, "__selectEmail"));
    this._model.addEventListener(EmailEvent.REMOVE_EMAIL, $m(this, "__removeEmail"));
    this._model.addEventListener(EmailEvent.INIT_EMAIL, $m(this, "__initEmail"));
    this.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
  }

  removeEvent(): void {
    this._model.removeEventListener(EmailEvent.CHANE_STATE, $m(this, "__changeState"));
    this._model.removeEventListener(EmailEvent.CHANGE_TYPE, $m(this, "__changeType"));
    this._model.removeEventListener(EmailEvent.CHANE_PAGE, $m(this, "__changePage"));
    this._model.removeEventListener(EmailEvent.SELECT_EMAIL, $m(this, "__selectEmail"));
    this._model.removeEventListener(EmailEvent.REMOVE_EMAIL, $m(this, "__removeEmail"));
    this._model.removeEventListener(EmailEvent.INIT_EMAIL, $m(this, "__initEmail"));
    this.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
  }

  __keyDownHandler(evt: KeyboardEvent): void {
    if (evt.keyCode == Keyboard.ESCAPE) {
      evt.stopImmediatePropagation();
      SoundManager.instance.play("008");
      this.dispatchEvent(new EmailEvent(EmailEvent.ESCAPE_KEY));
    }
  }

  dispose(): void {
    this.removeEvent();
    this._controller = null;
    this._model = null;
    if (this._read) {
      ObjectUtils.disposeObject(this._read);
    }
    this._read = null;
    if (this._write) {
      ObjectUtils.disposeObject(this._write);
    }
    this._write = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  resetWrite(): void {
    this._write.reset();
  }

  cancelMail(): void {
    this._read.setListView(this._model.getViewData(), this._model.totalPage, this._model.currentPage);
  }

  __addToStage(event: Event): void {
    MailManager.Instance.changeState(EmailState.READ);
    MailManager.Instance.changeType(EmailState.ALL);
    MailManager.Instance.updateNoReadMails();
    if (this._model.isLoaded) {
      this._model.currentPage = 1;
    }
  }

  __changeType(event: EmailEvent): void {
    this._read.switchBtnsVisible(this._model.mailType != EmailState.SENDED);
    this.updateListView();
  }

  __changeState(event: EmailEvent): void {
    if (this._model.state == EmailState.READ) {
      if (this._read == null) {
        this._read = ComponentFactory.Instance.creat("email.readingView");
      }
      this.addChild(this._read);
      if (this._write && this._write.parent) {
        this._write.parent.removeChild(this._write);
      }
      if (this.stage && this.stage.focus) {
        this.stage.focus == this._read;
      }
      PositionUtils.setPos(this, "EmailView.Pos_0");
    }
    else {
      if (this._write == null) {
        this._write = ComponentFactory.Instance.creat("email.writingView");
      }
      PositionUtils.setPos(this, "EmailView.Pos_1");
      this._write.selectInfo = this._model.selectEmail;
      this.addChild(this._write);
      if (this._read && this._read.parent) {
        this._read.parent.removeChild(this._read);
      }
      if (this.stage && this.stage.focus) {
        this.stage.focus == this._write;
      }
      if (this._model.state == EmailState.WRITE) {
        this._write.reset();
      }
    }
  }

  __changePage(event: EmailEvent): void {
    this.updateListView();
  }

  __selectEmail(event: EmailEvent): void {
    this._read.info = event.info;
    if (event.info == null) {
      this._read.personalHide();
    }
    this._read.readOnly = false;
    if (this._model.mailType == EmailState.SENDED) {
      this._read.isCanReply = !!Boolean(null) ? Boolean(Boolean(Boolean(true))) : Boolean(Boolean(Boolean(false)));
      this._read.readOnly = true;
      return;
    }
    this._read.isCanReply = this._model.selectEmail && this._model.selectEmail.canReply ? Boolean(Boolean(Boolean(true))) : Boolean(Boolean(Boolean(false)));
  }

  __removeEmail(event: EmailEvent): void {
    this.updateListView();
  }

  __initEmail(event: EmailEvent): void {
    this.updateListView();
  }

  updateListView(): void {
    this._read.setListView(this._model.getViewData(), this._model.totalPage, this._model.currentPage, this._model.mailType == EmailState.SENDED);
  }

  get writeView(): WritingView {
    return this._write;
  }

}
$class(EmailView, "email.view.EmailView", {
  implements: [Disposeable],
  fields(this: EmailView) {
    this._controller ??= null;
    this._model ??= null;
    this._read ??= null;
    this._write ??= null;
  },
  describe: "a:writeView:email.view::WritingView:readonly",
});
