import { Component, inject } from '@angular/core';
import { MessageService } from '../services/message.service';
import { NgTemplateOutlet, TitleCasePipe, AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { IMessage } from '../interfaces/IMessage';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-message',
  imports: [NgTemplateOutlet, TitleCasePipe, AsyncPipe, FontAwesomeModule],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {

  faXmark: IconDefinition = faXmark;
  faEnvelope: IconDefinition = faEnvelope;

  messageService: MessageService = inject(MessageService);

  messages$: Observable<IMessage[]> = this.messageService.messages$;

}